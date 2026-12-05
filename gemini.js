'use strict';
// 0.107 - Gemini watches a video, ported from bradautomates/claude-video's gemini engine (MIT, pinned 03ceb42):
// Google's agentic video understanding sees the picture and hears the sound. A YouTube link is watched by Google
// itself (nothing is downloaded by this program); a file the owner saved on this PC is uploaded to Gemini's Files API,
// watched and deleted right after the answer (it would expire by itself within 48 hours).
// The key travels only in the x-goog-api-key header to the fixed Google origin and is scrubbed from every error.
const fs = require('node:fs');
const path = require('node:path');
const {InputError} = require('./store');

const API = 'https://generativelanguage.googleapis.com';
const INTERACTIONS = `${API}/v1beta/interactions`;
const DEFAULT_MODEL = 'gemini-3.7-flash';
const BUSY = ['service', 'quota']; // 5xx "high demand" and 429 rate limits: nothing was watched or charged
const TIER = {pro: 3, flash: 2, 'flash-lite': 1};
// 0.118: the models below the chosen one that this key lists, best first, at most 3.
function lowerModels(chosen, listed) {
  const parse = name => { const m = /^gemini-(\d+(?:\.\d+)?)-(pro|flash|flash-lite)(-preview[\w-]*)?$/.exec(name); return m ? {name, v: Number(m[1]), tier: TIER[m[2]], stable: !m[3]} : null; };
  const base = parse(chosen);
  if (!base) return [];
  const seen = new Set(), lower = [...new Set(listed)].map(parse).filter(m => m && m.name !== chosen && (m.tier < base.tier || (m.tier === base.tier && m.v < base.v)))
    .sort((a, b) => b.tier - a.tier || b.v - a.v || b.stable - a.stable).filter(m => !seen.has(`${m.tier}:${m.v}`) && seen.add(`${m.tier}:${m.v}`));
  // Two of the same kind (an older flash is closest in quality), then the best of the kind below.
  return [...lower.filter(m => m.tier === base.tier).slice(0, 2), ...lower.filter(m => m.tier < base.tier).slice(0, 1)].map(m => m.name);
}
const YOUTUBE = /^https?:\/\/(?:(?:www\.|m\.|music\.)?youtube\.com\/(?:watch\?\S*\bv=|shorts\/|live\/)|youtu\.be\/)\S+$/i;
const MIME = {'.mp4': 'video/mp4', '.m4v': 'video/x-m4v', '.mov': 'video/quicktime', '.mkv': 'video/x-matroska', '.webm': 'video/webm', '.avi': 'video/x-msvideo'};
const HINTS = {
  auth: 'Gemini refused the API key. Check it in Connections (make one at aistudio.google.com/apikey)',
  quota: 'The Gemini key is rate-limited or out of quota. Wait a while or check its plan at aistudio.google.com',
  rejected: 'Gemini refused this video. It may be private, age-restricted, unsupported or too long',
  service: 'Gemini had a server error. Try again shortly',
  network: 'Gemini could not be reached from this PC',
  dropped: 'The Gemini connection dropped',
  timeout: 'Gemini did not finish watching in time',
  response: 'Gemini answered with something this version cannot read',
  upload: 'The video could not be uploaded to or processed by Gemini',
};
class GeminiError extends InputError {
  constructor(kind, detail, key, status = 502) {
    const clean = String(detail || '').replace(/\s+/g, ' ').slice(0, 400);
    super(`${HINTS[kind]}. ${key ? clean.split(key).join('[key]') : clean}`.trim(), status);
    this.kind = kind;
  }
}

// 0.119 (owner report 2026-12-05: "the issue had to be the real one, not the same text on each error"): what a failed
// connection really was, in plain words. dropped = the connection was made and then lost; network = never reached.
const NET_CAUSES = [
  [/UND_ERR_SOCKET|other side closed/i, 'dropped', 'the other side closed the connection (Google, a VPN or a firewall on the way ended it)'],
  [/ECONNRESET/i, 'dropped', 'the connection was reset (by the network, a VPN or a firewall)'],
  [/HEADERS_TIMEOUT|BODY_TIMEOUT/i, 'dropped', 'Google took too long to send its answer'],
  [/ENOTFOUND|EAI_AGAIN/i, 'network', 'this PC could not look up Google\'s address (no internet, or DNS is blocked)'],
  [/ECONNREFUSED/i, 'network', 'the connection was refused'],
  [/ETIMEDOUT|CONNECT_TIMEOUT/i, 'network', 'the connection to Google could not be made in time'],
  [/CERT|SELF_SIGNED|UNABLE_TO_VERIFY/i, 'network', 'the secure connection was not trusted (often a VPN or antivirus that checks HTTPS)'],
];
const clock = ms => { const s = Math.max(0, Math.round(ms / 1000)); return s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${s % 60} s`; };
// A background watch: still going, or ended. Google's codes of a failed one, by our kinds (busy ones go to a lower model).
const WAITING = ['in_progress', 'queued'];
const FAILED_KIND = {RESOURCE_EXHAUSTED: 'quota', 8: 'quota', 429: 'quota', UNAVAILABLE: 'service', INTERNAL: 'service', DEADLINE_EXCEEDED: 'service', 14: 'service', 13: 'service', 4: 'service', 500: 'service', 503: 'service', 504: 'service', PERMISSION_DENIED: 'auth', UNAUTHENTICATED: 'auth'};
const MAX_DROPS = 12; // checks in a row that may drop before the watch is left for a Retry (about 1-13 minutes)

const isYouTube = url => YOUTUBE.test(String(url || '').trim());
// The 11-character video ID of a YouTube link, or null.
function videoId(url) {
  if (!isYouTube(url)) return null;
  const text = String(url).trim(), match = text.match(/[?&]v=([\w-]{11})/) || text.match(/(?:youtu\.be\/|shorts\/|live\/)([\w-]{11})/);
  return match ? match[1] : null;
}
const watchUrl = id => `https://www.youtube.com/watch?v=${id}`;

class GeminiClient {
  constructor(key, fetchImpl = fetch, {sleep = ms => new Promise(resolve => setTimeout(resolve, ms))} = {}) {
    if (typeof key !== 'string' || key.length < 16) throw new InputError('Add the Gemini API key in Connections first.', 409);
    Object.assign(this, {key, fetch: fetchImpl, sleep, requests: 0});
  }
  // One request to Google; a refusal is named by its kind (claude-video's categories).
  async call(method, url, {headers = {}, body, timeoutMs = 60000, signal = null} = {}) {
    if (!String(url).startsWith(`${API}/`)) throw new GeminiError('response', 'An address outside generativelanguage.googleapis.com was refused.', this.key);
    const timeout = AbortSignal.timeout(timeoutMs), stop = signal ? AbortSignal.any([signal, timeout]) : timeout;
    let response;
    const started = Date.now();
    this.requests++;
    try { response = await this.fetch(url, {method, headers: {'x-goog-api-key': this.key, ...headers}, body, redirect: 'error', signal: stop}); }
    catch (error) {
      if (signal?.aborted) throw Object.assign(new InputError('Stopped.', 409), {kind: 'stopped'});
      if (timeout.aborted) throw new GeminiError('dropped', `Google did not answer within ${clock(timeoutMs)}.`, this.key);
      const raw = `${error?.cause?.code || error?.name || 'error'}: ${error?.cause?.message || error?.message || ''}`.trim();
      const [, kind, words] = NET_CAUSES.find(([pattern]) => pattern.test(raw)) || [null, 'network', ''];
      throw new GeminiError(kind, `${words ? `${words[0].toUpperCase()}${words.slice(1)}, ` : ''}after ${clock(Date.now() - started)} (${raw}).`, this.key);
    }
    if (response.ok) return response;
    let message = '';
    try { const data = await response.json(); message = String((Array.isArray(data) ? data[0] : data)?.error?.message || ''); } catch { message = ''; }
    // The Files API answers a malformed key with 400 "API key not valid", not 401.
    const kind = response.status === 401 || response.status === 403 || /api key/i.test(message) ? 'auth' : response.status === 429 ? 'quota' : response.status >= 500 ? 'service' : 'rejected';
    throw new GeminiError(kind, `HTTP ${response.status}${message ? `: ${message}` : ''}`, this.key, kind === 'auth' ? 401 : kind === 'quota' ? 429 : 502);
  }
  // Is the key accepted? One model listing (no generation, free).
  async test() {
    const data = await (await this.call('GET', `${API}/v1beta/models?pageSize=50`)).json();
    return Array.isArray(data?.models) ? data.models.map(model => String(model.name || '').replace(/^models\//, '')).filter(Boolean) : [];
  }
  async json(response) { try { return await response.json(); } catch { throw new GeminiError('response', 'The answer was not JSON.', this.key); } }
  // Best effort: a watch the program gives up on is cancelled at Google, so it stops using the key's allowance.
  async cancel(id) { try { await this.call('POST', `${INTERACTIONS}/${encodeURIComponent(id)}/cancel`, {timeoutMs: 20000}); } catch { /* it ends by itself */ } }
  // Gemini watches one video and answers the prompt: {text, model, tokens}. video is {uri} for a YouTube link, or
  // {uri, mime_type} for an uploaded file. Agentic processing: Gemini decides how densely to look.
  // 0.119 (owner report 2026-12-05: every watch failed "UND_ERR_SOCKET: other side closed"): one request held open for
  // the minutes Gemini watched a long video was closed on the way (by Google, a VPN or the network). Gemini now watches
  // in the background: the request answers at once with the watch's id, and the program asks how it is going every few
  // seconds. A check that drops is asked again while Gemini keeps watching. interaction: the id of a watch Gemini
  // already started (a Retry or a restart collects its answer; the video is never watched twice). onStarted(id).
  async ask({video, prompt, model = DEFAULT_MODEL, interaction = null, maxWaitMs = 3600000, pollMs = 5000, signal = null, onStarted = () => {}, onNote = () => {}}) {
    const started = Date.now(), url = id => `${INTERACTIONS}/${encodeURIComponent(id)}`;
    // A watch started before is checked straight away, with the same patience for dropped checks.
    let data, wait = !interaction;
    if (interaction) data = {status: 'in_progress'};
    else {
      const body = JSON.stringify({model, background: true, input: [{type: 'video', ...video, processing: 'agentic'}, {type: 'text', text: prompt}]});
      data = await this.json(await this.call('POST', INTERACTIONS, {headers: {'Content-Type': 'application/json'}, body, timeoutMs: 120000, signal}));
      interaction = typeof data?.id === 'string' && data.id ? data.id : null;
      if (interaction) onStarted(interaction);
    }
    let drops = 0;
    while (WAITING.includes(data?.status)) {
      if (!interaction) throw new GeminiError('response', 'Gemini started the watch without an id to follow it by.', this.key);
      if (Date.now() - started > maxWaitMs) { await this.cancel(interaction); throw new GeminiError('timeout', `It was still watching after ${clock(maxWaitMs)}, so the watch was cancelled. A very long video may need a file and Claude or ChatGPT instead.`, this.key); }
      if (wait) await this.sleep(pollMs);
      wait = true;
      if (signal?.aborted) { await this.cancel(interaction); throw Object.assign(new InputError('Stopped.', 409), {kind: 'stopped'}); }
      try {
        data = await this.json(await this.call('GET', url(interaction), {signal, timeoutMs: 60000}));
        drops = 0;
        onNote(`Gemini is watching: ${clock(Date.now() - started)} so far, checked every ${Math.round(pollMs / 1000)} s`);
      } catch (error) {
        if (!['network', 'dropped', 'service'].includes(error?.kind) || ++drops > MAX_DROPS) throw Object.assign(error, {interaction, elapsed: clock(Date.now() - started)});
        onNote(`Gemini keeps watching; a check on it failed (${drops} in a row: ${String(error.message).slice(0, 140)}), asking again`);
      }
    }
    const after = `after ${clock(Date.now() - started)}`;
    if (data?.status === 'failed') {
      const error = [...(Array.isArray(data.errors) ? data.errors : []), data.error].find(item => item && typeof item === 'object') || {}, code = error.code ?? error.status ?? '';
      throw new GeminiError(FAILED_KIND[code] || 'rejected', `Google stopped the watch ${after}${code !== '' ? ` (${code})` : ''}: ${error.message || 'no reason given'}.`, this.key);
    }
    if (data?.status === 'cancelled') throw new GeminiError('rejected', `The watch was cancelled at Google ${after}.`, this.key);
    if (data?.status === 'incomplete') throw new GeminiError('response', `Gemini ran out of room for its answer ${after}.`, this.key);
    const parts = Array.isArray(data?.steps) ? data.steps.filter(step => step?.type === 'model_output').flatMap(step => (Array.isArray(step.content) ? step.content : []).filter(part => part?.type === 'text' && part.text).map(part => part.text)) : [];
    if (!parts.length) throw new GeminiError('response', `No answer text (status ${String(data?.status || 'unknown').slice(0, 40)}).`, this.key);
    const tokens = Number.isSafeInteger(data?.usage?.total_tokens) ? data.usage.total_tokens : null;
    return {text: parts.join('\n').trim(), model, tokens, seconds: Math.round((Date.now() - started) / 1000)};
  }
  // 0.118: a busy model (Google's "high demand" 503 or a 429 limit) is asked once more after a short wait, then the
  // lower models this key lists take over one by one. A refusal of the video itself (private, too long) is never
  // passed on. Answers {text, model, tokens, busy: [models that were busy]}; when every model was busy the error says
  // so (kind stays service/quota, error.busy lists them).
  // 0.119: resume {id, model}: a watch Gemini started before is collected first; one Google no longer keeps (a day on
  // the free plan) is watched afresh. onStarted(id, model) for each new watch.
  async watch({video, prompt, model = DEFAULT_MODEL, resume = null, maxWaitMs, pollMs, signal = null, waitMs = 15000, onNote = () => {}, onStarted = () => {}}) {
    const busy = [];
    const once = async (name, interaction = null) => { try { return await this.ask({video, prompt, model: name, interaction, maxWaitMs, pollMs, signal, onNote, onStarted: id => onStarted(id, name)}); } catch (error) { if (!BUSY.includes(error?.kind)) throw error; busy.push(name); return error; } };
    if (resume?.id) {
      onNote(`Collecting the watch Gemini started earlier (${resume.model || model})`);
      try { const answer = await once(resume.model || model, resume.id); if (!(answer instanceof GeminiError)) return {...answer, busy: [], resumed: true}; }
      catch (error) { if (!(error?.kind === 'rejected' && /HTTP 404/.test(error.message))) throw error; onNote('Google no longer keeps the earlier watch; watching the video afresh'); }
    }
    let answer = await once(model);
    if (answer instanceof GeminiError) { onNote(`${model} is busy; asking again in ${Math.round(waitMs / 1000)} s`); await this.sleep(waitMs); answer = await once(model); }
    if (!(answer instanceof GeminiError)) return {...answer, busy: [...new Set(busy)]};
    let last = answer;
    for (const lower of lowerModels(model, await this.test().catch(() => []))) {
      onNote(`${[...new Set(busy)].join(', ')} busy; ${lower} watches it instead`);
      // A lower model that cannot take this request (404, unsupported) is skipped; the video's own refusal is not.
      try { answer = await once(lower); } catch (error) { if (error?.kind === 'rejected' && /model|not found|not supported|HTTP 404/i.test(error.message)) continue; throw error; }
      if (!(answer instanceof GeminiError)) return {...answer, busy: [...new Set(busy)]};
      last = answer;
    }
    throw Object.assign(last, {busy: [...new Set(busy)]});
  }
  // A file on this PC to Gemini's Files API (resumable upload, streamed, never held in memory), then waited for until
  // Google has processed it: {name, uri, mime_type}.
  async upload(file, {maxWaitMs = 900000, pollMs = 2000, signal = null} = {}) {
    const size = fs.statSync(file).size;
    if (!size) throw new GeminiError('upload', 'The file is empty.', this.key, 400);
    const mime = MIME[path.extname(file).toLowerCase()] || 'video/mp4';
    const start = await this.call('POST', `${API}/upload/v1beta/files`, {signal, headers: {'X-Goog-Upload-Protocol': 'resumable', 'X-Goog-Upload-Command': 'start', 'X-Goog-Upload-Header-Content-Length': String(size), 'X-Goog-Upload-Header-Content-Type': mime, 'Content-Type': 'application/json'}, body: JSON.stringify({file: {display_name: 'control-room-watch'}})});
    const session = start.headers.get('x-goog-upload-url');
    await start.body?.cancel();
    if (!session) throw new GeminiError('upload', 'The Files API gave no upload address.', this.key);
    const blob = await fs.openAsBlob(file, {type: mime});
    const done = await this.call('POST', session, {signal, timeoutMs: 3600000, headers: {'X-Goog-Upload-Offset': '0', 'X-Goog-Upload-Command': 'upload, finalize'}, body: blob});
    let info;
    try { info = (await done.json()).file; } catch { info = null; }
    if (!info?.name) throw new GeminiError('upload', 'The Files API answer could not be read.', this.key);
    let waited = 0;
    while (info.state === 'PROCESSING') {
      if (waited >= maxWaitMs) { await this.remove(info.name); throw new GeminiError('upload', `Google was still processing the file after ${Math.round(maxWaitMs / 60000)} minutes.`, this.key); }
      await this.sleep(pollMs); waited += pollMs;
      info = await (await this.call('GET', `${API}/v1beta/${info.name}`, {signal})).json();
    }
    if (info.state !== 'ACTIVE') { await this.remove(info.name); throw new GeminiError('upload', `Google left the file ${String(info.state || 'unknown').slice(0, 30)}.`, this.key); }
    return {name: info.name, uri: info.uri, mime_type: info.mimeType || mime};
  }
  // Cleanup never hides the real result: a failed delete is reported, and the file expires within 48 hours anyway.
  async remove(name) {
    try { const response = await this.call('DELETE', `${API}/v1beta/${name}`); await response.body?.cancel(); return null; }
    catch (error) { return `Could not delete the uploaded copy from Google (${error.message.split('.')[0]}); it expires by itself within 48 hours.`; }
  }
}

module.exports = {GeminiClient, GeminiError, isYouTube, videoId, watchUrl, lowerModels, DEFAULT_MODEL, API};

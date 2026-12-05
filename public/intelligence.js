'use strict';
// R05 Competitor Intelligence and R06 Niche Factory (UI).
// Loaded before app.js; app.js helpers (state, esc, badge, action, api, refresh, toast,
// saveForm, date, localeName, heading, empty, familyDialog) are only used inside functions.

let competitorFamily = '', selectedAnalysis = '', selectedIdea = '', pendingPicks = {}, removingCompetitor = '';
// 0.107: the videos ticked to watch (per family, set from the program's picks until the owner changes them), pasted
// links per channel, and the full studies opened on the page.
const watchTicks = {}, watchLinks = {}, watchDocs = {};
let openWatch = '';

const INTEL_STATUS = {
  queued: ['Queued', 'orange'], running: ['Running', 'orange'], completed: ['Completed', 'green'], partial: ['Partial data', 'orange'], failed: ['Failed', 'gray'],
  interrupted: ['Interrupted · usage unknown', 'orange'], stale: ['Stale', 'gray'], blocked_quota: ['Blocked by data cap', 'orange'], blocked_budget: ['Blocked by token limit', 'orange'],
  quality_failed: ['Blocked by checks', 'orange'], usage_unknown: ['Usage unknown', 'orange'], budget_violation: ['Over token limit', 'orange'],
  studied: ['Ready to review', 'orange'], approved: ['Approved', 'green'], rejected: ['Rejected', 'gray'],
  watched: ['Watched', 'green'], ready: ['Ready to review', 'orange'], superseded: ['Replaced by a newer one', 'gray'],
};
function intelStatus(status) { const [label, color] = INTEL_STATUS[status] || [status, 'gray']; return badge(label, color); }
// provider 'ai' means either Claude connection; the subscription one has no stored key.
// provider 'ai' means any AI connection, Claude first (it plans, edits and reviews), then ChatGPT (2026-10-22).
function intelConnectors(provider) { return state.connectors.filter(item => (provider === 'ai' ? AI_PROVIDERS.includes(item.provider) : item.provider === provider) && (item.hasKey || KEYLESS.includes(item.provider)) && !item.busy && item.test?.status === 'passed').sort((a, b) => (provider === 'ai' ? aiOrder(a) - aiOrder(b) : 0)); }
function intelNumber(value) { return value === null || value === undefined ? '—' : Number(value).toLocaleString('en-US'); }
function intelDuration(seconds) { if (!Number.isFinite(seconds)) return '—'; const m = Math.floor(seconds / 60), s = Math.round(seconds % 60); return m ? `${m}m ${String(s).padStart(2, '0')}s` : `${s}s`; }
// Spend meters warn near the cap; rating meters (warnHigh=false) never do.
function intelMeter(used, cap, warnHigh = true) { const pct = cap ? Math.min(100, Math.round(used / cap * 100)) : 100; return `<div class="meter"><span class="meter-fill ${warnHigh && pct >= 90 ? 'hot' : ''}" data-width="${pct}"></span></div>`; }
function intelApplyMeters(root = document) { root.querySelectorAll('[data-swatch]').forEach(element => { element.style.background = element.dataset.swatch; }); root.querySelectorAll('[data-width]').forEach(element => { const value = Number(element.dataset.width); if (Number.isFinite(value)) element.style.width = `${Math.max(0, Math.min(100, value))}%`; }); }
function intelList(items) { return items.length ? `<ul class="intel-list">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>` : '<p class="muted">None recorded.</p>'; }
function intelBusy() {
  const intel = state?.intelligence;
  if (!intel) return false;
  const active = item => ['queued', 'running'].includes(item.status);
  if (Object.values(state.videoWatch?.families || {}).some(family => family.watches.some(active) || family.roadmaps.some(active))) return true;
  return Object.values(intel.competitors.families).some(family => family.scans.some(active) || family.analyses.some(active)) || intel.niches.discoveries.some(active) || intel.niches.evaluations.some(active) || intel.trends.scans.some(active) || intel.trends.topics.some(active) || intel.niches.reads.some(active);
}
function competitorLabel(item) { return item.kind === 'username' ? `/user/${item.value}` : item.value; }
const competitorKeyOf = item => `${item.kind}:${item.value.toLowerCase()}`;
// Owner picks per competitor link (what to learn from it). Unsaved changes live here until "Save blend".
function picksFor(familyId) {
  const listed = new Set((state.families.find(item => item.id === familyId)?.competitors || []).map(competitorKeyOf)), picks = pendingPicks[familyId] || state.intelligence.competitors.families[familyId].picks.picks;
  return Object.fromEntries(Object.entries(picks).filter(([key]) => listed.has(key)));
}
function picksChanged(familyId) {
  if (!pendingPicks[familyId]) return 0;
  const saved = state.intelligence.competitors.families[familyId].picks.picks, next = picksFor(familyId);
  return [...new Set([...Object.keys(saved), ...Object.keys(next)])].filter(key => JSON.stringify(saved[key] || []) !== JSON.stringify(next[key] || [])).length;
}
// The five blueprint areas, each named by the subjects that feed it (0.65: several subjects share one area).
function intelAreas() {
  const areas = new Map();
  for (const info of Object.values(state.intelligence.competitors.traits)) areas.set(info.area, [...(areas.get(info.area) || []), info.label]);
  return [...areas].map(([area, labels]) => [area, labels.join(', ')]);
}
// The blend in short (owner review 2026-10-29): what is learned from whom, then what stays fully your own.
function blendRecipe(family, names) {
  const traits = state.intelligence.competitors.traits, picks = picksFor(family.id), learned = [], own = [];
  for (const [trait, info] of Object.entries(traits)) {
    const from = family.competitors.filter(item => (picks[competitorKeyOf(item)] || []).includes(trait)).map(item => names.get(competitorKeyOf(item)));
    if (from.length) learned.push(`<div class="blend-line"><b>${esc(info.label)}</b><span>from ${esc(from.join(' + '))}</span><small>→ ${esc(info.route)}</small></div>`); else own.push(info.label);
  }
  return `<div class="blend-summary">${learned.join('')}${own.length ? `<p class="blend-own"><b>${learned.length ? '100% your own' : 'Everything is learned from every channel until you pick'}</b>${learned.length ? `<span>${esc(own.join(' · '))}</span>` : ''}</p>` : ''}</div>`;
}
const AREA_LABELS = {voice: 'Voice', script: 'Script', editing: 'Editing', visuals: 'Visuals', packaging: 'Packaging'};
// Which "what to learn" choosers are open, so a pick does not fold them shut (page state only).
const keepOpen = new Set();
// One channel's chooser: the picked subjects in the summary, every subject grouped by its area inside.
function keepPicker(family, key) {
  const traits = state.intelligence.competitors.traits, picks = picksFor(family.id), mine = picks[key] || [], any = Object.keys(picks).length;
  const groups = new Map();
  for (const [trait, info] of Object.entries(traits)) groups.set(info.area, [...(groups.get(info.area) || []), [trait, info]]);
  const summary = mine.length ? `<span class="keep-picked">${mine.map(trait => `<span class="chip green">${esc(traits[trait].label)}</span>`).join('')}</span>` : `<span class="muted">${any ? 'Nothing taken from this channel' : 'Nothing picked yet: Claude learns from all of it'}</span>`;
  return `<details class="keep-pick" data-keep-open="${esc(key)}" ${keepOpen.has(key) ? 'open' : ''}><summary><span class="keep-label">Learn from this channel</span>${summary}<span class="keep-toggle">${mine.length ? `${mine.length} of ${Object.keys(traits).length} · change` : 'Choose'}</span></summary>
    <div class="keep-groups">${[...groups].map(([area, list]) => `<div class="keep-group"><span>${esc(AREA_LABELS[area] || area)}</span><div>${list.map(([trait, info]) => { const on = mine.includes(trait); return `<button type="button" class="keep-chip ${on ? 'on' : ''}" data-keep="${esc(key)}" data-trait="${trait}" aria-pressed="${on}" title="Goes to: ${esc(info.route)}">${on ? '✓ ' : ''}${esc(info.label)}</button>`; }).join('')}</div></div>`).join('')}</div></details>`;
}

// ---------------------------------------------------------------- shared pieces
function dataCapsCard() {
  const quota = state.intelligence.competitors.quota;
  const row = (label, provider, connectors) => `<div class="cap-row"><div><strong>${label}</strong><small>${connectors.length ? `${connectors.length} tested connector${connectors.length === 1 ? '' : 's'}` : 'No tested connector — add one in Connections'}</small></div><div class="cap-meter">${intelMeter(quota[provider].used, quota[provider].cap)}<small>${intelNumber(quota[provider].used)} / ${intelNumber(quota[provider].cap)} ${esc(quota[provider].unit)}</small></div></div>`;
  return `<section class="production-card"><div class="production-card-head"><div><span class="micro-label">DATA SOURCES & CAPS</span><h2>Research data budget</h2></div>${action('Edit caps', 'intel-caps', '', 'secondary')}</div>
    ${row('NexLev research API', 'nexlev', intelConnectors('nexlev'))}${row('YouTube public data', 'youtube', intelConnectors('youtube'))}
    <div class="cap-row"><div><strong>Claude</strong><small>${intelConnectors('ai').length ? 'Connected and tested' : 'Set up and test Claude in Connections'}</small></div><div>${badge(intelConnectors('ai').length ? 'Ready' : 'Not ready', intelConnectors('ai').length ? 'green' : 'gray')}</div></div>
    <p class="hint">Caps are reserved before any request and settled with the real count. YouTube data about other channels is display-only and deleted after 30 days, per YouTube's developer policies.</p></section>`;
}

// ---------------------------------------------------------------- Competitor intelligence view
// The competitor watch (0.57): scheduled rescans of a family's competitors; their hit videos' keywords feed Trending topics.
function watchKeywordChips(keywords) {
  return keywords?.keywords?.length ? `<div class="chip-row">${keywords.keywords.map(item => `<span class="chip" title="${item.hits} hit video${item.hits === 1 ? '' : 's'} on ${item.channels} channel${item.channels === 1 ? '' : 's'}">${esc(item.keyword)} · ${item.hits}</span>`).join('')}</div>` : '<p class="muted">No hit videos yet (videos at two times their channel\'s usual views). They appear after a scan with NexLev data, or YouTube data with your recorded derived-use approval.</p>';
}
function competitorWatchCard(family, data) {
  const watch = data.watch || {enabled: false}, keywords = watch.keywords;
  return `<section class="production-card"><div class="production-card-head"><div><span class="micro-label">COMPETITOR WATCH</span><h2>${watch.enabled ? `On · every ${watch.everyDays} day${watch.everyDays === 1 ? '' : 's'}` : 'Off'}</h2></div><div class="row-end">${action(watch.enabled ? 'Change watch' : 'Turn on the watch', 'intel-watch', family.id, watch.enabled ? 'secondary' : 'primary')}</div></div>
    <p class="hint">The program scans this family's competitors again on a schedule (within your data caps, never retried by itself), finds their hit videos and sends their keywords to Trending topics.${watch.claude ? ' Claude explains each new scan; the blueprint still waits for your review.' : ''}</p>
    ${watch.lastNote ? `<p class="inline-warning">${esc(watch.lastNote)}</p>` : ''}${watch.lastQueuedAt ? `<p class="hint">Last scheduled scan: ${esc(date(watch.lastQueuedAt))}</p>` : ''}
    ${keywords?.hits?.length ? `<h3 class="intel-subhead">Hit videos in the newest scan</h3><ul class="intel-list">${keywords.hits.slice(0, 8).map(hit => `<li>${esc(hit.channel)} · <strong>${esc(hit.title)}</strong> · ${hit.multiple}× its channel's usual views</li>`).join('')}</ul>` : ''}
    <h3 class="intel-subhead">Keywords from their hits</h3>${watchKeywordChips(keywords)}${keywords?.keywords?.length ? `<div class="card-actions">${action('Scan these on YouTube', 'trend-watch', family.id, 'secondary')}</div>` : ''}</section>`;
}
function trendWatchCard() {
  const families = state.families.filter(item => !item.archived), rows = families.map(family => ({family, watch: state.intelligence.competitors.families[family.id]?.watch})).filter(item => item.watch?.keywords?.keywords?.length || item.watch?.enabled);
  if (!rows.length) return '';
  return `<section class="production-card"><div class="production-card-head"><div><span class="micro-label">FROM YOUR COMPETITOR WATCH</span><h2>Keywords from competitors' hit videos</h2></div></div>${rows.map(({family, watch}) => `<div class="watch-family"><strong>${esc(family.name)}</strong>${watch.enabled ? ` <span class="muted">· watched every ${watch.everyDays} day${watch.everyDays === 1 ? '' : 's'}</span>` : ''}${watchKeywordChips(watch.keywords)}${watch.keywords?.keywords?.length ? `<div class="card-actions">${action('Scan these keywords', 'trend-watch', family.id, 'secondary')}</div>` : ''}</div>`).join('')}</section>`;
}
function competitorsView() {
  const families = state.families.filter(item => !item.archived);
  if (!families.length) return heading('Competitor intelligence', 'Learn techniques from each family\'s competitor channels.') + `<section class="panel">${empty('Create a channel family first.', 'Each family keeps its own 3-10 competitor channels.', action('+ Create a family', 'new-family', '', 'primary'))}</section>`;
  if (!families.some(item => item.id === competitorFamily)) competitorFamily = (families.find(item => item.competitors.length) || families[0]).id;
  const family = families.find(item => item.id === competitorFamily), data = state.intelligence.competitors.families[family.id];
  const latestScan = data.scans.find(scan => scan.result?.channels?.[0]?.nexlev !== undefined || scan.result?.channels?.some(channel => channel.youtube)) || null;
  const notesByKey = new Map();
  for (const note of data.notes) notesByKey.set(note.competitorKey, note);
  const names = new Map();
  for (const item of family.competitors) {
    const channel = latestScan?.result?.channels?.find(entry => entry.competitorKey === competitorKeyOf(item));
    names.set(competitorKeyOf(item), channel?.nexlev?.about?.title || (channel?.youtube && !channel.youtube.purged ? channel.youtube.title : null) || competitorLabel(item));
  }
  const changes = picksChanged(family.id);
  const rows = family.competitors.map(item => {
    const key = competitorKeyOf(item), channel = latestScan?.result?.channels?.find(entry => entry.competitorKey === key), note = notesByKey.get(key), stats = channel?.stats;
    const name = channel?.nexlev?.about?.title || (channel?.youtube && !channel.youtube.purged ? channel.youtube.title : null) || competitorLabel(item);
    return `<article class="competitor-row">
      <div class="competitor-main"><span class="room-number">${esc(channel?.ref || '—')}</span><div><strong><a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(name)}</a></strong><small>${esc(competitorLabel(item))}${channel ? ` · ${esc(channel.status)}` : ' · not scanned yet'}</small></div></div>
      <div class="competitor-stats">${stats ? `<span><b>${intelDuration(stats.medianDurationSeconds)}</b>median length</span><span><b>${stats.uploadsPerWeek ?? '—'}</b>uploads/week</span><span><b>${stats.shortsShare ?? '—'}%</b>Shorts</span><span><b>${stats.wordsPerMinute ?? '—'}</b>words/min</span><span><b>${stats.topOutlierScore ? `${stats.topOutlierScore}×` : '—'}</b>top outlier</span>` : '<span class="muted">Statistics appear after a scan with NexLev data.</span>'}</div>
      <div class="competitor-notes">${note ? `<small>Observations r${note.revision} · ${esc(note.createdBy)}</small><p>${esc([note.editingStyle, note.voice, note.visuals].filter(Boolean).join(' · ').slice(0, 160))}</p>` : '<small class="muted">No observations yet</small>'}${action(note ? 'Update observations' : 'Add observations', 'intel-note', key, 'text-button')}</div>
      ${keepPicker(family, key)}
      ${channel?.errors?.length ? `<p class="inline-warning">${esc(channel.errors.join(' · '))}</p>` : ''}
      <div class="competitor-remove">${removingCompetitor === key ? `<span class="hint">Remove ${esc(name)} from ${esc(family.name)}? Its picks go with it.</span>${action('Remove', 'intel-remove', key, 'text-button danger')}${action('Cancel', 'intel-remove-cancel', key, 'text-button')}` : action('Delete', 'intel-remove-ask', key, 'text-button danger')}</div>
    </article>`;
  }).join('');
  const scanRows = data.scans.map(scan => `<div class="history-row ${scan.status === 'completed' ? 'active' : ''}"><span class="job-dot ${['queued', 'running'].includes(scan.status) ? 'queued' : scan.status === 'completed' ? 'completed' : ''}"></span><div><strong>${intelStatus(scan.status)} ${esc(date(scan.createdAt))}</strong><small>${scan.result ? `${scan.result.usage.nexlev} NexLev request${scan.result.usage.nexlev === 1 ? '' : 's'} · ${scan.result.usage.youtube} YouTube unit${scan.result.usage.youtube === 1 ? '' : 's'}` : `Planned: ${scan.scope.plannedUnits.nexlev} NexLev · ${scan.scope.plannedUnits.youtube} YouTube`} · attempt ${scan.attempts}/3 · by ${esc(scan.createdBy)}${scan.youtubePurgedAt ? ' · YouTube data deleted after 30 days' : scan.youtubeExpiresAt ? ` · YouTube data kept until ${esc(date(scan.youtubeExpiresAt))}` : ''}${scan.error ? ` · ${esc(scan.error)}` : ''}</small></div>${['failed', 'interrupted', 'blocked_quota', 'stale'].includes(scan.status) && scan.attempts < 3 ? action('Retry deliberately', 'intel-scan-retry', scan.id, 'text-button') : ''}</div>`).join('') || '<p class="muted">No scans yet. A scan only runs when you start it.</p>';
  const analyses = data.analyses;
  if (!analyses.some(item => item.id === selectedAnalysis)) selectedAnalysis = (analyses.find(item => item.id === data.current?.id) || analyses[0])?.id || '';
  const analysis = analyses.find(item => item.id === selectedAnalysis);
  return heading('Competitor intelligence', 'Study each family\'s 3-10 competitors to learn techniques — at most 30% reference patterns, at least 70% original work. Nothing changes your channels until you approve it.', action('Scan settings', 'intel-settings', family.id, 'secondary'))
    + `<div class="production-toolbar"><div><label for="competitor-family">Channel family</label><select id="competitor-family">${families.map(item => `<option value="${item.id}" ${item.id === family.id ? 'selected' : ''}>${esc(item.name)}</option>`).join('')}</select></div><div class="production-context"><span>${family.competitors.length} competitor${family.competitors.length === 1 ? '' : 's'}</span><span>${esc(localeName(family.primaryLocale))}</span><span>${esc(family.format)}</span>${data.guidanceActive ? '<span class="good">Script guidance active</span>' : ''}</div></div>`
    + intelSteps(family, data, latestScan)
    + `<div class="intel-grid"><div>
      <section class="production-card" id="intel-step-1"><div class="production-card-head"><div><span class="micro-label">STEP 1 · YOUR COMPETITORS</span><h2>Competitor channels and what to learn</h2></div><div class="row-end">${changes ? action('Discard', 'intel-picks-discard', family.id, 'text-button') + action(`Save blend (${changes} change${changes === 1 ? '' : 's'})`, 'intel-picks-save', family.id, 'primary') : ''}${action('Channel details', 'edit-family', family.id, 'text-button')}</div></div>
        <form class="competitor-add" data-competitor-add="${esc(family.id)}"><label>Add a competitor channel <span class="hint">Paste a YouTube channel link (@handle, /channel/… or /user/…), or several separated by spaces. ${family.competitors.length} of 10 listed.</span><span class="competitor-add-row"><input name="link" required maxlength="900" placeholder="https://www.youtube.com/@channel" autocomplete="off"${family.competitors.length >= 10 ? ' disabled' : ''}><button type="submit" class="button primary"${family.competitors.length >= 10 ? ' disabled' : ''}>Add</button></span></label><p class="form-error" hidden></p></form>
        ${family.competitors.length < 3 ? `<p class="inline-warning">Add ${family.competitors.length ? `${3 - family.competitors.length} more` : '3-10'} competitor channel${family.competitors.length === 2 ? '' : 's'} for a reliable comparison.</p>` : ''}
        ${rows || '<p class="muted">No competitors listed for this family yet.</p>'}
        ${family.competitors.length ? `<h3 class="intel-subhead">Your blend ${data.picks.revision ? `<small class="muted">saved r${data.picks.revision} by ${esc(data.picks.createdBy)}</small>` : ''}</h3>${blendRecipe(family, names)}<p class="hint">Open "Learn from this channel" on each link and tick what you like; several per link are fine. Each subject learns only from the channels you ticked for it, keeps at most 30% reference, and the rest stays 100% your own. Saving new picks makes an approved blueprint outdated until you analyse again. Your own observations are the strongest evidence: no API watches the videos for you.</p>` : ''}</section>
      <section class="production-card" id="intel-step-2"><div class="production-card-head"><div><span class="micro-label">STEP 2 · COLLECT DATA</span><h2>Competitor scans</h2></div>${action('Read competitors', 'intel-scan', family.id, 'primary')}</div><div class="history-list">${scanRows}</div>${latestScan ? scanDetail(latestScan) : ''}</section>
      ${watchCard(family)}${roadmapCard(family)}
      <section class="production-card" id="intel-step-3"><div class="production-card-head"><div><span class="micro-label">STEP 5 · CLAUDE BLUEPRINT</span><h2>Learn, then differentiate</h2></div>${action('Analyze latest scan', 'intel-analyze', family.id, 'primary')}</div>
        ${analyses.length ? `<div class="chip-row analysis-tabs">${analyses.map(item => `<button type="button" class="button ${item.id === selectedAnalysis ? 'primary' : 'secondary'}" data-select-analysis="${esc(item.id)}">${esc(date(item.createdAt))} · ${esc((INTEL_STATUS[item.status] || [item.status])[0])}${item.review ? ` · ${esc(item.review.decision)}` : ''}</button>`).join('')}</div>` : '<p class="muted">Run a scan, then ask Claude for a blueprint. It must pass the 30/70 rule and the copy guard before you can review it.</p>'}
        ${analysis ? blueprintView(analysis, family, data) : ''}</section>
      ${studiesCard(family)}
    </div><div>${guidanceCard(family, data)}${competitorWatchCard(family, data)}${dataCapsCard()}</div></div>`;
}
// Where this family is on the road: channels listed, read, blueprint made, blueprint approved.
function intelSteps(family, data, latestScan) {
  const n = family.competitors.length, current = data.current, vision = state.videoWatch?.families?.[family.id];
  const watched = (vision?.watches || []).filter(item => item.status === 'watched').length, led = (vision?.roadmaps || []).find(item => item.status === 'approved');
  const steps = [['Add 3-10 channels', n >= 3, `${n} listed`, 'intel-step-1'], ['Read them', Boolean(latestScan), latestScan ? `read ${date(latestScan.createdAt)}` : 'not yet', 'intel-step-2'], ['Watch their videos', watched > 0, watched ? `${watched} watched` : 'not yet', 'intel-step-watch'], ['Roadmap leads the AI', Boolean(led), led ? `r${led.revision} approved` : 'not yet', 'intel-step-roadmap'], ['Claude\'s blueprint', data.analyses.some(item => item.status === 'completed'), data.analyses.length ? `${data.analyses.length} made` : 'not yet', 'intel-step-3'], ['You approve', Boolean(current && !current.outdated), current ? (current.outdated ? 'out of date' : 'approved') : 'not yet', 'intel-step-3']];
  const next = steps.findIndex(([, done]) => !done);
  // Each step jumps to its card (the approval is in the blueprint card). Owner review 2026-10-29: steps must be clickable.
  return `<ol class="intel-steps">${steps.map(([label, done, note, target], k) => `<li class="${done ? 'done' : k === next ? 'next' : ''}"><button type="button" data-intel-step="${target}"><span>${done ? '✓' : k + 1}</span><div><strong>${label}</strong><small>${esc(note)}</small></div></button></li>`).join('')}</ol>`;
}

// 0.107 - The vision brain (owner request 2026-11-11): the program watches competitor videos and studies them by the
// subjects ticked for each channel; the roadmap from every watched video leads the AI in this channel's jobs.
const watchClock = seconds => { if (!Number.isFinite(seconds)) return '--:--'; const s = Math.round(seconds), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60; return h ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}` : `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`; };
const subjectLabel = key => ({retention: 'Retention', beat: 'Where we beat it'})[key] || state.intelligence.competitors.traits[key]?.label || key;
function watchTicked(familyId, vision) {
  if (!watchTicks[familyId]) watchTicks[familyId] = new Set(vision.candidates.flatMap(channel => channel.videos.filter(video => video.preTicked).map(video => video.videoId)));
  return watchTicks[familyId];
}
// 0.119 (owner 2026-12-05): each video says its real state; waiting and running videos were shown as "watched".
const WATCH_STATE = {queued: ['waiting to be watched', 'orange'], running: ['being watched now', 'orange'], watched: ['watched', 'green']};
const watchStateBadge = state => state ? badge(...(WATCH_STATE[state] || ['not watched: reason below', 'gray'])) : '';
// What the watch queue of this channel is doing: done, now, waiting (in order) and failed, with the live step of the
// video being watched (owner 2026-12-05: "show what is happening, what is done and what still waits").
function watchProgress(vision, titleOf) {
  const watches = vision.watches, count = status => watches.filter(item => item.status === status).length;
  const waiting = watches.filter(item => item.status === 'queued').sort((a, b) => a.createdAt.localeCompare(b.createdAt)), running = watches.find(item => item.status === 'running');
  const failed = watches.filter(item => ['failed', 'interrupted', 'quality_failed', 'blocked_budget', 'blocked_quota', 'stale'].includes(item.status)).length;
  if (!waiting.length && !running) return '';
  const live = running && (state.live || []).find(item => item.id === running.id);
  const parts = [[count('watched'), 'watched'], [running ? 1 : 0, 'being watched now'], [waiting.length, 'waiting'], [failed, 'not watched (reasons below)']].filter(([n]) => n).map(([n, label]) => `<b>${n}</b> ${label}`).join(' · ');
  const total = count('watched') + (running ? 1 : 0) + waiting.length + failed;
  return `<div class="watch-progress" aria-live="polite"><p>${parts}</p>${intelMeter(count('watched') + failed, total, false)}
    ${running ? `<p><strong>Now:</strong> ${esc(titleOf(running))}${running.geminiStartedAt ? ` <small class="muted">· Gemini started watching ${esc(date(running.geminiStartedAt))}</small>` : ''}</p>${live ? liveBlock(live, {preview: false}) : ''}` : ''}
    ${!running && waiting[0]?.error ? `<p class="inline-warning">${esc(waiting[0].error)}</p>` : ''}
    ${waiting.length ? `<p class="hint">Next in line: ${waiting.slice(0, 5).map((item, k) => `${k + 1}. ${esc(titleOf(item))}`).join(' · ')}${waiting.length > 5 ? ` and ${waiting.length - 5} more` : ''}. One video at a time; the next starts by itself when one ends.</p>` : ''}</div>`;
}
function watchCard(family) {
  const vision = state.videoWatch?.families?.[family.id];
  if (!vision) return '';
  const ticked = watchTicked(family.id, vision), gemini = intelConnectors('gemini'), links = watchLinks[family.id] || {};
  const states = new Map(vision.candidates.flatMap(channel => channel.videos.map(video => [video.videoId, video])));
  // A row named "Video <id>" shows the title the page already lists for that video (display only).
  const titleOf = item => (/^Video [\w-]{11}$/.test(item.title) && states.get(item.videoId)?.title) || item.title;
  // Only videos not already waiting or being watched count; the button stays off while this channel's queue runs.
  const pending = new Set(['queued', 'running']), busy = vision.watches.filter(item => item.source !== 'file' && pending.has(item.status)).length;
  const chosen = [...ticked].filter(id => !pending.has(states.get(id)?.state)).length + Object.values(links).filter(value => String(value || '').trim()).length;
  const channels = vision.candidates.map(channel => `<details class="watch-channel" data-keep-open="watch-${esc(family.id)}-${esc(channel.competitorKey)}" ${keepOpen.has(`watch-${family.id}-${channel.competitorKey}`) ? 'open' : ''}><summary><strong>${esc(channel.ref || '')} ${esc(channel.name)}</strong> <small class="muted">· learning ${channel.subjects.length === 14 ? 'every subject (nothing ticked for this channel)' : esc(channel.subjects.map(subjectLabel).join(', '))} · ${channel.videos.filter(video => ticked.has(video.videoId)).length} ticked</small></summary>
      ${channel.videos.length ? `<div class="watch-videos">${channel.videos.slice(0, 12).map(video => `<label class="watch-pick"><input type="checkbox" data-watch-pick="${esc(video.videoId)}" data-watch-family="${esc(family.id)}" ${ticked.has(video.videoId) && !pending.has(video.state) ? 'checked' : ''} ${pending.has(video.state) ? 'disabled' : ''}><span>${esc(video.title || video.videoId)} ${watchStateBadge(video.state)}</span><small>${[video.outlierScore ? `${video.outlierScore}× outlier` : '', video.views !== null ? `${intelNumber(video.views)} views` : '', video.durationSeconds ? intelDuration(video.durationSeconds) : '', video.source === 'youtube' ? 'YouTube list' : 'NexLev'].filter(Boolean).join(' · ')}</small></label>`).join('')}</div>` : '<p class="muted">No videos from a scan yet. Read the competitors first, or paste links below.</p>'}
      <label class="watch-link">Or paste video links of this channel <span class="hint">separated by spaces</span><input data-watch-link="${esc(channel.competitorKey)}" data-watch-family="${esc(family.id)}" maxlength="1200" value="${esc(links[channel.competitorKey] || '')}" placeholder="https://www.youtube.com/watch?v=…"></label>
    </details>`).join('');
  const rows = vision.watches.map(item => {
    const open = openWatch === item.id && watchDocs[item.id];
    return `<div class="history-row watch-row ${item.status === 'watched' ? 'active' : ''}"><span class="job-dot ${['queued', 'running'].includes(item.status) ? 'queued' : item.status === 'watched' ? 'completed' : ''}"></span><div>
      <strong>${item.status === 'queued' ? badge('Waiting', 'orange') : item.status === 'running' ? badge('Being watched now', 'orange') : intelStatus(item.status)} ${esc(titleOf(item))}</strong>
      <small>${[item.channel, item.source === 'file' ? `your file ${item.file}` : 'from its YouTube link', `watched by ${item.engineLabel}${item.model ? ` (${item.model})` : ''}`, date(item.createdAt), item.summary ? `${item.summary.moments} moments, ${item.summary.subjects.length} subject(s)` : '', item.usage?.gemini ? `${intelNumber(item.usage.gemini)} Gemini tokens` : item.usage?.tokens ? `${intelNumber(item.usage.tokens)} tokens` : ''].filter(Boolean).map(esc).join(' · ')}</small>
      ${item.summary ? `<p>${esc(item.summary.text)}</p>` : ''}${item.error ? `<p class="inline-warning">${esc(item.error)}</p>` : ''}
      <div class="row-end">${item.status === 'watched' ? `${action(open ? 'Close the study' : 'Open the study', open ? 'intel-watch-close' : 'intel-watch-open', item.id, 'text-button')}<a class="button text-button" href="/api/video-watches/${esc(item.id)}/docx" download>Word</a>` : ''}${['failed', 'interrupted', 'quality_failed', 'blocked_budget', 'blocked_quota', 'stale'].includes(item.status) ? action('Retry', 'intel-watch-retry', item.id, 'text-button') : ''}${['queued', 'running'].includes(item.status) ? '' : action('Remove', 'intel-watch-remove', item.id, 'text-button danger')}</div>
      ${open ? watchStudyView(watchDocs[item.id]) : ''}</div></div>`;
  }).join('');
  return `<section class="production-card" id="intel-step-watch"><div class="production-card-head"><div><span class="micro-label">STEP 3 · THE PROGRAM WATCHES THEIR VIDEOS</span><h2>Watch competitor videos</h2></div><div class="row-end">${busy ? `<button type="button" class="button primary" disabled title="Gemini is still on ${busy} video(s) of this channel">Watching ${busy}…</button>` : action(`Watch ${chosen || ''} with Gemini`.replace('  ', ' '), 'intel-watch-go', family.id, 'primary')}${action('Add a video file', 'intel-watch-file', family.id)}</div></div>
    <p class="hint">Gemini watches each video from its YouTube link, picture and sound; nothing is downloaded. A video you saved yourself can be read by Claude or ChatGPT from its frames and your transcript. Each video becomes a document for every subject you ticked for its channel, plus retention and where we can beat it. ${vision.settings.watchPerChannel} video(s) per channel are ticked for you (Scan settings).</p>
    ${gemini.length ? '' : '<p class="inline-warning">Add a Gemini connection in Connections first: a free API key from aistudio.google.com/apikey.</p>'}
    ${channels || '<p class="muted">Add competitor channels in step 1.</p>'}
    ${busy ? `<p class="hint">Gemini is still on ${busy} video${busy === 1 ? '' : 's'} of this channel, so you can add more when they have finished.</p>` : ''}
    ${rows ? `<h3 class="intel-subhead">Watched videos</h3>${watchProgress(vision, titleOf)}<div class="history-list">${rows}</div>` : ''}</section>`;
}
function watchStudyView(item) {
  const b = item.result || {}, line = (at, text) => `<li><b>${watchClock(at)}</b> ${esc(text)}</li>`;
  const measured = item.measured && Object.keys(item.measured).length ? `<p class="hint">Measured on this PC: ${esc(Object.entries(item.measured).map(([key, value]) => `${key} ${Array.isArray(value) ? value.join(' ') : value}`).join(' · '))}</p>` : '';
  return `<div class="watch-study">${measured}
    <details data-keep-open="study-${esc(item.id)}-timeline"><summary>Timeline · ${b.timeline.length} moments</summary><ul class="intel-list">${b.timeline.map(entry => line(entry.from, `[${entry.part}] ${[entry.seen && `Seen: ${entry.seen}`, entry.heard && `Heard: ${entry.heard}`, entry.technique && `Craft: ${entry.technique}`].filter(Boolean).join(' · ')}`)).join('')}</ul></details>
    ${Object.entries(b.subjects).map(([key, entry]) => `<details data-keep-open="study-${esc(item.id)}-${esc(key)}"><summary><strong>${esc(subjectLabel(key))}</strong> · ${esc(entry.verdict)}</summary>${entry.steps.length ? `<ol class="intel-list">${entry.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>` : ''}${entry.observations.length ? `<ul class="intel-list">${entry.observations.map(obs => line(obs.at, `${obs.what}${obs.why ? ` (${obs.why})` : ''}`)).join('')}</ul>` : ''}${Object.keys(entry.numbers).length ? `<p class="hint">${esc(Object.entries(entry.numbers).map(([name, value]) => `${name}: ${value}`).join(' · '))}</p>` : ''}</details>`).join('')}
    ${b.retention.length ? `<details data-keep-open="study-${esc(item.id)}-retention"><summary><strong>Retention</strong> · added by the program</summary><ul class="intel-list">${b.retention.map(entry => line(entry.at, `${entry.kind === 'drop' ? 'Viewers may leave' : 'Grabs attention'}: ${entry.what}${entry.why ? ` (${entry.why})` : ''}`)).join('')}</ul></details>` : ''}
    ${b.beat.length ? `<details data-keep-open="study-${esc(item.id)}-beat"><summary><strong>Where we beat it</strong> · added by the program</summary><ul class="intel-list">${b.beat.map(entry => line(entry.at, `${entry.weakness} → ${entry.howWeBeatIt}`)).join('')}</ul></details>` : ''}
    ${b.unavailable.length ? `<p class="hint">Not seen or heard: ${esc(b.unavailable.join(' · '))}</p>` : ''}${item.warnings.length ? `<p class="hint">Notes: ${esc(item.warnings.join(' · '))}</p>` : ''}</div>`;
}
function roadmapCard(family) {
  const vision = state.videoWatch?.families?.[family.id];
  if (!vision) return '';
  const watched = vision.watches.filter(item => item.status === 'watched').length, latest = vision.roadmaps[0], ais = sceneAis();
  const busy = vision.roadmaps.some(item => ['queued', 'running'].includes(item.status));
  const buttons = watched && !busy ? ais.map(ai => action(`Make the roadmap with ${ai.name}`, 'intel-roadmap', `${family.id}|${ai.id}`, 'primary')).join('') : '';
  return `<section class="production-card" id="intel-step-roadmap"><div class="production-card-head"><div><span class="micro-label">STEP 4 · THE ROADMAP LEADS THE AI</span><h2>Roadmap from the watched videos</h2></div><div class="row-end">${buttons}</div></div>
    <p class="hint">The AI reads every watched video and writes, for each process (script, voice, storyboard, editing, sound, title and thumbnail), the steps that make our video as good as the best of them or better: their techniques with numbers, at least 70% of our own, and the points you had not ticked. Approved by name, each process becomes a skill pinned to ${esc(family.name)} only, so it directs every job of that process.</p>
    ${!watched ? '<p class="muted">Watch at least one competitor video first.</p>' : ''}${!ais.length && watched ? '<p class="inline-warning">Connect Claude or ChatGPT in Connections to make the roadmap.</p>' : ''}
    ${latest ? roadmapView(latest) : ''}
    ${vision.roadmaps.length > 1 ? `<details data-keep-open="roadmaps-${esc(family.id)}"><summary>Earlier roadmaps (${vision.roadmaps.length - 1})</summary>${vision.roadmaps.slice(1).map(item => `<p>${intelStatus(item.status)} r${item.revision} · ${esc(date(item.createdAt))}${item.review?.reviewer ? ` · ${esc(item.review.reviewer)}` : ''}</p>`).join('')}</details>` : ''}</section>`;
}
function roadmapView(item) {
  const r = item.result, list = (name, items) => items?.length ? `<p class="micro-label">${name}</p><ol class="intel-list">${items.map(line => `<li>${esc(line)}</li>`).join('')}</ol>` : '';
  return `<div class="roadmap"><p>${intelStatus(item.status)} <strong>Roadmap r${item.revision}</strong> <small class="muted">from ${item.videos} watched video(s) · ${esc(date(item.createdAt))}${item.usage?.total ? ` · ${intelNumber(item.usage.total)} tokens` : ''}</small></p>
    ${item.error ? `<p class="inline-warning">${esc(item.error)}</p>` : ''}${r ? `<p>${esc(r.summary)}</p>
    ${r.processes.map(entry => `<details data-keep-open="roadmap-${esc(item.id)}-${esc(entry.process)}"><summary><strong>${esc(entry.label)}</strong>${entry.added ? ' · added by the program' : ''} · ${esc(entry.goal)}</summary>${entry.why ? `<p class="hint">${esc(entry.why)}</p>` : ''}${list('Steps', entry.steps)}${list('Do', entry.do)}${list('Avoid', entry.avoid)}${list('Checks before a job is finished', entry.checks)}${list('Better than every watched video', entry.beat)}${list('Our own (at least 70%)', entry.own)}${Object.keys(entry.numbers).length ? `<p class="hint">${esc(Object.entries(entry.numbers).map(([name, value]) => `${name}: ${value}`).join(' · '))}</p>` : ''}${entry.evidence.length ? `<p class="hint">Evidence: ${esc(entry.evidence.join(', '))}</p>` : ''}</details>`).join('')}
    ${r.missed?.length ? `<details data-keep-open="roadmap-${esc(item.id)}-missed" open><summary><strong>Points you had not ticked</strong> (${r.missed.length})</summary><ul class="intel-list">${r.missed.map(entry => `<li><b>${esc(entry.subject)}</b>: ${esc(entry.why)}</li>`).join('')}</ul></details>` : ''}` : ''}
    ${item.warnings.length ? `<p class="hint">Checks: ${esc(item.warnings.join(' · '))}</p>` : ''}
    ${item.status === 'approved' && item.applied ? `<p class="note">Leading ${esc(String(item.applied.skills.length))} process(es) of this channel's jobs as pinned skills (${esc(item.applied.pins.length)} job pin(s)), approved by ${esc(item.review.reviewer)}.</p>` : ''}
    <div class="row-end">${item.status === 'ready' ? action('Review and approve', 'intel-roadmap-review', item.id, 'primary') : ''}${['failed', 'interrupted', 'quality_failed', 'blocked_budget', 'stale'].includes(item.status) ? action('Retry', 'intel-roadmap-retry', item.id, 'text-button') : ''}${r ? `<a class="button text-button" href="/api/competitor-roadmaps/${esc(item.id)}/docx" download>Word</a>` : ''}</div></div>`;
}

// R05c: the program learns a look from a reference (a video file or screenshots on this PC).
function studiesCard(family) {
  const studies = (state.styleStudies?.studies || []).filter(item => item.familyId === family.id);
  return `<section class="production-card"><div class="production-card-head"><div><span class="micro-label">LEARN A LOOK · CLAUDE STUDIES A REFERENCE</span><h2>Style studies</h2></div>${action('Study a reference', 'intel-study', family.id, 'primary')}</div>
    <p class="hint">Point the program at a video file or screenshots of a video whose look you like, for example a competitor's. FFmpeg measures its cut rhythm and colours on this PC; Claude reads the frames and maps the look onto our engines. It learns techniques only (at most 30%), never a channel's identity, and changes nothing until you approve it and make a style draft.</p>
    ${studies.map(studyView).join('') || '<p class="muted">No studies yet.</p>'}</section>`;
}
function studyView(item) {
  const study = item.study, measured = item.measured, swatch = colour => `<span class="swatch" data-swatch="${esc(colour)}" title="${esc(colour)}"></span>`;
  const retry = ['failed', 'interrupted', 'quality_failed', 'blocked_budget', 'stale'].includes(item.status) && item.attempts < 3;
  return `<article class="study-row">
    <div class="production-card-head"><div><strong>${esc(item.title)}</strong> ${intelStatus(item.status)}<small class="muted"> · ${item.source.kind === 'video' ? 'video file' : `${item.source.files} screenshot${item.source.files === 1 ? '' : 's'}`} · ${esc(item.createdBy)} · ${esc(date(item.createdAt))}${item.usage?.total ? ` · ${intelNumber(item.usage.total)} tokens` : ''}</small></div>
      <div class="row-end">${retry ? action('Retry', 'intel-study-retry', item.id) : ''}${item.status === 'studied' ? action('Review', 'intel-study-review', item.id, 'primary') : ''}${item.status === 'approved' ? action('Create style draft', 'intel-study-draft', item.id, 'primary') : ''}</div></div>
    ${item.error ? `<p class="inline-warning">${esc(item.error)}</p>` : ''}
    ${measured ? `<p class="hint">Measured on this PC: ${measured.shots ? `${measured.shots} shots, median ${measured.medianShotSeconds} s (middle half ${measured.p25ShotSeconds}-${measured.p75ShotSeconds} s)` : 'screenshots, no timing'}${measured.colours?.length ? ` · main colours ${measured.colours.map(swatch).join('')}` : ''}</p>` : ''}
    ${item.sheets ? `<div class="study-sheets">${Array.from({length: item.sheets}, (_, k) => `<img class="contact-sheet" src="/api/style-studies/${esc(item.id)}/sheets/${k + 1}" alt="Contact sheet ${k + 1} of ${esc(item.title)}" loading="lazy">`).join('')}</div>` : ''}
    ${study ? `<p>${esc(study.summary)}</p>
      <dl class="style-facts"><div><dt>Engine</dt><dd>${esc(study.engine)}${study.look ? ` · ${esc(study.look)} look` : ''}</dd></div><div><dt>Palette</dt><dd>${['background', 'primary', 'accent', 'text'].map(key => swatch(study.palette[key])).join('')}</dd></div><div><dt>Shots</dt><dd>${study.pacing.shotMinSeconds}-${study.pacing.shotMaxSeconds} s · ${esc(study.transitions.join(', '))}</dd></div>
        <div><dt>People</dt><dd>${esc(study.characters)}</dd></div><div><dt>Places</dt><dd>${esc(study.places)}</dd></div><div><dt>Words</dt><dd>${esc(study.words)}</dd></div><div><dt>Camera</dt><dd>${esc(study.camera)}</dd></div></dl>
      <h4 class="intel-subhead">Techniques to learn (the 30%)</h4>${intelList(study.learn)}<h4 class="intel-subhead">Our own (the 70%)</h4>${intelList(study.ours)}<h4 class="intel-subhead">Never copy</h4>${intelList(study.avoid)}
      <h4 class="intel-subhead">Planning brief for Claude</h4><p>${esc(study.brief)}</p>${item.warnings.length ? `<p class="hint">${esc(item.warnings.join(' '))}</p>` : ''}` : ''}
    ${item.review ? `<p class="hint">${item.review.decision === 'approved' ? 'Approved' : 'Rejected'} by ${esc(item.review.reviewer)}${item.review.reason ? `: ${esc(item.review.reason)}` : ''}.</p>` : ''}
    ${item.applied.map(entry => `<p class="hint">Style draft created by ${esc(entry.by)} (applied ${esc(entry.applied.join(', ') || 'nothing')}${entry.skipped.length ? `; skipped ${esc(entry.skipped.map(s => s.change).join(', '))}` : ''}). Review and approve it in Production panel → Style Library.</p>`).join('')}
  </article>`;
}

function scanDetail(scan) {
  const channels = scan.result.channels;
  return `<details class="scan-detail"><summary>Latest scan data · ${esc(date(scan.result.retrievedAt))}</summary>${channels.map(channel => {
    const videos = channel.nexlev ? [...(channel.nexlev.outliers || []), ...(channel.nexlev.videos || [])] : [];
    const unique = [...new Map(videos.map(video => [video.videoId, video])).values()].slice(0, 8);
    return `<div class="scan-channel"><h4>${esc(channel.ref)} · ${esc(channel.nexlev?.about?.title || channel.input.value)}</h4>
      ${unique.length ? `<table class="data-table"><thead><tr><th>NexLev video</th><th>Length</th><th>Views</th><th>Outlier</th><th title="Views divided by this channel's median of recent uploads (needs 4 or more videos)">× median</th><th title="The hook formula the title uses (21-formula classifier)">Title formula</th></tr></thead><tbody>${unique.map(video => { const craft = channel.craft?.videos.find(item => item.videoId === video.videoId); return `<tr><td>${esc(video.title || video.videoId)}</td><td>${intelDuration(video.durationSeconds)}</td><td>${intelNumber(video.views)}</td><td>${video.outlierScore ? `${video.outlierScore}×` : '—'}</td><td>${craft?.multiple != null ? `${craft.multiple}×` : '—'}</td><td>${esc(craft?.formula || '—')}</td></tr>`; }).join('')}</tbody></table>${channel.craft && !channel.craft.enough ? '<p class="hint">Fewer than 4 recent videos, so no channel median: a median of one or two videos is noise.</p>' : channel.craft ? `<p class="hint">Channel median ${intelNumber(channel.craft.median)} views over recent uploads. Study the videos far above it, not the biggest numbers.</p>` : ''}` : '<p class="muted">No NexLev video data.</p>'}
      ${(channel.nexlev?.transcripts || []).map(item => `<div class="transcript"><small>${esc(item.ref)} · ${item.wordsPerMinute ?? '—'} words/min · ${intelNumber(item.wordCount)} words</small><p>${esc(item.hookExcerpt)}…</p></div>`).join('')}
      ${channel.youtube && !channel.youtube.purged ? `<details><summary>YouTube public data (display only)</summary><p class="hint">${esc(channel.youtube.title || '')} · ${intelNumber(channel.youtube.subscriberCount === null ? null : Number(channel.youtube.subscriberCount))} subscribers · ${intelNumber(Number(channel.youtube.videoCount))} videos. Shown for reference only; it is not scored or sent to Claude without YouTube's derived-use approval.</p>${channel.youtube.videos.slice(0, 6).map(video => `<small class="yt-row">${esc(video.title)} · ${intelDuration(video.durationSeconds)} · ${video.views ? intelNumber(Number(video.views)) : '—'} views</small>`).join('')}</details>` : channel.youtube?.purged ? '<p class="hint">YouTube data for this scan was deleted after 30 days.</p>' : ''}
    </div>`;
  }).join('')}</details>`;
}

function blueprintView(analysis, family, data) {
  const head = `<div class="blueprint-head"><div>${intelStatus(analysis.status)} ${analysis.review ? badge(`Review: ${analysis.review.decision}`, analysis.review.decision === 'approved' ? 'green' : 'gray') : ''} ${analysis.usage?.total ? badge(`${intelNumber(analysis.usage.total)} tokens`) : ''}</div><small>Attempt ${analysis.attempts}/3 · by ${esc(analysis.createdBy)}${analysis.error ? ` · ${esc(analysis.error)}` : ''}</small></div>`;
  const retry = ['failed', 'interrupted', 'quality_failed', 'blocked_budget', 'usage_unknown', 'stale'].includes(analysis.status) && analysis.attempts < 3 ? action('Retry deliberately', 'intel-analysis-retry', analysis.id, 'secondary') : '';
  if (!analysis.result) return `${head}${analysis.quality?.issues?.length ? `<div class="checks">${intelList(analysis.quality.issues)}</div>` : ''}${retry}`;
  const bp = analysis.result, share = analysis.quality?.referenceSharePercent ?? 0;
  const section = (title, body) => `<div class="bp-section"><span class="micro-label">${title}</span>${body}</div>`;
  const reviewed = analysis.review?.decision === 'approved';
  const actions = `<div class="card-actions">${analysis.status === 'completed' && !analysis.review ? action('Review blueprint', 'intel-review', analysis.id, 'primary') : ''}${reviewed ? action('Revoke approval', 'intel-revoke', analysis.id, 'text-button danger') : ''}${reviewed ? action('Create style draft', 'intel-style-draft', analysis.id, 'secondary') : ''}${reviewed && data.voiceDirection?.analysisId === analysis.id ? action('Use voice direction', 'intel-voice', family.id, 'secondary') : ''}${retry}</div>`;
  return `${head}
    ${analysis.quality && !analysis.quality.passed ? `<div class="checks"><strong>Blocked:</strong>${intelList(analysis.quality.issues)}</div>` : ''}
    <p class="bp-summary">${esc(bp.summary)}</p>
    ${analysis.blend ? `<div class="blend-recipe compact">${intelAreas().map(([area, label]) => { const info = {area, label}, from = analysis.blend.areaSources[area] || []; return `<div class="blend-slot ${from.length ? '' : 'own'}"><b>${esc(info.label)}</b><span>${from.length ? `From ${esc(from.join(' + '))}` : '100% own'}</span>${analysis.quality?.areaShares ? `<small>${analysis.quality.areaShares[info.area]}% reference</small>` : ''}</div>`; }).join('')}</div>` : ''}
    <div class="share-bar" aria-label="Reference versus original share"><span class="share-ref" data-width="${share}">${share}% reference</span><span class="share-own">${100 - share}% original</span></div>
    <div class="bp-grid">
      ${section('Adopt (reference, ≤30%)', `<ul class="intel-list">${bp.adopt.map(item => `<li><b>${esc(item.area)}</b> · ${esc(item.pattern)} <small>${esc(item.refs.join(', '))}</small></li>`).join('')}</ul>`)}
      ${section('Original (≥70%)', `<ul class="intel-list">${bp.original.map(item => `<li><b>${esc(item.area)}</b> · ${esc(item.contribution)}</li>`).join('')}</ul>`)}
      ${section('Script', `<p><b>Hooks:</b> ${esc(bp.script.hookPatterns.join(' · '))}</p><p><b>Structure:</b> ${esc(bp.script.structure.join(' → '))}</p><p><b>Pacing:</b> ${esc(bp.script.pacing)}</p><p><b>Call to action:</b> ${esc(bp.script.callToAction)}</p>`)}
      ${section('Voice-over', `<p>${esc(bp.voice.tone)} · ${esc(bp.voice.emotion)} · ${esc(bp.voice.pace)} pace · energy ${bp.voice.energy}</p>${intelList(bp.voice.delivery)}`)}
      ${section('Editing style', `<p>Recommended: <b>${esc((state.styles.profiles.find(item => item.key === bp.editing.recommendedStyleKey) || {}).name || bp.editing.recommendedStyleKey)}</b></p>${intelList(bp.editing.observations)}${bp.editing.adjustments.length ? `<p><b>Proposed adjustments:</b></p><ul class="intel-list">${bp.editing.adjustments.map(item => `<li><code>${esc(item.setting)}</code> → ${esc(JSON.stringify(item.value))} · ${esc(item.reason)}</li>`).join('')}</ul>` : ''}`)}
      ${section('Visuals', `${intelList(bp.visuals.observations)}<p><b>Sources:</b> ${esc(bp.visuals.recommendedSources.join(', '))}</p>`)}
      ${section('Packaging', `<p><b>Titles:</b> ${esc(bp.packaging.titlePatterns.join(' · '))}</p><p><b>Thumbnails:</b> ${esc(bp.packaging.thumbnailNotes.join(' · '))}</p>`)}
      ${section('Opportunities', `<ul class="intel-list">${bp.opportunities.map(item => `<li>${esc(item.opportunity)} <small>${esc(item.refs.join(', '))}</small></li>`).join('')}</ul>`)}
      ${section('Avoid', bp.avoid.length ? `<ul class="intel-list">${bp.avoid.map(item => `<li>${esc(item.pattern)} — ${esc(item.reason)}</li>`).join('')}</ul>` : '<p class="muted">Nothing listed.</p>')}
      ${section('Competitor positioning', `<ul class="intel-list">${bp.channels.map(item => `<li><b>${esc(item.ref)}</b> ${esc(item.positioning)}</li>`).join('')}</ul>`)}
      ${section(`Confidence · ${esc(bp.confidence.level)}`, `<p>${esc(bp.confidence.rationale)}</p>${intelList(bp.uncertainties)}`)}
    </div>
    ${analysis.applied.length ? `<div class="handoff-rule"><strong>Applied</strong>${analysis.applied.map(item => `<p>Style draft created by ${esc(item.by)} · ${esc(date(item.at))} · ${item.applied.length} adjustment(s) applied${item.skipped.length ? `, ${item.skipped.length} skipped (${esc(item.skipped.map(skip => skip.setting).join(', '))})` : ''}. Review it in Production panel → Style Library.</p>`).join('')}</div>` : ''}
    ${actions}`;
}

function guidanceCard(family, data) {
  const current = data.current;
  return `<section class="production-card"><div class="production-card-head"><div><span class="micro-label">WHAT IT CHANGES</span><h2>Approved guidance</h2></div>${badge(current ? (current.outdated ? 'Outdated' : 'Active') : 'None yet', current && !current.outdated ? 'green' : 'gray')}</div>
    <div class="handoff-record"><span>${data.guidanceActive ? '✓' : '○'}</span><div><strong>Claude script guidance</strong><p>${data.guidanceActive ? 'New Claude script candidates for this family include the approved hook, structure, pacing and avoid list as technique guidance.' : 'Starts after you approve a blueprint for the current competitor list.'}</p></div></div>
    <div class="handoff-record"><span>${data.voiceDirection ? '✓' : '○'}</span><div><strong>Narrator direction</strong><p>${data.voiceDirection ? `${esc(data.voiceDirection.emotion)} · pace ${data.voiceDirection.pace} · energy ${data.voiceDirection.energy}. Applied only when you save a narrator profile.` : 'Available after approval.'}</p></div></div>
    <div class="handoff-record"><span>○</span><div><strong>Editing style</strong><p>"Create style draft" makes a new draft in Editing Engines. You still review, approve and assign it.</p></div></div>
    <div class="handoff-record"><span>${data.packagingBrief ? '✓' : '○'}</span><div><strong>Packaging brief</strong><p>${data.packagingBrief ? `${esc(data.packagingBrief.thumbnailNotes.slice(0, 2).join(' · '))}. Saved for the Packaging Room.` : 'Thumbnail and title lessons, saved for the Packaging Room after approval.'}</p></div></div>
    <div class="handoff-record"><span>${current && !current.outdated ? '✓' : '○'}</span><div><strong>Scene planner guidance</strong><p>${current && !current.outdated ? 'Claude scene plans use the approved visual and editing techniques.' : 'Starts after approval.'}</p></div></div>
    ${current?.outdated ? `<p class="inline-warning">${esc(current.outdatedReason || 'The competitor list changed after this approval.')} Run a new scan and analysis.</p>` : ''}</section>`;
}

// Screenshots the owner attached, read by Claude (R08).
function readsCard(niches) {
  const rows = niches.reads.map(read => {
    const result = read.result, retry = ['failed', 'interrupted', 'quality_failed', 'blocked_budget', 'usage_unknown', 'stale'].includes(read.status) && read.attempts < 3 ? action('Retry deliberately', 'niche-read-retry', read.id, 'text-button') : '';
    return `<div class="read-row"><a href="/api/niche-reads/${esc(read.id)}/image" target="_blank" rel="noopener"><img class="shot-thumb" src="/api/niche-reads/${esc(read.id)}/image" alt="Attached screenshot"></a><div>
      <div>${intelStatus(read.status)} <small>${esc(date(read.createdAt))}${read.usage?.total ? ` · ${intelNumber(read.usage.total)} tokens` : ''}${read.error ? ` · ${esc(read.error)}` : ''}</small></div>
      ${read.note ? `<p class="muted">${esc(read.note)}</p>` : ''}
      ${result ? `<p><strong>${esc(result.niche.title)}</strong> · ${esc(result.seen.platform)} ${esc(result.seen.kind)}</p><p>${esc(result.seen.summary)}</p>
        ${result.channels.length ? `<div class="chip-row">${result.channels.map(item => `<span class="chip ${item.handle ? 'green' : ''}">${esc(item.handle || item.name)}${item.subscribers ? ` · ${esc(item.subscribers)}` : ''}</span>`).join('')}</div>` : ''}
        ${result.patterns.length ? `<span class="micro-label">What makes it work</span>${intelList([...result.patterns, ...result.whyItWorks])}` : ''}
        ${result.questions.length ? `<span class="micro-label">Check before choosing</span>${intelList(result.questions)}` : ''}
        ${action('Create niche idea from this', 'niche-from-read', read.id, 'secondary')}` : ''}${retry}</div></div>`;
  }).join('');
  return `<section class="production-card"><div class="production-card-head"><div><span class="micro-label">SCREENSHOTS</span><h2>Read by Claude</h2></div>${action('Read a screenshot', 'niche-read', '', 'secondary')}</div>${rows || '<p class="muted">Attach a screenshot of a channel, a video, a search page or a post. Claude reads the channels, numbers and patterns it shows and drafts a niche idea for you to check.</p>'}</section>`;
}
// Niche suggestions (0.70): sub-niches of a channel or new niches on the rise, from what the scans already hold.
function suggestionsCard(niches) {
  const src = niches.suggestionSources, level = value => badge(value, value === 'high' ? 'green' : value === 'medium' ? 'orange' : 'gray');
  const have = [`${src.reddit} Reddit scan${src.reddit === 1 ? '' : 's'}`, `${src.youtube} YouTube trend scan${src.youtube === 1 ? '' : 's'}${src.youtube && !src.youtubeApproved ? ' (not used until YouTube derived use is recorded)' : ''}`, `${src.discoveries} NexLev discover${src.discoveries === 1 ? 'y' : 'ies'}`, `${src.tubemind || 0} TubeMind result${src.tubemind === 1 ? '' : 's'}`, `${src.reads} screenshot read${src.reads === 1 ? '' : 's'}`, `competitor scans of ${Object.keys(src.competitorScans).length} channel${Object.keys(src.competitorScans).length === 1 ? '' : 's'}`];
  const rows = niches.suggestions.map(job => {
    const family = state.families.find(item => item.id === job.familyId), result = job.result;
    const retry = ['failed', 'interrupted', 'quality_failed', 'blocked_budget', 'usage_unknown', 'stale'].includes(job.status) && job.attempts < 3 ? action('Retry deliberately', 'niche-suggest-retry', job.id, 'text-button') : '';
    const from = ref => ref === 'F' ? `your channel ${family?.name || ''}` : ref === 'NOTE' ? 'your note' : (item => item ? `${item.kind}${item.label ? `: ${item.label}` : ''}` : ref)(job.evidence.find(item => item.ref === ref));
    return `<div class="suggest-job"><div>${listTick('niche-suggestions', job.id)}${intelStatus(job.status)} <strong>${job.mode === 'sub' ? `Sub-niches of ${esc(family?.name || 'a channel')}` : 'New niches on the rise'}</strong> <small>${esc(date(job.createdAt))}${job.usage?.total ? ` · ${intelNumber(job.usage.total)} tokens` : ''}${job.error ? ` · ${esc(job.error)}` : ''}</small></div>
      ${result ? `<p>${esc(result.summary)}</p><div class="bp-grid">${result.suggestions.map((item, index) => `<div class="bp-section"><p><strong>${esc(item.title)}</strong> Chance to spread ${level(item.viralChance)} Competition ${level(item.competition)}</p><p>${esc(item.description)}</p><p class="muted">${esc(item.whyNow)} ${esc(item.viralWhy)}</p><p><strong>How we win:</strong> ${esc(item.angle)}</p><div class="chip-row">${item.keywords.map(key => `<span class="chip">${esc(key)}</span>`).join('')}</div><small>From: ${esc(item.refs.map(from).join(' · '))}</small><div>${action('Create niche idea from this', 'niche-from-suggestion', `${job.id}:${index}`, 'secondary')}</div></div>`).join('')}</div>${result.avoid.length ? `<span class="micro-label">Better avoided</span>${intelList(result.avoid)}` : ''}` : ''}${retry}</div>`;
  }).join('');
  return `<section class="production-card"><div class="production-card-head"><div><span class="micro-label">SUGGESTIONS</span><h2>Niches the program suggests</h2></div>${action('Suggest niches', 'niche-suggest', '', 'primary')}</div>
    <p>Sub-niches of one of your channels, found in its competitors, or new niches on the rise. Claude learns from what your scans hold now: ${esc(have.join(', '))}.</p><p class="hint">More scans, better suggestions: YouTube and Reddit scans in <a href="#trends">Trending topics</a>, discovery on a niche idea (NexLev), a screenshot read, or a channel's <a href="#competitors">competitor reading</a>.</p>${listTools('niche-suggestions', niches.suggestions.map(job => job.id))}${rows || '<p class="muted">No suggestions yet.</p>'}</section>`;
}
// TubeMind (0.97): the owner's TubeMind connector (tubemind.io) and the research its tools return. Each run is one click;
// results stay 30 days and, while ticked, are evidence for niche suggestions.
const TM_STATUS = {done: ['Research', 'green'], paused: ['Paused by TubeMind', 'orange'], refused: ['Refused', 'gray']};
function tubemindCard(niches) {
  const tm = niches.tubemind || {connections: [], reads: []};
  if (!tm.connections.length) return `<section class="production-card"><div class="production-card-head"><div><span class="micro-label">TUBEMIND</span><h2>TubeMind research</h2></div></div>
    <p>Outlier videos, niche reports with an Enter now · Wait · Avoid verdict, channel research, similar and new channels from your TubeMind account.</p>
    <p class="hint">Connect it once in Connections: choose "TubeMind", paste the connector URL from tubemind.io → Connect AI → "Create connector URL" (it is shown once and holds your key), save and test.</p></section>`;
  const tools = tm.connections.map(connection => `<div class="bp-section"><p><strong>${esc(connection.name)}</strong> ${connection.paused ? badge('Paused by TubeMind', 'orange') : badge('Ready', 'green')}</p>
      ${connection.paused ? '<p class="hint">TubeMind says its research data is paused while YouTube reviews its API use. You can still run a tool: it answers "paused" until TubeMind resumes. Test the connection again in Connections to check.</p>' : ''}
      <div class="card-actions">${connection.tools.map(tool => action(tool.title || tool.name, 'niche-tubemind-run', `${connection.id}|${tool.name}`, 'secondary')).join('')}</div></div>`).join('');
  const reads = tm.reads.map(read => {
    const [label, tone] = TM_STATUS[read.status] || [read.status, 'gray'], asked = Object.entries(read.args).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`).join(' · ');
    return `<div class="suggest-job"><div>${badge(label, tone)} <strong>${esc(read.title || read.tool)}</strong> <small class="muted">${esc(date(read.createdAt))}${asked ? ` · ${esc(asked)}` : ''}</small></div>
      <details><summary>What TubeMind returned</summary><pre class="tm-text">${esc(read.text || '(nothing)')}</pre></details>
      <div class="card-actions">${read.status === 'done' ? action(read.use ? 'Used as evidence (stop)' : 'Use as evidence', 'niche-tubemind-use', read.id, 'text-button') : ''}${action('Remove', 'niche-tubemind-remove', read.id, 'text-button danger')}</div></div>`;
  }).join('');
  return `<section class="production-card"><div class="production-card-head"><div><span class="micro-label">TUBEMIND</span><h2>TubeMind research</h2></div></div>
    <p>Run one of TubeMind's tools with your own words (a niche, a channel, a topic). Results stay 30 days; the ones marked as evidence go into "Niches the program suggests".</p><div class="bp-grid">${tools}</div>${reads || '<p class="muted">No TubeMind results yet.</p>'}</section>`;
}
const GO_LABEL = {strong: ['Go', 'green'], promising: ['Go with a small test', 'orange'], weak: ['No-go for now', 'gray'], do_not_produce: ['Do not produce', 'gray']};
function risingTable(disc) {
  if (!disc.rising?.length) return '';
  return `<span class="micro-label">Rising competitors · grew in the last ${state.intelligence.niches.momentumDays} days (NexLev data)</span><div class="table-scroll"><table class="data-table"><thead><tr><th>Ref</th><th>Channel</th><th>Subscribers</th><th>New videos</th><th>Views on them</th><th>Median</th><th>Best recent video</th><th>Last upload</th></tr></thead><tbody>${disc.rising.map(ref => disc.channels.find(channel => channel.ref === ref)).filter(Boolean).map(channel => `<tr><td>${esc(channel.ref)}</td><td><a href="https://www.youtube.com/channel/${esc(channel.channelId)}" target="_blank" rel="noopener noreferrer">${esc(channel.title || channel.channelId)}</a></td><td>${intelNumber(channel.subscribers)}</td><td>${channel.momentum.uploads}${channel.momentum.lowerBound ? '+' : ''}</td><td>${intelNumber(channel.momentum.views)}${channel.momentum.lowerBound ? '+' : ''}</td><td>${intelNumber(channel.momentum.medianViews)}</td><td>${channel.momentum.best ? `<a href="https://www.youtube.com/watch?v=${esc(channel.momentum.best.videoId)}" target="_blank" rel="noopener noreferrer">${esc(channel.momentum.best.title || channel.momentum.best.videoId)}</a> · ${intelNumber(channel.momentum.best.views)}` : '—'}</td><td>${esc((channel.momentum.lastUpload || '').slice(0, 10))}</td></tr>`).join('')}</tbody></table></div><p class="hint">Channels with two or more uploads in the window, ranked by the views those uploads gained. "+" means every video NexLev listed is recent, so the real numbers are higher.</p>`;
}
function evaluationExtras(result, disc) {
  if (!result.gaps) return '';
  const channelName = ref => disc?.channels.find(channel => channel.ref === ref)?.title || ref;
  const block = (label, items) => `<span class="micro-label">${label}</span>${intelList(items)}`;
  return `<div class="bp-grid">
      <div class="bp-section"><span class="micro-label">The viewers</span><p>${esc(result.audience.who)}</p>${block('What they want', result.audience.wants)}${block('Their pains', result.audience.pains)}${block('What keeps them watching', result.audience.staysFor)}${block('What makes them leave', result.audience.leavesWhen)}</div>
      <div class="bp-section"><span class="micro-label">What competitors miss</span><ul class="intel-list">${result.gaps.map(item => `<li><strong>${esc(item.gap)}</strong> <small>${esc(item.refs.join(', '))}</small><br>${esc(item.howWeFill)}</li>`).join('')}</ul><span class="micro-label">How we win</span><p>${esc(result.howWeWin)}</p></div>
    </div><div class="bp-grid">
      <div class="bp-section"><span class="micro-label">Competitor notes</span>${result.competitorNotes.length ? `<ul class="intel-list">${result.competitorNotes.map(item => `<li><strong>${esc(channelName(item.ref))}</strong>: + ${esc(item.strength)} · − ${esc(item.weakness)}</li>`).join('')}</ul>` : '<p class="muted">None.</p>'}</div>
      <div class="bp-section">${block('Ways to earn beyond AdSense', result.monetization)}</div>
      ${result.markets ? `<div class="bp-section"><span class="micro-label">Where it can do best · Claude's estimate</span><ul class="intel-list">${result.markets.map(item => `<li><strong>${esc(item.language)}</strong> ${badge(item.strength, item.strength === 'high' ? 'green' : item.strength === 'medium' ? 'orange' : 'gray')} ${esc(item.why)}</li>`).join('')}</ul><ul class="intel-list">${result.countryTiers.map(item => `<li><strong>Tier ${item.tier}</strong>: ${esc(item.countries.join(', '))}. ${esc(item.why)}</li>`).join('')}</ul><p><strong>Ages:</strong> ${esc(result.ages.core)}${result.ages.also && result.ages.also !== 'none' ? `, also ${esc(result.ages.also)}` : ''}. ${esc(result.ages.why)}</p><p><strong>Chance to spread:</strong> ${badge(result.viral.chance, result.viral.chance === 'high' ? 'green' : result.viral.chance === 'medium' ? 'orange' : 'gray')} ${esc(result.viral.why)}</p>${block('What makes it spread', result.viral.triggers)}${block('What holds it back', result.viral.risks)}</div>` : ''}
    </div>`;
}

// ---------------------------------------------------------------- Niche Factory view
function nichesView() {
  const niches = state.intelligence.niches, ideas = niches.ideas;
  const active = ideas.filter(item => item.status === 'active');
  if (!ideas.some(item => item.id === selectedIdea)) selectedIdea = active[0]?.id || ideas[0]?.id || '';
  const latest = (list, ideaId) => list.find(item => item.ideaId === ideaId);
  const cards = ideas.map(idea => {
    const discovery = latest(niches.discoveries, idea.id), evaluation = latest(niches.evaluations, idea.id);
    return `<article class="niche-card ${idea.id === selectedIdea ? 'selected' : ''} ${idea.status === 'archived' ? 'archived' : ''}">
      <div class="card-top"><span class="micro-label">${esc(idea.formats.join(' + '))}${idea.status === 'archived' ? ' · archived' : ''}</span>${evaluation?.score !== null && evaluation?.score !== undefined ? `<span class="score-pill ${esc(evaluation.decision)}">${evaluation.score}</span>` : ''}</div>
      <h3>${esc(idea.title)}</h3><p>${esc(idea.description.slice(0, 180))}</p>
      <div class="chip-row">${idea.keywords.map(item => `<span class="chip">${esc(item)}</span>`).join('')}${idea.seedChannels.map(item => `<span class="chip green">${esc(competitorLabel(item))}</span>`).join('')}${(idea.seedVideos || []).length ? `<span class="chip green">${idea.seedVideos.length} video link${idea.seedVideos.length === 1 ? '' : 's'}</span>` : ''}</div>
      <small>${discovery ? `Discovery: ${esc((INTEL_STATUS[discovery.status] || [discovery.status])[0])}` : 'No discovery yet'} · ${evaluation ? `Evaluation: ${esc((INTEL_STATUS[evaluation.status] || [evaluation.status])[0])}${evaluation.decision ? ` · ${esc(evaluation.decision.replaceAll('_', ' '))}` : ''}${evaluation.review ? ` · ${esc(evaluation.review.decision)}` : ''}` : 'not evaluated'}</small>
      <div class="card-actions">${listTick('niche-ideas', idea.id)}${action('Open', 'niche-open', idea.id, 'text-button')}${action('Edit', 'niche-edit', idea.id, 'text-button')}${action(idea.status === 'archived' ? 'Restore' : 'Archive', 'niche-archive', idea.id, 'text-button danger')}</div></article>`;
  }).join('');
  const idea = ideas.find(item => item.id === selectedIdea);
  const used = niches.tokens;
  return heading('Niche Factory', 'Your niche ideas, from your own words, pasted links or screenshots. Discovery finds the competitors that grew in the last 3 months; Claude judges go or no-go, studies the viewers and finds what competitors miss. You decide what becomes a family.', action('Suggest niches', 'niche-suggest', '', 'secondary') + action('Read a screenshot', 'niche-read', '', 'secondary') + action('+ New niche idea', 'niche-new', '', 'primary'))
    + `<div class="production-kpis"><div><span>Active ideas</span><strong>${active.length}</strong><small>${ideas.length - active.length} archived</small></div><div><span>NexLev this month</span><strong>${intelNumber(niches.quota.nexlev.used)}</strong><small>of ${intelNumber(niches.quota.nexlev.cap)} requests</small></div><div><span>Niche tokens ${esc(used.period)}</span><strong>${intelNumber(used.settled + used.reserved)}</strong><small>of ${intelNumber(used.limit)}</small></div><div><span>Shortlisted / approved</span><strong>${niches.evaluations.filter(item => ['shortlisted', 'approved'].includes(item.review?.decision)).length}</strong><small>${niches.evaluations.filter(item => item.review?.familyId).length} became families</small></div></div>`
    + `<div class="intel-grid"><div>${idea ? nicheDetail(idea, niches) : `<section class="production-card">${empty('Add your first niche idea.', 'Describe the idea, add 1-5 keywords and optional seed channels. Discovery uses NexLev; evaluation uses Claude.', action('+ New niche idea', 'niche-new', '', 'primary'))}</section>`}${suggestionsCard(niches)}${tubemindCard(niches)}</div>
      <div><section class="production-card"><div class="production-card-head"><div><span class="micro-label">YOUR IDEAS</span><h2>Niche ideas</h2></div>${action('Settings', 'niche-settings', '', 'secondary')}</div>${listTools('niche-ideas', ideas.map(item => item.id))}<div class="niche-list">${cards || '<p class="muted">No ideas yet.</p>'}</div></section>${readsCard(niches)}${dataCapsCard()}</div></div>`;
}

function nicheDetail(idea, niches) {
  const discovery = niches.discoveries.find(item => item.ideaId === idea.id), evaluation = niches.evaluations.find(item => item.ideaId === idea.id);
  const disc = discovery?.result && discovery.result.channels ? discovery.result : null;
  const discoveryBody = !discovery ? '<p class="muted">No discovery yet. It uses NexLev only when you start it.</p>' : `<div class="history-row"><span class="job-dot ${['queued', 'running'].includes(discovery.status) ? 'queued' : discovery.status === 'completed' ? 'completed' : ''}"></span><div><strong>${intelStatus(discovery.status)} ${esc(date(discovery.createdAt))}</strong><small>${discovery.result?.usage ? `${discovery.result.usage.nexlev} NexLev request(s)` : `Planned ${discovery.scope.plannedUnits.nexlev} NexLev request(s)`} · attempt ${discovery.attempts}/3${discovery.error ? ` · ${esc(discovery.error)}` : ''}</small></div>${['failed', 'interrupted', 'blocked_quota', 'stale'].includes(discovery.status) && discovery.attempts < 3 ? action('Retry deliberately', 'niche-discovery-retry', discovery.id, 'text-button') : ''}</div>
    ${disc ? `${risingTable(disc)}${disc.seeds.map(seed => `<div class="bp-section"><span class="micro-label">${esc(seed.ref)} · niche overview of ${esc(seed.input.title || competitorLabel(seed.input))}${seed.input.fromVideo ? ' (from your video link)' : ''}</span>${seed.overview ? `<dl class="style-facts">${Object.entries(seed.overview).map(([key, value]) => `<div><dt>${esc(key)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>` : `<p class="muted">${esc(seed.errors.join(' ') || 'No overview returned.')}</p>`}</div>`).join('')}
      ${disc.channels.length ? `<table class="data-table"><thead><tr><th>Ref</th><th>Channel</th><th>Subscribers</th><th>Found via</th></tr></thead><tbody>${disc.channels.slice(0, 15).map(channel => `<tr><td>${esc(channel.ref)}</td><td><a href="https://www.youtube.com/channel/${esc(channel.channelId)}" target="_blank" rel="noopener noreferrer">${esc(channel.title || channel.channelId)}</a></td><td>${intelNumber(channel.subscribers)}</td><td>${esc(channel.sources.join(', '))}</td></tr>`).join('')}</tbody></table>` : ''}
      ${disc.keywords.map(item => `<div class="bp-section"><span class="micro-label">${esc(item.ref)} · "${esc(item.keyword)}"</span>${item.videos.length ? `<ul class="intel-list">${item.videos.slice(0, 6).map(video => `<li>${esc(video.title || video.videoId)} <small>${esc(video.channelTitle || '')} · ${intelNumber(video.views)} views</small></li>`).join('')}</ul>` : `<p class="muted">${esc(item.error || 'No results.')}</p>`}</div>`).join('')}
      ${disc.analytics.length ? `<table class="data-table"><thead><tr><th>Ref</th><th>Channel</th><th>Monthly views</th><th>Est. monthly revenue</th><th>RPM</th></tr></thead><tbody>${disc.analytics.map(item => `<tr><td>${esc(item.ref)}</td><td>${esc(item.channelRef)}</td><td>${intelNumber(item.monthlyViews)}</td><td>${item.estimatedMonthlyRevenue === null ? '—' : `$${intelNumber(item.estimatedMonthlyRevenue)}`}</td><td>${item.rpm ?? '—'}</td></tr>`).join('')}</tbody></table><p class="hint">Revenue and RPM are NexLev estimates for other people's channels — not facts and not a forecast for yours.</p>` : ''}` : ''}`;
  return `<section class="production-card"><div class="production-card-head"><div><span class="micro-label">NICHE IDEA · r${idea.revision}</span><h2>${esc(idea.title)}</h2></div><div class="row-end">${idea.status === 'active' ? action('Run discovery', 'niche-discover', idea.id, 'secondary') + action('Evaluate with Claude', 'niche-evaluate', idea.id, 'primary') : ''}</div></div>
      <p>${esc(idea.description)}</p><p class="muted">${esc([idea.audience, idea.countries.join(', ')].filter(Boolean).join(' · '))}</p>
      <h3 class="intel-subhead">Discovery</h3>${discoveryBody}
      <h3 class="intel-subhead">Evaluation</h3>${evaluation ? evaluationView(evaluation, niches, disc) : '<p class="muted">No evaluation yet. Claude scores the idea with the rubric; the program computes the score.</p>'}
    </section>`;
}

function evaluationView(evaluation, niches, disc = null) {
  const head = `<div class="blueprint-head"><div>${intelStatus(evaluation.status)} ${evaluation.review ? badge(`Review: ${evaluation.review.decision}`, evaluation.review.decision === 'approved' ? 'green' : 'gray') : ''} ${evaluation.usage?.total ? badge(`${intelNumber(evaluation.usage.total)} tokens`) : ''}</div><small>Attempt ${evaluation.attempts}/3${evaluation.error ? ` · ${esc(evaluation.error)}` : ''}</small></div>`;
  const retry = ['failed', 'interrupted', 'quality_failed', 'blocked_budget', 'usage_unknown', 'stale'].includes(evaluation.status) && evaluation.attempts < 3 ? action('Retry deliberately', 'niche-evaluation-retry', evaluation.id, 'secondary') : '';
  if (!evaluation.result) return `${head}${evaluation.quality?.issues?.length ? `<div class="checks">${intelList(evaluation.quality.issues)}</div>` : ''}${retry}`;
  const result = evaluation.result;
  const rubric = niches.rubric.map(item => {
    const rating = result.ratings[item.key];
    return `<div class="rubric-row"><div><strong>${esc(item.label)}</strong><small>${item.weight}% weight · ${esc(rating.refs.join(', '))}</small></div><div class="rubric-bar">${intelMeter(rating.rating, 5, false)}<b>${rating.rating}/5</b></div><p>${esc(rating.rationale)}</p></div>`;
  }).join('');
  const filters = niches.hardFilters.map(key => `<span class="${result.hardFilters[key].pass ? 'pass' : 'fail'}" title="${esc(result.hardFilters[key].note)}">${result.hardFilters[key].pass ? '✓' : '✕'} ${esc(key)}</span>`).join('');
  const reviewActions = evaluation.status === 'completed' && !evaluation.review?.familyId ? `${evaluation.review?.decision !== 'approved' ? action('Review niche', 'niche-review', evaluation.id, 'primary') : ''}${evaluation.review?.decision === 'approved' ? action('Create family from niche', 'niche-family', evaluation.id, 'primary') : ''}` : '';
  return `${head}
    ${evaluation.quality && !evaluation.quality.passed ? `<div class="checks"><strong>Blocked:</strong>${intelList(evaluation.quality.issues)}</div>` : ''}
    <div class="score-panel"><div class="score-dial ${esc(evaluation.decision)}"><b>${evaluation.score}</b><small>/100</small></div><div><strong class="decision-label">${badge(...(GO_LABEL[evaluation.decision] || [evaluation.decision, 'gray']))} ${esc(evaluation.decision.replaceAll('_', ' '))}</strong><p>${esc(result.positioning)}</p><small class="muted">The score is a decision aid computed by the program from the five ratings, not a probability. A failed hard filter always means "do not produce".</small></div></div>
    <div class="qc-checks">${filters}</div>
    ${rubric}
    <div class="bp-grid">
      <div class="bp-section"><span class="micro-label">20 episode ideas</span><ol class="episode-list">${result.episodeIdeas.map(item => `<li>${esc(item)}</li>`).join('')}</ol></div>
      <div class="bp-section"><span class="micro-label">Reasons to reject</span>${intelList(result.reasonsToReject)}<span class="micro-label">Recommended competitors</span>${result.recommendedCompetitorChannels?.length ? `<ul class="intel-list">${result.recommendedCompetitorChannels.map(item => `<li><a href="https://www.youtube.com/channel/${esc(item.channelId)}" target="_blank" rel="noopener noreferrer">${esc(item.title || item.channelId)}</a></li>`).join('')}</ul>` : '<p class="muted">None.</p>'}<span class="micro-label">Suggested style</span><p>${esc((state.styles.profiles.find(item => item.key === result.recommendedStyleKey) || {}).name || result.recommendedStyleKey)}</p><span class="micro-label">Family draft</span><p>${esc(result.familyDraft.name)} · ${esc(result.familyDraft.format)} · ${esc(result.familyDraft.countries.join(', '))}</p></div>
    </div>
    ${evaluationExtras(result, disc)}
    <p class="muted">${esc(result.summary)} · Confidence ${esc(result.confidence.level)}: ${esc(result.confidence.rationale)}</p>
    ${evaluation.review?.familyId ? `<div class="handoff-rule"><strong>Family created</strong><p>${esc(state.families.find(item => item.id === evaluation.review.familyId)?.name || 'Linked family')} was created from this niche.</p></div>` : ''}
    <div class="card-actions">${reviewActions}${retry}</div>`;
}

// ---------------------------------------------------------------- Trending topics view (R07)
let trendSelected = '', trendCache = {}, trendFilter = {keyword: '', maxSubs: '', format: 'all', leftOut: false};
const LEFT_OUT = {niche: 'outside the niche', bigger: 'bigger channel than yours', hidden: 'channel hides its size', views: 'too few views'};
const DAY_MS = 86400000;
function trendScanFull(scans) {
  const chosen = scans.find(item => item.id === trendSelected) || scans[0];
  if (!chosen) return null;
  if (chosen.result?.videos || chosen.result?.purged || !chosen.result) return chosen;
  if (trendCache[chosen.id]) return trendCache[chosen.id];
  api(`/api/trend-scans/${chosen.id}`, undefined, 'GET').then(scan => { trendCache[scan.id] = scan; render(); }).catch(error => toast(error.message, true));
  return chosen;
}
function trendsView() {
  const trends = state.intelligence.trends, scans = trends.scans, quota = trends.quota.youtube, scan = trendScanFull(scans);
  const history = scans.map(item => `<div class="history-row ${scan && item.id === scan.id ? 'selected' : ''}">${listTick('trend-scans', item.id)}<span class="job-dot ${['queued', 'running'].includes(item.status) ? 'queued' : item.status === 'completed' ? 'completed' : ''}"></span><div><strong>${intelStatus(item.status)} ${esc(date(item.createdAt))} · last ${item.scope.days} day${item.scope.days === 1 ? '' : 's'}</strong><small>${item.scope.niche ? `${esc(item.scope.niche.name.slice(0, 50))} · ` : ''}${esc(item.scope.keywords.slice(0, 6).join(', '))}${item.scope.keywords.length > 6 ? ` +${item.scope.keywords.length - 6}` : ''} · ${item.scope.source === 'reddit' ? `Reddit · ${item.result?.usage ? intelNumber(item.result.usage.reddit) : `up to ${intelNumber(item.scope.plannedUnits.reddit)}`} requests` : item.result?.usage ? `${intelNumber(item.result.usage.youtube)} units` : `up to ${intelNumber(item.scope.plannedUnits.youtube)} units`}${item.purgedAt ? ' · YouTube data deleted after 30 days' : ''}${item.error ? ` · ${esc(item.error)}` : ''}</small></div><div class="row-end">${action('Open', 'trend-open', item.id, 'text-button')}${action('Scan again', 'trend-again', item.id, 'text-button')}${['failed', 'partial', 'interrupted', 'blocked_quota', 'stale'].includes(item.status) && item.attempts < 3 ? action('Retry deliberately', 'trend-scan-retry', item.id, 'text-button') : ''}</div></div>`).join('');
  return heading('Trending topics', 'The most-viewed YouTube videos of the last days for your keywords: what is working right now in your niches and for your competitors. YouTube\'s numbers are shown as YouTube gives them and deleted after 30 days.', action('Settings', 'trend-settings', '', 'secondary') + action('+ Reddit scan', 'trend-reddit', '', 'secondary') + action('+ New scan', 'trend-new', '', 'primary'))
    + `<div class="production-kpis"><div><span>YouTube units today</span><strong>${intelNumber(quota.used)}</strong><small>of ${intelNumber(quota.cap)} · each keyword costs 100</small></div><div><span>Scans</span><strong>${scans.length}</strong><small>kept 30 days</small></div><div><span>Topic ideas</span><strong>${trends.topics.filter(item => item.status === 'completed').length}</strong><small>Claude, per family</small></div><div><span>YouTube derived use</span><strong>${trends.derivedApproved ? 'Recorded' : 'Not recorded'}</strong><small>${trends.derivedApproved ? 'scores and topic ideas on' : 'display only'}</small></div></div>`
    + `<section class="production-card trend-meaning"><span class="micro-label">WHAT COUNTS AS TRENDING</span><div class="trend-measures"><div><b>1 · Many views</b><p>Only videos with at least the views you choose are kept; a video with a few dozen views is not a trend.</p></div><div><b>2 · Far above its channel's usual</b><p>With NexLev, each channel in your niche shows the videos that got at least twice its usual views: proven demand. Claude can turn these into topic ideas.</p></div><div><b>3 · Rising fast and interest</b><p>Views a day and likes and comments per 1,000 views are worked out from YouTube's numbers, so they show only after you record YouTube's approval for that (Settings)${trends.derivedApproved ? ': recorded' : ''}.</p></div></div></section>`
    + trendWatchCard()
    + `${scan ? trendScanCard(scan, trends) : `<section class="production-card">${empty('Run your first trend scan.', 'Paste your niche keywords (up to 30), choose 7 or 30 days, and the program lists the most-viewed videos of that time for each keyword.', action('+ New scan', 'trend-new', '', 'primary'))}</section>`}
      <div class="intel-grid"><section class="production-card"><div class="production-card-head"><div><span class="micro-label">HISTORY</span><h2>Scans</h2></div></div>${listTools('trend-scans', scans.map(item => item.id))}${history || '<p class="muted">No scans yet.</p>'}</section><div>${dataCapsCard()}</div></div>`;
}
// A Reddit scan (0.57): the top posts for each keyword, as signals of what people in the niche talk about.
function redditScanCard(scan, trends) {
  const result = scan.result;
  const head = `<div class="production-card-head"><div><span class="micro-label">REDDIT SCAN · ${esc(date(scan.createdAt))}</span><h2>${esc(scan.scope.keywords.length)} keyword${scan.scope.keywords.length === 1 ? '' : 's'}${scan.scope.subreddits?.length ? ` in ${esc(scan.scope.subreddits.map(name => `r/${name}`).join(', '))}` : ' across Reddit'} · last ${scan.scope.days} day${scan.scope.days === 1 ? '' : 's'}</h2></div><div class="row-end">${result?.posts?.length && !scan.purgedAt ? action('Topic ideas with Claude', 'trend-topics', scan.id, 'primary') : ''}</div></div>`;
  if (!result || !result.posts) return `<section class="production-card">${head}<p class="muted">${scan.purgedAt ? 'Reddit posts are kept for 30 days; this scan\'s posts were deleted.' : ['queued', 'running'].includes(scan.status) ? 'Searching Reddit…' : esc(scan.error || 'No posts.')}</p></section>`;
  const keywordName = new Map(result.keywords.map(item => [item.ref, item.keyword]));
  const rows = result.posts.filter(item => !trendFilter.keyword || item.keywords.includes(trendFilter.keyword));
  const table = `<div class="table-scroll"><table class="data-table trend-table"><thead><tr><th>#</th><th>Post</th><th>Subreddit</th><th>Posted</th><th>Votes</th><th>Comments</th><th>Keyword</th></tr></thead><tbody>${rows.map(item => `<tr><td>${esc(item.ref)}</td><td><a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.title)}</a>${item.flair ? ` <span class="chip">${esc(item.flair)}</span>` : ''}</td><td>r/${esc(item.subreddit)}</td><td>${esc((item.createdAt || '').slice(0, 10))}</td><td>${intelNumber(item.score)}</td><td>${intelNumber(item.comments)}</td><td>${esc(item.keywords.map(ref => keywordName.get(ref)).join(', '))}</td></tr>`).join('')}</tbody></table></div>`;
  const filters = `<div class="trend-filters"><label>Keyword<select id="trend-keyword"><option value="">All keywords</option>${result.keywords.map(item => `<option value="${esc(item.ref)}" ${trendFilter.keyword === item.ref ? 'selected' : ''}>${esc(item.keyword)} (${item.kept ?? item.count} of ${item.count})</option>`).join('')}</select></label></div>`;
  const topics = trends.topics.filter(item => item.scanId === scan.id);
  return `<section class="production-card">${head}<p class="hint">${rows.length} of ${result.posts.length} posts · retrieved ${esc(date(result.retrievedAt))} · deleted on ${esc((scan.expiresAt || '').slice(0, 10))}. Posts show what people ask and argue about; Claude turns them into original topics and never retells a post or uses its words.</p>
    ${result.errors?.length ? `<div class="checks">${intelList(result.errors)}</div>` : ''}${filters}${table}
    <h3 class="intel-subhead">Topic ideas</h3>${listTools('trend-topics', topics.map(job => job.id))}${topics.length ? topics.map(trendTopicsView).join('') : '<p class="muted">Ask Claude to turn these posts into topic ideas for one of your families.</p>'}</section>`;
}
function trendScanCard(scan, trends) {
  if (scan.scope.source === 'reddit') return redditScanCard(scan, trends);
  const result = scan.result;
  const head = `<div class="production-card-head"><div><span class="micro-label">TREND SCAN · ${esc(date(scan.createdAt))}</span><h2>${esc(scan.scope.keywords.length)} keyword${scan.scope.keywords.length === 1 ? '' : 's'} · last ${scan.scope.days} day${scan.scope.days === 1 ? '' : 's'}</h2></div><div class="row-end">${result?.videos?.length && !scan.purgedAt ? action('Topic ideas with Claude', 'trend-topics', scan.id, trends.derivedApproved || (result.demand?.videos?.length || 0) >= 3 ? 'primary' : 'secondary') : ''}</div></div>`;
  if (!result || !result.videos) return `<section class="production-card">${head}<p class="muted">${scan.purgedAt ? 'YouTube data about other channels is kept for 30 days; this scan\'s videos were deleted. The keywords stay so you can scan again.' : ['queued', 'running'].includes(scan.status) ? 'Searching YouTube…' : esc(scan.error || 'No videos.')}</p>${result?.keywords ? `<div class="chip-row">${result.keywords.map(item => `<span class="chip">${esc(item.keyword)}</span>`).join('')}</div>` : ''}</section>`;
  const keywordName = new Map(result.keywords.map(item => [item.ref, item.keyword])), maxSubs = Number(trendFilter.maxSubs) || null, derived = trends.derivedApproved;
  const aside = result.videos.filter(video => video.leftOut).length, scope = scan.scope;
  const rows = result.videos.filter(video => (trendFilter.leftOut || !video.leftOut) && (!trendFilter.keyword || video.keywords.includes(trendFilter.keyword))
    && (!maxSubs || (result.channels[video.channelId]?.subscribers ?? Infinity) < maxSubs)
    && (trendFilter.format === 'all' || (trendFilter.format === 'shorts') === (Number.isFinite(video.durationSeconds) && video.durationSeconds <= 180))
    && (trendFilter.look !== 'same' || video.sameLook));
  const age = video => Math.max(1, (Date.parse(result.retrievedAt) - Date.parse(video.publishedAt)) / DAY_MS);
  const table = `<div class="table-scroll"><table class="data-table trend-table"><thead><tr><th>#</th><th>Video</th><th>Channel</th><th>Published</th><th>Views</th>${derived ? '<th>Views a day</th><th>Views per subscriber</th><th>Interest (likes + comments per 1,000 views)</th>' : ''}<th>Likes</th><th>Comments</th><th>Subscribers</th><th>Length</th><th>Keyword</th></tr></thead><tbody>${rows.map(video => {
    const channel = result.channels[video.channelId] || {};
    return `<tr class="${video.leftOut ? 'left-out' : ''}"><td>${esc(video.ref)}</td><td><a href="https://www.youtube.com/watch?v=${esc(video.videoId)}" target="_blank" rel="noopener noreferrer">${esc(video.title || video.videoId)}</a>${video.sameLook ? ' <span class="chip green">same look</span>' : ''}${video.leftOut ? ` <span class="chip">left out: ${esc(LEFT_OUT[video.leftOut])}</span>` : ''}</td><td><a href="https://www.youtube.com/channel/${esc(video.channelId)}" target="_blank" rel="noopener noreferrer">${esc(channel.title || video.channelTitle || video.channelId)}</a></td><td>${esc((video.publishedAt || '').slice(0, 10))}</td><td>${intelNumber(video.views)}</td>${derived ? `<td>${video.views === null ? '—' : intelNumber(Math.round(video.views / age(video)))}</td><td>${video.views === null || !channel.subscribers ? '—' : (video.views / channel.subscribers).toFixed(1)}</td><td>${!video.views || video.likes === null ? '—' : ((video.likes + (video.comments || 0)) / video.views * 1000).toFixed(1)}</td>` : ''}<td>${intelNumber(video.likes)}</td><td>${intelNumber(video.comments)}</td><td>${channel.subscribers === null || channel.subscribers === undefined ? 'hidden' : intelNumber(channel.subscribers)}</td><td>${intelDuration(video.durationSeconds)}</td><td>${esc(video.keywords.map(ref => keywordName.get(ref)).join(', '))}</td></tr>`;
  }).join('')}</tbody></table></div>`;
  const filters = `<div class="trend-filters"><label>Keyword<select id="trend-keyword"><option value="">All keywords</option>${result.keywords.map(item => `<option value="${esc(item.ref)}" ${trendFilter.keyword === item.ref ? 'selected' : ''}>${esc(item.keyword)} (${item.kept ?? item.count} of ${item.count})</option>`).join('')}</select></label><label>Channel size<select id="trend-maxsubs">${[['', 'Any size'], ['1000', 'Under 1,000'], ['3000', 'Under 3,000'], ['10000', 'Under 10,000'], ['50000', 'Under 50,000'], ['100000', 'Under 100,000'], ['1000000', 'Under 1 million']].map(([value, label]) => `<option value="${value}" ${String(trendFilter.maxSubs || '') === value ? 'selected' : ''}>${label}</option>`).join('')}</select></label><label>Length<select id="trend-format"><option value="all" ${trendFilter.format === 'all' ? 'selected' : ''}>All</option><option value="long" ${trendFilter.format === 'long' ? 'selected' : ''}>Longer than 3 minutes</option><option value="shorts" ${trendFilter.format === 'shorts' ? 'selected' : ''}>3 minutes or less</option></select></label>${scope.niche?.lookWords?.length ? `<label>Look<select id="trend-look"><option value="all">Any look</option><option value="same" ${trendFilter.look === 'same' ? 'selected' : ''}>Same look as mine</option></select></label>` : ''}${action(maxSubs === 3000 ? 'All channel sizes' : 'Small channels only (under 3,000)', 'trend-small', '', 'text-button')}${aside ? action(trendFilter.leftOut ? `Hide the ${aside} left out` : `Show the ${aside} left out`, 'trend-leftout', '', 'text-button') : ''}</div>`;
  const left = result.leftOut || {}, kept = result.videos.length - aside;
  const inside = scope.niche || scope.maxSubscribers ? `<p class="trend-niche"><strong>${scope.niche ? `Inside the niche: ${esc(scope.niche.name)}` : 'Any niche'}</strong>${scope.niche?.topicWords ? ` · topic ${esc(scope.niche.topicWords.join(', '))}${scope.niche.angleWords.length ? ` + angle ${esc(scope.niche.angleWords.join(', '))}` : ''}${scope.niche.lookWords.length ? ` · look ${esc(scope.niche.lookWords.join(', '))}` : ''}` : scope.niche ? ` · words ${esc(scope.niche.words.join(', '))}` : ''}${scope.maxSubscribers ? ` · channels up to ${intelNumber(scope.maxSubscribers)} subscribers` : ''}. ${kept} video${kept === 1 ? '' : 's'} kept${aside ? `, ${aside} left out (${[[left.niche, 'outside the niche'], [left.views, 'too few views'], [left.bigger, 'bigger channels'], [left.hidden, 'size hidden']].filter(([count]) => count).map(([count, label]) => `${count} ${label}`).join(', ')}); Claude only ever reads the kept ones` : ''}.</p>` : '';
  const errors = result.errors?.length ? `<div class="checks">${intelList(result.errors)}</div>` : '';
  const topics = trends.topics.filter(item => item.scanId === scan.id);
  // 0.83 (owner test 2026-11-03): say plainly when a scan is too thin to show a trend, and which phrases found nothing.
  const keptVideos = result.videos.filter(video => !video.leftOut), best = Math.max(0, ...keptVideos.map(video => video.views || 0));
  const empty = scope.niche ? result.keywords.filter(item => item.kept === 0 && !item.error) : [];
  const proven = result.demand?.videos?.length || 0;
  const thin = scope.niche && proven < 3 && (keptVideos.length < 5 || best < 1000) ? `<div class="inline-warning trend-thin"><b>Not enough to call a trend.</b> ${keptVideos.length} video${keptVideos.length === 1 ? '' : 's'} in the last ${scope.days} days fit${keptVideos.length === 1 ? 's' : ''} the niche${keptVideos.length ? `, and the best has ${intelNumber(best)} views` : ''}. ${scope.days < 90 ? 'A small niche needs a longer look back: scan the last 90 or 180 days. ' : ''}${empty.length ? `These phrases found nothing inside the niche: ${empty.map(item => `“${esc(item.keyword)}”`).join(', ')}${scope.niche.angleWords?.length ? `; a phrase should name the angle too (${esc(scope.niche.angleWords.slice(0, 3).join(', '))})` : ''}. ` : ''}${action('Scan again with these settings', 'trend-again', scan.id, 'text-button')}</div>` : '';
  return `<section class="production-card">${head}
    ${inside}<p class="hint">${rows.length} of ${result.videos.length} videos · retrieved ${esc(date(result.retrievedAt))} · YouTube data deleted on ${esc((scan.expiresAt || '').slice(0, 10))}. ${derived ? 'Views a day and views per subscriber are worked out by this program from YouTube\'s numbers.' : 'A video with many views on a small channel means the topic is in demand. Scores and Claude topic ideas need YouTube\'s approval for derived use (Settings).'}</p>
    ${thin}${trendDemand(result)}${errors}${filters}${table}
    <h3 class="intel-subhead">Topic ideas</h3>${listTools('trend-topics', topics.map(job => job.id))}${topics.length ? topics.map(trendTopicsView).join('') : `<p class="muted">${trends.derivedApproved ? 'Ask Claude to turn this scan into topic ideas for one of your families.' : proven >= 3 ? 'Ask Claude to turn the proven demand into topic ideas. YouTube\'s own list above stays for reading only until you record its approval.' : 'Locked: YouTube data about other channels is display-only until you record YouTube\'s approval for derived use in Settings. Read the list yourself and start drafts from what you see.'}</p>`}
  </section>`;
}
// Proven demand (0.84): NexLev's outliers of the niche's channels, best first.
function trendDemand(result) {
  const demand = result.demand;
  if (!demand) return '';
  const rows = demand.videos.map(video => `<tr><td>${esc(video.ref)}</td><td><a href="https://www.youtube.com/watch?v=${esc(video.videoId)}" target="_blank" rel="noopener noreferrer">${esc(video.title || video.videoId)}</a></td><td>${esc(video.channelTitle || '')}</td><td>${intelNumber(video.views)}</td><td><b>${Number(video.outlierScore).toFixed(1)}×</b></td><td>${esc((video.publishedAt || '').slice(0, 10))}</td></tr>`).join('');
  return `<h3 class="intel-subhead">Proven demand · ${demand.videos.length} video${demand.videos.length === 1 ? '' : 's'} far above their channel's usual</h3><p class="hint">NexLev's measure for ${demand.channels} channel${demand.channels === 1 ? '' : 's'} in your niche: each video got at least twice its own channel's usual views, so its audience really wanted it. This is the list Claude's topic ideas lean on.</p>${demand.errors?.length ? `<div class="checks">${intelList(demand.errors)}</div>` : ''}${rows ? `<div class="table-scroll"><table class="data-table trend-table"><thead><tr><th>#</th><th>Video</th><th>Channel</th><th>Views</th><th>Times its channel's usual</th><th>Published</th></tr></thead><tbody>${rows}</tbody></table></div>` : '<p class="muted">No video of these channels did twice their usual inside the niche.</p>'}`;
}
function trendTopicsView(job) {
  const family = state.families.find(item => item.id === job.familyId);
  const head = `<div class="blueprint-head"><div>${listTick('trend-topics', job.id)}${intelStatus(job.status)} <strong>${esc(family?.name || 'Family')}</strong> ${job.usage?.total ? badge(`${intelNumber(job.usage.total)} tokens`) : ''}</div><small>${esc(date(job.createdAt))} · attempt ${job.attempts}/3${job.error ? ` · ${esc(job.error)}` : ''}</small></div>`;
  const retry = ['failed', 'interrupted', 'quality_failed', 'blocked_budget', 'usage_unknown', 'stale'].includes(job.status) && job.attempts < 3 ? action('Retry deliberately', 'trend-topics-retry', job.id, 'text-button') : '';
  if (!job.result) return `<div class="bp-section">${head}${retry}</div>`;
  const ref = refs => refs.map(item => `<span class="chip" title="${esc(job.refIndex[item]?.title || '')}">${esc(item)}</span>`).join('');
  return `<div class="bp-section">${head}<p>${esc(job.result.summary)}</p>
    <div class="chip-row">${job.result.themes.map(theme => `<span class="chip green" title="${esc(theme.why)}">${esc(theme.name)}</span>`).join('')}</div>
    <div class="topic-grid">${job.result.topics.map((topic, index) => `<article class="topic-card"><span class="micro-label">${esc(topic.format)} · confidence ${esc(topic.confidence)}</span><h4>${esc(topic.title)}</h4>${topic.offNiche ? '<p><span class="chip orange">May be outside the niche: it names neither its subject and angle</span></p>' : ''}<p><strong>Hook:</strong> ${esc(topic.hook)}</p><p><strong>Promise:</strong> ${esc(topic.promise)}</p><p><strong>Why they click:</strong> ${esc(topic.whyClick)}</p><p><strong>What we add:</strong> ${esc(topic.angle)}</p><div class="chip-row">${ref(topic.refs)}</div>${family && !family.archived ? action('Start a draft', 'trend-draft', `${job.id}:${index}`, 'text-button') : ''}</article>`).join('')}</div>
    ${job.result.avoid.length ? `<span class="micro-label">Avoid</span>${intelList(job.result.avoid)}` : ''}</div>`;
}

// ---------------------------------------------------------------- one dialog for every intelligence action
function intelDialog(kind, title, kicker, body, submitLabel, data = {}) {
  const form = document.getElementById('intel-form');
  form.reset();
  form.dataset.kind = kind;
  form.dataset.payload = JSON.stringify(data);
  document.getElementById('intel-heading').textContent = title;
  document.getElementById('intel-kicker').textContent = kicker;
  document.getElementById('intel-body').innerHTML = body;
  form.querySelector('.form-error').hidden = true;
  form.querySelector('[type=submit]').textContent = submitLabel;
  document.getElementById('intel-dialog').showModal();
}
function connectorSelect(name, provider, label, optional) {
  const items = intelConnectors(provider);
  // A tested connector is preselected; optional sources can still be switched off.
  return `<label>${label}<select name="${name}">${items.map(item => `<option value="${esc(item.id)}">${esc(item.name)}</option>`).join('')}${optional || !items.length ? `<option value="">${optional ? 'Do not use' : 'No tested connector'}</option>` : ''}</select>${!items.length ? `<span class="hint">No tested ${esc(provider)} connector yet. Add and test one in Connections.</span>` : ''}</label>`;
}
function connectorPayload(form, name) {
  const id = form.elements[name]?.value;
  if (!id) return null;
  const connector = state.connectors.find(item => item.id === id);
  return connector ? {id: connector.id, revision: connector.revision} : null;
}
const nameField = (label = 'Your name', name = 'person') => `<label>${label}<input name="${name}" required minlength="2" maxlength="80" autocomplete="name"></label>`;

function intelAction(command, id, button) {
  const family = state.families.find(item => item.id === id);
  const familyData = family && state.intelligence.competitors.families[family.id];
  if (command === 'intel-picks-discard') { delete pendingPicks[id]; render(); return; }
  if (command === 'intel-watch-go') {
    const vision = state.videoWatch.families[id], ticked = watchTicked(id, vision), links = watchLinks[id] || {};
    const videos = vision.candidates.flatMap(channel => channel.videos.filter(video => ticked.has(video.videoId) && !['queued', 'running'].includes(video.state)).map(video => ({videoId: video.videoId, competitorKey: channel.competitorKey})));
    for (const [key, text] of Object.entries(links)) for (const url of String(text || '').split(/\s+/).filter(Boolean)) videos.push({url, competitorKey: key});
    if (!videos.length) return toast('Tick videos under a channel, or paste their links, first.', true);
    if (!intelConnectors('gemini').length) return toast('Add and test a Gemini connection in Connections first (a free key from aistudio.google.com/apikey).', true);
    return intelDialog('watch', `Watch ${videos.length} video${videos.length === 1 ? '' : 's'} · ${family.name}`, 'GEMINI WATCHES FROM THE LINK · NOTHING IS DOWNLOADED', `<div class="form-grid">${connectorSelect('gemini', 'gemini', 'Gemini connection')}${nameField()}</div>
      <label class="checkbox-label"><input type="checkbox" name="again">Watch again a video that was already watched</label>
      <p class="note">One video at a time, each watched once by ${esc(vision.settings.geminiModel)}. When Google says it is busy, it is asked again, then a lower Gemini model your key has takes over; if every model is busy the queue waits and goes on by itself. Each counts against the Gemini allowance in Data caps, not this channel's AI token limit. A video Gemini refuses (private, age-restricted) is named with the reason.</p>`, 'Watch them', {familyId: id, videos});
  }
  if (command === 'intel-watch-file') return intelDialog('watch-file', `Add a video file · ${family.name}`, 'A VIDEO YOU SAVED ON THIS PC', `<div class="form-grid">
      <label class="full">Path on this PC<input name="path" required maxlength="400" placeholder="C:\\Users\\you\\Videos\\competitor.mp4"><span class="hint">In File Explorer, Shift + right-click the file and choose "Copy as path".</span></label>
      <label>Title<input name="title" required minlength="2" maxlength="200"></label>
      <label>Channel<select name="competitorKey"><option value="">Not one of the listed channels (every subject)</option>${family.competitors.map(item => `<option value="${esc(competitorKeyOf(item))}">${esc(competitorLabel(item))}</option>`).join('')}</select></label>
      <label class="full">Watched by<select name="engine"><option value="gemini">Gemini: picture and sound (uploaded to Google, deleted after the answer)</option><option value="frames">Claude or ChatGPT: frames and your transcript (only the frames leave this PC)</option></select></label>
      ${connectorSelect('gemini', 'gemini', 'Gemini connection', true)}${connectorSelect('claude', 'ai', 'Claude or ChatGPT', true)}
      <label class="full">Transcript <span class="hint">SRT, WebVTT, timed lines or plain text. Needed for frames, helpful for Gemini.</span><textarea name="transcript" rows="4" maxlength="400000"></textarea></label>
      <label class="full">Or attach the transcript<input type="file" name="transcriptFile" accept=".srt,.vtt,.txt"></label>
      <label class="full">Link <span class="hint">optional, for your record only</span><input name="url" maxlength="300"></label>
      ${nameField()}</div>`, 'Watch it', {familyId: family.id});
  if (command === 'intel-watch-open') return api(`/api/video-watches/${id}`, null, 'GET').then(item => { watchDocs[id] = item; openWatch = id; render(); }).catch(error => toast(error.message, true));
  if (command === 'intel-watch-close') { openWatch = ''; render(); return; }
  if (command === 'intel-watch-retry' || command === 'intel-roadmap-retry') {
    const roadmap = command === 'intel-roadmap-retry', list = Object.values(state.videoWatch.families).flatMap(item => roadmap ? item.roadmaps : item.watches), item = list.find(entry => entry.id === id);
    if (item?.status !== 'interrupted') return api(`/api/${roadmap ? 'competitor-roadmaps' : 'video-watches'}/${id}/retry`, {}).then(async () => { await refresh(); toast('Queued again.'); }).catch(error => toast(error.message, true));
    return intelDialog(roadmap ? 'roadmap-retry' : 'watch-retry', 'Try again', 'THE LAST ATTEMPT WAS INTERRUPTED', '<p class="hint">The program stopped while this was running, so what it used is unknown.</p><label class="checkbox-label"><input type="checkbox" name="confirmInterrupted" required>Try again on purpose</label>', 'Try again', {id});
  }
  if (command === 'intel-watch-remove') return intelDialog('watch-remove', 'Remove this watched video', 'ITS STUDY LEAVES THE LIST', '<p class="hint">Its study is no longer offered to a new roadmap. What it used stays counted.</p>' + nameField(), 'Remove', {id});
  if (command === 'intel-roadmap') {
    const [familyId, aiId] = id.split('|'), ai = state.connectors.find(item => item.id === aiId), owner = state.families.find(item => item.id === familyId);
    const vision = state.videoWatch.families[familyId], watched = vision.watches.filter(item => item.status === 'watched').length;
    return intelDialog('roadmap', `Roadmap · ${owner.name}`, `${sceneAiName(ai.provider).toUpperCase()} READS ${watched} WATCHED VIDEO${watched === 1 ? '' : 'S'}`, `<p class="hint">One answer, reserved from ${esc(owner.name)}'s monthly AI token limit first, never retried by itself. It changes nothing until you approve it.</p><div class="form-grid">${nameField()}</div>`, 'Make the roadmap', {familyId, connector: {id: ai.id, revision: ai.revision}});
  }
  if (command === 'intel-roadmap-review') return intelDialog('roadmap-review', 'Review the roadmap', 'HUMAN APPROVAL GATE', `<div class="form-grid"><label>Decision<select name="decision"><option value="approve">Approve: it leads this channel's jobs</option><option value="reject">Reject</option></select></label>${nameField('Reviewer name')}</div>
      <label class="checkbox-label"><input type="checkbox" name="read">I read the steps of every process.</label>
      <label class="checkbox-label"><input type="checkbox" name="ownWork">It learns techniques only and keeps at least 70% our own; nothing is copied.</label>
      <label class="checkbox-label"><input type="checkbox" name="leads">These steps should lead the AI in this channel's script, voice, storyboard, editing, sound and packaging jobs.</label>
      <label class="checkbox-label"><input type="checkbox" name="share" checked>Techniques the skills library does not have yet become skills every channel can use where they fit. This channel's own steps stay its own and never change another channel's.</label>
      <label class="full">Reason <span class="hint">needed to reject</span><input name="reason" maxlength="600"></label>`, 'Record decision', {id});
  if (command === 'intel-remove-ask') { removingCompetitor = id; render(); return; }
  if (command === 'intel-remove-cancel') { removingCompetitor = ''; render(); return; }
  if (command === 'intel-remove') {
    const owner = state.families.find(item => item.id === competitorFamily);
    return api(`/api/families/${owner.id}/competitors`, {revision: owner.revision, remove: id}).then(async () => { removingCompetitor = ''; await refresh(); toast('Competitor removed.'); }).catch(error => toast(error.message, true));
  }
  if (command === 'intel-picks-save') {
    const saved = state.intelligence.competitors.families[id].picks;
    return intelDialog('picks', 'Save your blend picks', 'WHAT TO LEARN FROM EACH CHANNEL', `<p class="hint">Saves revision ${saved.revision + 1} of the picks for ${esc(family.name)}. The next analysis learns each area only from the channels you picked for it. An approved blueprint made with the old picks stops steering your rooms until you approve a new one.</p><div class="form-grid">${nameField()}</div>`, 'Save blend', {familyId: id, expectedRevision: saved.revision});
  }
  if (command === 'intel-caps') {
    const quota = state.intelligence.competitors.quota.settings;
    return intelDialog('caps', 'Research data caps', 'SPEND LIMITS FOR OUTSIDE DATA', `<div class="form-grid"><label>Gemini videos watched per hour<input name="gemini" type="number" min="0" max="1000" step="1" required value="${quota.geminiHourlyRequestCap ?? 20}"><span class="hint">Each competitor video Gemini watches is one request.</span></label><label>NexLev requests per month<input name="nexlev" type="number" min="0" max="100000" step="1" required value="${quota.nexlevMonthlyRequestCap}"><span class="hint">Your NexLev plan has its own monthly allowance; keep this at or below it.</span></label><label>YouTube units per day<input name="youtube" type="number" min="0" max="10000" step="1" required value="${quota.youtubeDailyUnitCap}"><span class="hint">Google's default project quota is 10,000 units/day.</span></label></div>`, 'Save caps', {revision: quota.revision});
  }
  if (command === 'intel-settings') {
    const settings = familyData.settings, derived = settings.youtubeDerivedUse || {};
    return intelDialog('settings', `Scan settings · ${family.name}`, 'COMPETITOR INTELLIGENCE', `<div class="form-grid">
      <label>Recent videos per channel<input name="recentVideos" type="number" min="10" max="50" required value="${settings.recentVideos}"></label>
      <label>Transcripts per channel<input name="transcriptsPerChannel" type="number" min="0" max="5" required value="${settings.transcriptsPerChannel}"><span class="hint">Read through NexLev to learn structure and pacing. Never reused as wording.</span></label>
      <label>Analysis token limit<input name="analysisTokenLimit" type="number" min="8000" max="120000" step="1000" required value="${settings.analysisTokenLimit}"><span class="hint">Reserved from the family's monthly token limit for each analysis.</span></label>
      <label class="checkbox-label"><input type="checkbox" name="useOutliers" ${settings.useOutliers ? 'checked' : ''}>Find outlier videos (1 extra NexLev request per channel)</label>
      <label>Videos to watch per channel<input name="watchPerChannel" type="number" min="1" max="10" required value="${settings.watchPerChannel ?? 3}"><span class="hint">How many of each competitor's best videos the program ticks for watching (step 3). You can tick more or fewer each time.</span></label>
      <label>Gemini model<input name="geminiModel" required pattern="[a-z0-9][a-z0-9.\-]{2,60}" maxlength="61" value="${esc(settings.geminiModel || 'gemini-3.7-flash')}"><span class="hint">The model that watches the videos. A newer Gemini model name works without an update.</span></label>
      <fieldset class="editor-section full"><legend>YouTube derived-data approval</legend><p class="hint">By default YouTube API data about other channels is shown but never scored or sent to Claude. Only tick this if YouTube has approved your project for derived metrics.</p>
        <label class="checkbox-label"><input type="checkbox" name="derivedApproved" ${derived.approved ? 'checked' : ''}>YouTube approved this project for derived metrics</label>
        <div class="form-grid"><label>Approval date<input name="derivedOn" type="date" value="${esc(derived.approvedOn || '')}"></label><label>Approval reference<input name="derivedReference" maxlength="300" value="${esc(derived.reference || '')}"></label>${nameField('Confirmed by', 'derivedBy')}</div></fieldset>
    </div>`, 'Save settings', {familyId: family.id, revision: settings.revision});
  }
  if (command === 'intel-note') {
    const familyId = competitorFamily, f = state.families.find(item => item.id === familyId), notes = state.intelligence.competitors.families[familyId].notes.filter(item => item.competitorKey === id), latest = notes.at(-1) || {};
    const competitor = f.competitors.find(item => competitorKeyOf(item) === id);
    const area = (name, label, hint) => `<label class="full">${label}<textarea name="${name}" rows="2" maxlength="1500" placeholder="${esc(hint)}">${esc(latest[name] || '')}</textarea></label>`;
    return intelDialog('note', `Observations · ${competitorLabel(competitor)}`, 'YOUR OWN EVIDENCE', `<p class="hint">Watch a few of their videos and note what you see. Describe techniques in your own words; these notes go to Claude and become part of the copy guard.</p><div class="form-grid">
      ${area('editingStyle', 'Editing style', 'Cut rhythm, transitions, motion, on-screen text…')}${area('voice', 'Voice-over', 'Tone, pace, accent, energy…')}${area('visuals', 'Visuals', 'Stock, AI, maps, characters…')}${area('thumbnails', 'Thumbnails and titles', 'Colours, faces, text, promise…')}${area('script', 'Script and structure', 'Hook style, chapters, payoff, CTA…')}${area('strengths', 'Strengths', 'What they do well')}${area('weaknesses', 'Weaknesses and gaps', 'What viewers miss or complain about')}${nameField()}</div>`, 'Save observations', {familyId, competitorKey: id, expectedRevision: latest.revision || 0});
  }
  if (command === 'intel-scan') {
    const settings = familyData.settings, n = family.competitors.length;
    return intelDialog('scan', `Read ${n} competitor${n === 1 ? '' : 's'} · ${family.name}`, 'EXPLICIT DATA REQUEST', `<div class="form-grid">${connectorSelect('nexlev', 'nexlev', 'NexLev connector', true)}${connectorSelect('youtube', 'youtube', 'YouTube public research', true)}${connectorSelect('claude', 'ai', 'Then Claude analyses it (blueprint)', true)}</div>
      <p class="hint">With Claude chosen, one click reads the channels and then asks Claude for the blueprint, learning what you ticked under each channel. Up to ${intelNumber(settings.analysisTokenLimit)} tokens are reserved from the family's monthly limit when the scan finishes. You still review and approve the blueprint.</p>
      <p class="note">Planned at most ${n * (1 + (settings.useOutliers ? 1 : 0) + (settings.transcriptsPerChannel ? 1 : 0))} NexLev requests and ${n * 3} YouTube units, reserved against your caps before anything is sent. No automatic retries.</p><div class="form-grid">${nameField()}</div>`, 'Read competitors', {familyId: family.id, familyRevision: family.revision});
  }
  if (command === 'intel-analyze') {
    const scan = familyData.scans.find(item => ['completed', 'partial'].includes(item.status));
    if (!scan) return toast('Run a scan that completes before asking Claude for a blueprint.', true);
    return intelDialog('analyze', `Blueprint · ${family.name}`, 'CLAUDE · TECHNIQUES, NOT COPIES', `<p class="hint">Uses the scan from ${esc(date(scan.createdAt))} and your saved observations. Reserves up to ${intelNumber(familyData.settings.analysisTokenLimit)} tokens from the family's monthly limit.</p><div class="form-grid">${connectorSelect('claude', 'ai', 'Claude connection', false)}${nameField()}</div>`, 'Ask Claude', {familyId: family.id, familyRevision: family.revision, scanId: scan.id});
  }
  if (command === 'intel-review' || command === 'intel-revoke') {
    const revoke = command === 'intel-revoke';
    return intelDialog('review', revoke ? 'Revoke blueprint approval' : 'Review competitor blueprint', 'HUMAN APPROVAL GATE', `${revoke ? '' : `<div class="form-grid"><label>Decision<select name="decision"><option value="approve">Approve</option><option value="reject">Reject</option></select></label></div>
      <label class="checkbox-label"><input type="checkbox" name="techniquesNotCopied">It learns techniques and copies no wording, footage, thumbnails or channel identity.</label>
      <label class="checkbox-label"><input type="checkbox" name="balanceAccepted">The 30% reference / 70% original balance is acceptable for this family.</label>
      <label class="checkbox-label"><input type="checkbox" name="recommendationsReviewed">I reviewed every recommendation and its evidence references.</label>`}
      <div class="form-grid">${nameField('Reviewer name', 'person')}<label>${revoke ? 'Reason' : 'Notes'}<input name="notes" maxlength="2000" ${revoke ? 'required minlength="8"' : ''}></label></div>`, revoke ? 'Revoke approval' : 'Record decision', {id, revoke});
  }
  if (command === 'intel-study') return intelDialog('study', `Study a reference · ${family.name}`, 'LEARN A LOOK · TECHNIQUES, NOT COPIES', `<div class="form-grid">
      <label class="full">Path on this PC<input name="path" required maxlength="400" placeholder="C:\\Users\\you\\Videos\\reference.mp4"><span class="hint">A video file (mp4, mov, mkv, webm), one screenshot, or a folder of up to 12 screenshots. In File Explorer: hold Shift, right-click the file or folder, choose "Copy as path", then paste here. Nothing is uploaded or downloaded.</span></label>
      <label>Reference title<input name="title" required minlength="2" maxlength="160"></label><label>Channel <span class="hint">optional</span><input name="channel" maxlength="80"></label>
      <label class="full">Link <span class="hint">optional, kept for your record only</span><input name="link" maxlength="300" placeholder="https://www.youtube.com/watch?v=…"></label>
      <label class="full">What you like about it <span class="hint">optional</span><textarea name="notes" rows="2" maxlength="1500"></textarea></label>
      ${connectorSelect('claude', 'ai', 'Claude connection')}${nameField()}</div>
      <p class="note">Reserves about 13,000-16,000 tokens from this family's monthly limit before anything is sent. Claude is asked once; no automatic retries.</p>`, 'Study it', {familyId: family.id});
  if (command === 'intel-study-retry') { const item = state.styleStudies.studies.find(entry => entry.id === id); return intelDialog('study-retry', 'Retry the study', 'CLAUDE · ONE MORE ATTEMPT', `<p class="hint">Attempt ${item.attempts + 1} of 3.</p>${item.status === 'interrupted' ? '<label class="checkbox-label"><input type="checkbox" name="confirmInterrupted">The last attempt was interrupted and may have used tokens. Retry anyway.</label>' : ''}`, 'Retry', {id}); }
  if (command === 'intel-study-review') return intelDialog('study-review', 'Review the style study', 'HUMAN APPROVAL GATE', `<div class="form-grid"><label>Decision<select name="decision"><option value="approved">Approve</option><option value="rejected">Reject</option></select></label></div>
      <label class="checkbox-label"><input type="checkbox" name="techniquesOnly">It learns techniques only: no channel identity, characters, mascots, drawings or wording.</label>
      <label class="checkbox-label"><input type="checkbox" name="balance">The 30% reference / 70% our own balance is acceptable.</label>
      <label class="checkbox-label"><input type="checkbox" name="reviewed">I read the whole study, including the planning brief.</label>
      <div class="form-grid">${nameField('Reviewer name', 'person')}<label>Reason <span class="hint">needed to reject</span><input name="reason" maxlength="500"></label></div>`, 'Record decision', {id});
  if (command === 'intel-study-draft') return intelDialog('study-draft', 'Create a style draft from the study', 'EDITING ENGINES', '<p class="hint">Starts from the launch style the study maps onto and applies its palette, shot lengths, transitions, look and planning brief (changes that do not pass the Style Library checks are skipped and listed). It is saved as a new draft that you still review, approve and assign in the Style Library.</p><div class="form-grid">' + nameField() + '</div>', 'Create draft', {id});
  if (command === 'intel-style-draft') return intelDialog('style-draft', 'Create a style draft', 'EDITING ENGINES', '<p class="hint">Copies the recommended style\'s latest approved revision, applies the proposed adjustments that pass validation, and saves it as a new draft. You still approve and assign it in Production panel → Style Library.</p><div class="form-grid">' + nameField() + '</div>', 'Create draft', {id});
  if (command === 'intel-voice') {
    const direction = familyData?.voiceDirection;
    if (!direction) return toast('Approve a blueprint first.', true);
    productionFamily = family.id; productionRoom = 'voice'; location.hash = 'production';
    setTimeout(() => {
      voiceProfileDialog(family);
      const form = document.getElementById('voice-profile-form');
      if (!document.getElementById('voice-profile-dialog').open) return;
      form.elements.emotion.value = direction.emotion; form.elements.pace.value = direction.pace; form.elements.energy.value = direction.energy;
      form.elements.instructions.value = direction.instructions;
      toast('Narrator form prefilled from the approved blueprint. Review the rights fields and save to create a new profile revision.');
    }, 60);
    return;
  }
  if (command === 'intel-scan-retry' || command === 'intel-analysis-retry' || command === 'niche-discovery-retry' || command === 'niche-evaluation-retry' || command === 'trend-scan-retry' || command === 'trend-topics-retry') {
    const urls = {'intel-scan-retry': `/api/competitor-scans/${id}/retry`, 'intel-analysis-retry': `/api/competitor-analyses/${id}/retry`, 'niche-discovery-retry': `/api/niche-discoveries/${id}/retry`, 'niche-evaluation-retry': `/api/niche-evaluations/${id}/retry`, 'trend-scan-retry': `/api/trend-scans/${id}/retry`, 'trend-topics-retry': `/api/trend-topics/${id}/retry`};
    const find = [...Object.values(state.intelligence.competitors.families).flatMap(item => [...item.scans, ...item.analyses]), ...state.intelligence.niches.discoveries, ...state.intelligence.niches.evaluations, ...state.intelligence.trends.scans, ...state.intelligence.trends.topics].find(item => item.id === id);
    const unknown = find?.status === 'interrupted' || find?.usage?.status === 'unknown' || Object.values(find?.usage || {}).some(item => item?.status === 'unknown');
    if (unknown && !confirm('The last attempt was interrupted, so provider usage may already have been charged. Deliberately retry?')) return;
    button.disabled = true;
    return api(urls[command], {confirmInterrupted: unknown}).then(refresh).then(() => toast('Deliberately requeued.')).catch(error => toast(error.message, true)).finally(() => { button.disabled = false; });
  }
  // Trending topics
  if (command === 'trend-niche-suggest') {
    const form = document.getElementById('intel-form'), status = document.getElementById('niche-suggest-status'), own = form.elements.nicheSource.value === 'family';
    const familyId = form.elements.nicheFamily.value || state.families.find(item => !item.archived)?.id;
    if (!familyId) return toast('Create a channel first: the request counts against a channel\'s monthly AI limit.', true);
    if (!own && form.elements.nicheText.value.trim().length < 2) return toast('Type the niche first.', true);
    button.disabled = true; status.textContent = 'Asking the AI…';
    return api('/api/trend-niche-suggest', {requestedBy: form.elements.person?.value.trim() || 'Owner', familyId, ...(own ? {} : {text: form.elements.nicheText.value.trim()})}).then(result => {
      form.elements.topicWords.value = result.topicWords.join(', '); form.elements.angleWords.value = result.angleWords.join(', '); form.elements.lookWords.value = result.lookWords.join(', ');
      form.elements.keywords.value = result.keywords.join('\n');
      status.textContent = `Filled in. ${result.why} Change anything before you run the scan.`;
    }).catch(error => { status.textContent = error.message; }).finally(() => { button.disabled = false; });
  }
  if (command === 'trend-open') { trendSelected = id; trendFilter = {keyword: '', maxSubs: '', format: 'all', leftOut: false}; render(); return; }
  if (command === 'trend-small') { trendFilter.maxSubs = Number(trendFilter.maxSubs) === 3000 ? '' : '3000'; render(); return; }
  if (command === 'trend-leftout') { trendFilter.leftOut = !trendFilter.leftOut; render(); return; }
  if (command === 'trend-new' || command === 'trend-again' || command === 'trend-watch') {
    const watched = command === 'trend-watch' ? (state.intelligence.competitors.families[id]?.watch?.keywords?.keywords || []).map(item => item.keyword).slice(0, 10) : null;
    const scope = watched ? {keywords: watched, days: 7, perKeyword: 10, duration: 'any', niche: {source: 'family', familyId: id}} : state.intelligence.trends.scans.find(item => item.id === id)?.scope || {keywords: [], days: 90, perKeyword: 10, duration: 'any'}, quota = state.intelligence.trends.quota.youtube;
    const families = state.families.filter(item => !item.archived), niche = scope.niche || {source: families.length ? 'family' : 'custom'}, own = niche.source === 'family' && families.length;
    return intelDialog('trend-scan', command === 'trend-again' ? 'Scan these keywords again' : 'New trend scan', 'EXPLICIT YOUTUBE REQUEST', `<div class="form-grid">
      <fieldset class="full script-choice"><legend>Which niche should the topics stay inside?</legend><div class="script-options">
        <label class="script-source"><span class="radio-line"><input type="radio" name="nicheSource" value="family" ${own ? 'checked' : ''} ${families.length ? '' : 'disabled'}><strong>The niche we are working on</strong></span><select name="nicheFamily" ${families.length ? '' : 'disabled'}>${families.map(item => `<option value="${esc(item.id)}" ${niche.familyId === item.id ? 'selected' : ''}>${esc(item.name)}${item.niche ? ` · ${esc(item.niche.slice(0, 60))}` : ' · no niche written yet'}</option>`).join('') || '<option value="">No channels yet</option>'}</select></label>
        <label class="script-source"><span class="radio-line"><input type="radio" name="nicheSource" value="custom" ${own ? '' : 'checked'}><strong>Another niche</strong></span><input name="nicheText" maxlength="160" placeholder="for example ancient Roman history" value="${esc(niche.source === 'custom' ? niche.name || '' : '')}"></label></div>
        <div class="niche-words"><p class="hint">A video counts as your niche only when it names a <b>topic</b> word and, when you give them, an <b>angle</b> word too: "stone age finance" keeps a video about money in the stone age, not a finance award or a rock band. Phrases count whole ("stone age", never "stone" alone).</p>
        <label>Topic: what the videos are about <span class="hint">comma separated</span><input name="topicWords" maxlength="600" required placeholder="finance, money, economy, trade" value="${esc((scope.niche?.topicWords || (scope.niche && !scope.niche.topicWords ? scope.niche.words : []) || []).join(', '))}"></label>
        <label>Angle: what makes your niche different <span class="hint">optional</span><input name="angleWords" maxlength="600" placeholder="stone age, caveman, prehistoric" value="${esc((scope.niche?.angleWords || []).join(', '))}"></label>
        <label>Look: your style in video titles <span class="hint">optional; these videos are marked "same look"</span><input name="lookWords" maxlength="400" placeholder="stickman, animation, animated" value="${esc((scope.niche?.lookWords || []).join(', '))}"></label>
        <div class="card-actions">${action('Suggest words and keywords with AI', 'trend-niche-suggest', '', 'secondary')}<span class="hint" id="niche-suggest-status">Reads your channel's niche and style; one small AI request.</span></div></div></fieldset>
      <label class="full">Keywords <span class="hint">1-30, one per line. Each keyword is one YouTube search (100 units). Use search phrases that join your subject and angle, like "stone age money" or "history of money", not single broad words like "finance" (that finds every finance video on YouTube).</span><textarea name="keywords" rows="6" required>${esc(scope.keywords.join('\n'))}</textarea></label>
      <label class="full">Your channel's subscribers <span class="hint">Shows only channels this size or smaller, so you see what works for a channel like yours. Empty: any size. A new channel can put the size it wants to compare with, for example 1000.</span><input name="maxSubscribers" type="number" min="1" step="1" placeholder="Any size" value="${esc(scope.maxSubscribers ?? '')}"></label>
      <label>Look back<select name="days">${[[7, 'Last week'], [14, 'Last 2 weeks'], [30, 'Last month'], [90, 'Last 3 months'], [180, 'Last 6 months'], [365, 'Last year']].map(([days, label]) => `<option value="${days}" ${scope.days === days ? 'selected' : ''}>${label}</option>`).join('')}</select><span class="hint">A small niche has few new videos in a week or two: 90 or 180 days shows what really works in it.</span></label>
      <label>Videos per keyword<input name="perKeyword" type="number" min="5" max="25" required value="${scope.perKeyword}"><span class="hint">With a niche, each keyword looks through 50 anyway (same 100 units).</span></label>
      <label>Only videos with at least<select name="minViews">${[[0, 'Any number of views'], [1000, '1,000 views'], [10000, '10,000 views'], [50000, '50,000 views'], [100000, '100,000 views'], [1000000, '1 million views']].map(([value, label]) => `<option value="${value}" ${(scope.minViews ?? 10000) === value ? 'selected' : ''}>${label}</option>`).join('')}</select><span class="hint">Fewer views is not a trend.</span></label>
      <fieldset class="full editor-section"><legend>Proven demand</legend><label class="checkbox-label"><input type="checkbox" name="demand" ${intelConnectors('nexlev').length ? (scope.nexlev || !scope.keywords.length ? 'checked' : '') : 'disabled'}> Measure demand with NexLev: for up to 10 channels in your niche, the videos that got at least twice that channel's usual views (about 10 NexLev requests).</label>${intelConnectors('nexlev').length ? connectorSelect('nexlev', 'nexlev', 'NexLev connector') : '<p class="hint">Add and test a NexLev connector in Connections to measure proven demand.</p>'}</fieldset>
      <label>Video length<select name="duration">${[['any', 'Any length'], ['long', 'Long (over 20 minutes)'], ['medium', 'Medium (4-20 minutes)'], ['short', 'Short (under 4 minutes)']].map(([value, label]) => `<option value="${value}" ${scope.duration === value ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
      ${connectorSelect('youtube', 'youtube', 'YouTube connector')}${nameField()}</div>
      <p class="note">Used today: ${intelNumber(quota.used)} of ${intelNumber(quota.cap)} YouTube units. A scan of 30 keywords needs about 3,000 units; raise the daily cap in Research data caps if needed (Google's default allowance is 10,000 a day). Each keyword is searched by relevance and looks through 50 videos (still 100 units) when a niche or your channel size is set; the list is then sorted by views. Videos outside the niche or from bigger channels are left out of the list and never sent to Claude; you can still look at them. No automatic retries.</p>`, 'Run scan');
  }
  if (command === 'trend-settings') {
    const settings = state.intelligence.trends.settings, derived = settings.youtubeDerivedUse || {};
    return intelDialog('trend-settings', 'Trending topics settings', 'GLOBAL', `<div class="form-grid"><label>Tokens per topic answer<input name="topicTokenLimit" type="number" min="8000" max="60000" step="1000" required value="${settings.topicTokenLimit}"><span class="hint">Reserved from the chosen family's monthly token limit.</span></label></div>
      <fieldset class="editor-section full"><legend>YouTube derived-data approval</legend><p class="hint">YouTube data about other channels is shown but never scored or sent to Claude until YouTube has approved your Google project for derived use. Only tick this when you have that approval.</p>
        <label class="checkbox-label"><input type="checkbox" name="derivedApproved" ${derived.approved ? 'checked' : ''}>YouTube approved this project for derived use of its data</label>
        <div class="form-grid"><label>Approval date<input name="derivedOn" type="date" value="${esc(derived.approvedOn || '')}"></label><label>Approval reference<input name="derivedReference" maxlength="300" value="${esc(derived.reference || '')}"></label>${nameField('Confirmed by', 'derivedBy')}</div></fieldset>`, 'Save settings', {revision: settings.revision});
  }
  if (command === 'intel-watch') {
    const watch = state.intelligence.competitors.families[id]?.watch || {everyDays: 7, revision: 0};
    return intelDialog('intel-watch', 'Competitor watch', 'SCHEDULED SCANS · WITHIN YOUR CAPS', `<div class="form-grid"><label class="checkbox-label full"><input type="checkbox" name="enabled" ${watch.enabled ? 'checked' : ''}>Scan this family's competitors again by itself</label>
      <label>Every<select name="everyDays">${[[1, 'day'], [3, '3 days'], [7, 'week'], [14, '2 weeks'], [30, 'month']].map(([days, label]) => `<option value="${days}" ${watch.everyDays === days ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
      ${connectorSelect('youtube', 'youtube', 'YouTube public research', true)}${connectorSelect('nexlev', 'nexlev', 'NexLev research API', true)}${connectorSelect('claude', 'ai', 'Claude explains each scan (optional)', true)}${nameField()}</div>
      <p class="note">Each scan costs about 3 YouTube units and 1-3 NexLev requests per channel; Claude's explanation reserves the family's analysis token limit. Nothing is retried by itself.</p>`, 'Save watch', {familyId: id, revision: watch.revision});
  }
  if (command === 'trend-reddit') {
    const quota = state.intelligence.trends.quota.reddit || {used: 0, cap: 300};
    return intelDialog('trend-reddit-scan', 'New Reddit scan', 'EXPLICIT REDDIT REQUEST', `<div class="form-grid">
      <label class="full">Keywords <span class="hint">1-30, one per line. One Reddit request each.</span><textarea name="keywords" rows="5" required></textarea></label>
      <label class="full">Subreddits <span class="hint">Optional, up to 10, one per line (for example AskHistorians). Empty searches all of Reddit.</span><textarea name="subreddits" rows="3"></textarea></label>
      <label>Look back<select name="days">${[[1, 'Last day'], [7, 'Last week'], [30, 'Last month'], [365, 'Last year']].map(([days, label]) => `<option value="${days}" ${days === 30 ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
      <label>Posts per keyword<input name="perKeyword" type="number" min="5" max="25" required value="15"></label>
      ${connectorSelect('reddit', 'reddit', 'Reddit connection')}${nameField()}</div>
      <p class="note">Used this hour: ${intelNumber(quota.used)} of ${intelNumber(quota.cap)} Reddit requests. Adult posts are left out. Posts are kept 30 days and are signals for topics only.</p>`, 'Run scan');
  }
  if (command === 'trend-topics') {
    const topicScan = state.intelligence.trends.scans.find(item => item.id === id);
    // 0.84: NexLev's proven demand (3 or more) opens topic ideas without YouTube's approval.
    const demanded = ((trendCache[id] || topicScan)?.result?.demand?.videos?.length || 0) >= 3;
    if (topicScan?.scope.source !== 'reddit' && !state.intelligence.trends.derivedApproved && !demanded) return toast('Locked: record YouTube\'s approval for derived use in Settings first, or scan with "Measure demand with NexLev". Until then the list is for reading only.', true);
    const families = state.families.filter(item => !item.archived);
    if (!families.length) return toast('Create a channel family first.', true);
    return intelDialog('trend-topics', 'Topic ideas from this scan', 'CLAUDE · ORIGINAL TOPICS', `<div class="form-grid"><label>For family<select name="familyId">${families.map(item => `<option value="${esc(item.id)}">${esc(item.name)}</option>`).join('')}</select></label><label>Topic ideas<input name="count" type="number" min="5" max="20" required value="12"></label>${connectorSelect('claude', 'ai', 'Claude connection')}${nameField()}</div>
      <p class="note">Claude reads the 60 most-viewed videos of this scan that stayed inside its niche and channel size, keeps every idea inside that niche, and writes them in the family's language: a title under 60 characters, the opening hook, the promise, why viewers would click it and what we add. Reserves up to ${intelNumber(state.intelligence.trends.settings.topicTokenLimit)} tokens from the family's monthly limit. Copied wording is blocked.</p>`, 'Ask Claude', {scanId: id});
  }
  if (command === 'trend-draft') {
    const [jobId, index] = id.split(':'), job = state.intelligence.trends.topics.find(item => item.id === jobId), topic = job.result.topics[Number(index)];
    contentDialog();
    const form = document.getElementById('content-form');
    form.elements.familyId.value = job.familyId;
    form.elements.title.value = topic.title; form.elements.hook.value = topic.hook;
    form.elements.angle.value = `${topic.promise}\nWhat we add: ${topic.angle}\nWhy viewers click: ${topic.whyClick}`;
    toast('Draft form prefilled from the topic idea. Check it, then save.');
    return;
  }
  // Niche Factory
  if (command === 'niche-suggest') {
    const families = state.families.filter(item => !item.archived);
    return intelDialog('niche-suggest', 'Suggest niches', 'CLAUDE · NICHES FROM YOUR SCANS', `<div class="form-grid">
      <label class="full">What to look for<select name="mode">${families.length ? '<option value="sub">Sub-niches of one of my channels: narrower angles its competitors leave open, with more chance to spread</option>' : ''}<option value="new">New niches on the rise: what your trend scans, discoveries and screenshots show growing now</option></select></label>
      <label>Channel (for sub-niches)<select name="familyId">${families.map(item => `<option value="${esc(item.id)}">${esc(item.name)} · ${esc(item.niche || '')}</option>`).join('')}</select></label>
      <label>Suggestions<input name="count" type="number" min="3" max="8" required value="5"></label>
      <label class="full">Your note <span class="hint">optional: what you are looking for</span><textarea name="note" rows="2" maxlength="1000"></textarea></label>
      ${connectorSelect('claude', 'ai', 'Claude connection')}${nameField()}</div>
      <p class="note">One answer from Claude on this click, never repeated by itself. Reserves up to ${intelNumber(state.intelligence.niches.settings.suggestTokenLimit)} tokens from the Niche Factory monthly limit. Nothing new is fetched from YouTube, NexLev or Reddit; nothing becomes an idea until you check and save it.</p>`, 'Suggest');
  }
  if (command === 'niche-suggest-retry') {
    const job = state.intelligence.niches.suggestions.find(item => item.id === id), unknown = job?.status === 'interrupted' || job?.usage?.status === 'unknown';
    if (unknown && !confirm('The last attempt was interrupted, so tokens may already have been used. Deliberately retry?')) return;
    button.disabled = true;
    return api(`/api/niche-suggestions/${id}/retry`, {confirmInterrupted: unknown}).then(refresh).then(() => toast('Deliberately requeued.')).catch(error => toast(error.message, true)).finally(() => { button.disabled = false; });
  }
  if (command === 'niche-new' || command === 'niche-edit' || command === 'niche-from-read' || command === 'niche-from-suggestion') {
    const read = command === 'niche-from-read' ? state.intelligence.niches.reads.find(item => item.id === id) : null;
    const [jobId, index] = command === 'niche-from-suggestion' ? id.split(':') : [], job = jobId && state.intelligence.niches.suggestions.find(item => item.id === jobId), picked = job?.result?.suggestions[Number(index)];
    const parent = job?.mode === 'sub' && state.families.find(item => item.id === job.familyId);
    const fromSuggestion = picked && {title: picked.title, description: picked.description, audience: picked.audience, countries: parent?.countries || [], formats: picked.formats, keywords: picked.keywords, seedChannels: (parent?.competitors || []).slice(0, 5), seedVideos: [], notes: `Suggested by Claude on ${date(job.createdAt)}${parent ? ` as a sub-niche of ${parent.name} (${parent.niche})` : ''}: ${picked.whyNow} How we win: ${picked.angle}`.slice(0, 2000)};
    const fromRead = read && {title: read.result.niche.title, description: read.result.niche.description, audience: read.result.niche.audience, countries: [], formats: read.result.niche.formats, keywords: read.result.niche.keywords, seedChannels: read.result.channels.filter(item => item.handle).slice(0, 5).map(item => ({url: `https://www.youtube.com/${item.handle}`})), seedVideos: [], notes: `From a screenshot read on ${date(read.createdAt)}: ${read.result.seen.summary}`.slice(0, 2000)};
    const idea = fromRead || fromSuggestion || state.intelligence.niches.ideas.find(item => item.id === id) || {title: '', description: '', audience: '', countries: [], formats: ['long-form'], keywords: [], seedChannels: [], seedVideos: [], notes: ''};
    return intelDialog('idea', idea.id ? 'Edit niche idea' : 'New niche idea', 'YOUR NICHE IDEA', `<div class="form-grid">
      <label class="full">Niche title<input name="title" required minlength="3" maxlength="120" value="${esc(idea.title)}" placeholder="e.g. Stone Age money"></label>
      <label class="full">Description<textarea name="description" required minlength="10" maxlength="2000" rows="3" placeholder="What the channel explains and why it is different">${esc(idea.description)}</textarea></label>
      <label class="full">Audience<input name="audience" maxlength="1000" value="${esc(idea.audience)}"></label>
      <label>Target countries <span class="hint">Comma-separated</span><input name="countries" value="${esc(idea.countries.join(', '))}"></label>
      <div><span class="field-label">Formats</span><div class="check-grid"><label class="check-chip"><input type="checkbox" name="formats" value="long-form" ${idea.formats.includes('long-form') ? 'checked' : ''}> Long-form</label><label class="check-chip"><input type="checkbox" name="formats" value="shorts" ${idea.formats.includes('shorts') ? 'checked' : ''}> Shorts</label></div></div>
      <label class="full">Search keywords <span class="hint">Up to 5, comma-separated. The first 3 are searched in NexLev.</span><input name="keywords" value="${esc(idea.keywords.join(', '))}"></label>
      <label class="full">Channel and video links <span class="hint">One per line: up to 5 channels (@handle, UC… ID or channel link) and up to 10 video links (youtube.com/watch, youtu.be or /shorts/). Discovery finds the channel behind each video (needs the YouTube connector).</span><textarea name="seedChannels" rows="3">${esc([...idea.seedChannels.map(item => item.url), ...(idea.seedVideos || []).map(item => item.url)].join('\n'))}</textarea></label>
      <label class="full">Notes<textarea name="notes" maxlength="2000" rows="2">${esc(idea.notes)}</textarea></label>${nameField()}</div>`, 'Save idea', {id: idea.id || null, revision: idea.revision || null});
  }
  if (command === 'niche-read') return intelDialog('niche-read', 'Read a screenshot', 'CLAUDE · WHAT THE PICTURE SHOWS', `<div class="form-grid">
      <label class="full">Screenshot<input name="image" type="file" accept="image/png,image/jpeg,image/webp" required><span class="hint">PNG, JPEG or WebP under 4 MB: a channel page, a video, search results, a post or an analytics page. It is kept in this program's data folder.</span></label>
      <label class="full">Your note <span class="hint">optional: what caught your eye</span><textarea name="note" rows="2" maxlength="1000"></textarea></label>
      ${connectorSelect('claude', 'ai', 'Claude connection')}${nameField()}</div>
      <p class="note">Claude reads the channels, numbers and patterns it can see and drafts a niche idea; nothing is saved as an idea until you check and save it. Reserves up to ${intelNumber(state.intelligence.niches.settings.readTokenLimit)} tokens from the Niche Factory monthly limit.</p>`, 'Read it');
  if (command === 'niche-read-retry') {
    const read = state.intelligence.niches.reads.find(item => item.id === id), unknown = read?.status === 'interrupted' || read?.usage?.status === 'unknown';
    if (unknown && !confirm('The last attempt was interrupted, so tokens may already have been used. Deliberately retry?')) return;
    button.disabled = true;
    return api(`/api/niche-reads/${id}/retry`, {confirmInterrupted: unknown}).then(refresh).then(() => toast('Deliberately requeued.')).catch(error => toast(error.message, true)).finally(() => { button.disabled = false; });
  }
  if (command === 'niche-open') { selectedIdea = id; render(); document.querySelector('.intel-grid')?.scrollIntoView({block: 'start'}); return; }
  if (command === 'niche-tubemind-run') {
    const [connectorId, name] = id.split('|'), connection = (state.intelligence.niches.tubemind?.connections || []).find(item => item.id === connectorId), tool = connection?.tools.find(item => item.name === name);
    if (!tool) return toast('Test the TubeMind connection again in Connections to refresh its tools.', true);
    const field = item => {
      const label = `${esc(item.name)}${item.required ? '' : ' <span class="hint">(optional)</span>'}${item.description ? ` <span class="hint">${esc(item.description)}</span>` : ''}`;
      if (item.enum) return `<label>${label}<select name="tm_${esc(item.name)}">${item.required ? '' : '<option value="">-</option>'}${item.enum.map(value => `<option ${String(item.default) === value ? 'selected' : ''}>${esc(value)}</option>`).join('')}</select></label>`;
      if (item.type === 'boolean') return `<label class="checkbox-label"><input type="checkbox" name="tm_${esc(item.name)}" ${item.default === true ? 'checked' : ''}><span>${label}</span></label>`;
      return `<label>${label}<input name="tm_${esc(item.name)}" ${item.type === 'number' || item.type === 'integer' ? `type="number" ${item.type === 'integer' ? 'step="1"' : 'step="any"'}` : ''} ${item.required ? 'required' : ''} value="${item.default !== undefined ? esc(String(item.default)) : ''}"></label>`;
    };
    return intelDialog('tubemind', tool.title || tool.name, 'TUBEMIND · ONE CLICK, ONE REQUEST', `<p>${esc(tool.description || 'A TubeMind research tool.')}</p><div class="form-grid">${tool.fields.map(field).join('')}${nameField()}</div>
      <p class="note">One request to your TubeMind account (it counts toward your TubeMind plan's daily limits). Nothing is retried by itself; the result is kept 30 days.</p>`, 'Run', {connectorId, tool: tool.name, fields: tool.fields.map(item => ({name: item.name, type: item.type}))});
  }
  if (command === 'niche-tubemind-use' || command === 'niche-tubemind-remove') {
    const read = (state.intelligence.niches.tubemind?.reads || []).find(item => item.id === id);
    button.disabled = true;
    return api(`/api/tubemind/reads/${id}`, command === 'niche-tubemind-remove' ? {remove: true} : {use: !read?.use}).then(refresh).catch(error => toast(error.message, true)).finally(() => { button.disabled = false; });
  }
  if (command === 'niche-archive') {
    const idea = state.intelligence.niches.ideas.find(item => item.id === id);
    button.disabled = true;
    return api(`/api/niche-ideas/${id}/archive`, {revision: idea.revision, archived: idea.status !== 'archived'}).then(refresh).catch(error => toast(error.message, true)).finally(() => { button.disabled = false; });
  }
  if (command === 'niche-settings') {
    const settings = state.intelligence.niches.settings;
    return intelDialog('niche-settings', 'Niche Factory settings', 'GLOBAL LIMITS', `<div class="form-grid">
      <label>Monthly token limit<input name="monthlyTokenLimit" type="number" min="0" max="5000000" required value="${settings.monthlyTokenLimit}"></label>
      <label>Tokens per evaluation<input name="evaluationTokenLimit" type="number" min="8000" max="80000" step="1000" required value="${settings.evaluationTokenLimit}"></label>
      <label>Similar-channel depth<select name="similarLevel"><option value="1" ${settings.similarLevel === 1 ? 'selected' : ''}>1 (direct)</option><option value="2" ${settings.similarLevel === 2 ? 'selected' : ''}>2 (wider)</option></select></label>
      <label>Results per keyword<input name="keywordResults" type="number" min="10" max="50" required value="${settings.keywordResults}"></label>
      <label>Channels to estimate<input name="analyticsTopChannels" type="number" min="0" max="5" required value="${settings.analyticsTopChannels}"><span class="hint">1 NexLev request each.</span></label>
      <label>Channels checked for recent growth<input name="momentumChannels" type="number" min="0" max="30" required value="${settings.momentumChannels}"><span class="hint">1 NexLev request each; the 10 that grew most become the rising competitors.</span></label>
      <label>Tokens per screenshot read<input name="readTokenLimit" type="number" min="6000" max="30000" step="1000" required value="${settings.readTokenLimit}"></label>
      <label>Tokens per niche suggestion<input name="suggestTokenLimit" type="number" min="8000" max="40000" step="1000" required value="${settings.suggestTokenLimit}"></label></div>`, 'Save settings', {revision: settings.revision});
  }
  if (command === 'niche-discover') {
    const idea = state.intelligence.niches.ideas.find(item => item.id === id), settings = state.intelligence.niches.settings;
    const videos = (idea.seedVideos || []).length, planned = Math.min(5, idea.seedChannels.length + videos) * 2 + Math.min(3, idea.keywords.length) + settings.analyticsTopChannels + settings.momentumChannels + idea.seedChannels.filter(item => item.kind === 'username').length;
    return intelDialog('discover', `Discover · ${idea.title}`, 'EXPLICIT NEXLEV REQUEST', `<div class="form-grid">${connectorSelect('nexlev', 'nexlev', 'NexLev connector', false)}${connectorSelect('youtube', 'youtube', 'YouTube (for @handles and video links)', true)}</div><p class="note">Planned at most ${planned} NexLev request${planned === 1 ? '' : 's'}: niche overview and similar channels per seed, one search per keyword, analytics estimates for the top channels, and the latest videos of ${settings.momentumChannels} channels to see who grew in the last ${state.intelligence.niches.momentumDays} days${videos ? `, plus 1 YouTube unit to find the channels behind your ${videos} video link${videos === 1 ? '' : 's'}` : ''}.</p><div class="form-grid">${nameField()}</div>`, 'Run discovery', {ideaId: idea.id, ideaRevision: idea.revision});
  }
  if (command === 'niche-evaluate') {
    const idea = state.intelligence.niches.ideas.find(item => item.id === id), discovery = state.intelligence.niches.discoveries.find(item => item.ideaId === id && ['completed', 'partial'].includes(item.status) && item.ideaRevision === idea.revision);
    return intelDialog('evaluate', `Evaluate · ${idea.title}`, 'CLAUDE · RUBRIC', `<p class="hint">${discovery ? `Uses the discovery from ${esc(date(discovery.createdAt))}.` : 'No current discovery: Claude will judge your idea text alone, so confidence will be low.'} Reserves up to ${intelNumber(state.intelligence.niches.settings.evaluationTokenLimit)} tokens.</p><div class="form-grid">${connectorSelect('claude', 'ai', 'Claude connection', false)}${nameField()}</div>`, 'Ask Claude', {ideaId: idea.id, ideaRevision: idea.revision, discoveryId: discovery?.id || null});
  }
  if (command === 'niche-review') {
    return intelDialog('niche-review', 'Review niche', 'HUMAN DECISION', `<div class="form-grid"><label>Decision<select name="decision"><option value="shortlist">Shortlist</option><option value="approve">Approve for a family</option><option value="reject">Reject</option></select></label>${nameField('Reviewer name')}<label class="full">Notes <span class="hint">Required when rejecting.</span><input name="notes" maxlength="2000"></label></div>
      <label class="checkbox-label"><input type="checkbox" name="evidenceReviewed">I reviewed the evidence behind every rating (needed to approve).</label>
      <label class="checkbox-label"><input type="checkbox" name="estimatesUnderstood">I understand NexLev figures are estimates, not guaranteed results (needed to approve).</label>`, 'Record decision', {id});
  }
  if (command === 'niche-family') {
    const evaluation = state.intelligence.niches.evaluations.find(item => item.id === id), draft = evaluation.result.familyDraft;
    familyDialog();
    const form = document.getElementById('family-form');
    form.dataset.nicheEvaluationId = id;
    // The viewer study travels with the family, so the writer sees why viewers stay and what makes them leave.
    const viewers = evaluation.result.audience ? `\nThey stay for: ${evaluation.result.audience.staysFor.join('; ')}.\nThey leave when: ${evaluation.result.audience.leavesWhen.join('; ')}.` : '';
    form.elements.name.value = draft.name; form.elements.audience.value = `${draft.audience}${viewers}`.slice(0, 2000); form.elements.niche.value = `${draft.niche}\n${evaluation.result.positioning}${evaluation.result.howWeWin ? `\nHow we win: ${evaluation.result.howWeWin}` : ''}`.slice(0, 1000);
    form.elements.countries.value = draft.countries.join(', '); form.elements.format.value = draft.format;
    form.elements.competitors.value = (evaluation.result.recommendedCompetitorChannels || []).map(item => `https://www.youtube.com/channel/${item.channelId}`).join('\n');
    toast('Family form prefilled from the approved niche. Check every field before saving.');
    return;
  }
  return toast('Unknown action.', true);
}

document.getElementById('intel-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget, kind = form.dataset.kind, data = JSON.parse(form.dataset.payload || '{}');
  const value = name => form.elements[name]?.value;
  const checked = name => !!form.elements[name]?.checked;
  const number = name => Number(value(name));
  let message = null;
  saveForm(form, async () => {
    if (kind === 'picks') { const result = await api(`/api/families/${data.familyId}/competitor-picks`, {expectedRevision: data.expectedRevision, createdBy: value('person'), picks: pendingPicks[data.familyId] || {}}); delete pendingPicks[data.familyId]; return result; }
    if (kind === 'caps') return api('/api/quota-settings', {revision: data.revision, nexlevMonthlyRequestCap: number('nexlev'), youtubeDailyUnitCap: number('youtube'), ...(form.elements.gemini ? {geminiHourlyRequestCap: number('gemini')} : {})});
    if (kind === 'settings') return api(`/api/families/${data.familyId}/competitor-settings`, {revision: data.revision, recentVideos: number('recentVideos'), transcriptsPerChannel: number('transcriptsPerChannel'), analysisTokenLimit: number('analysisTokenLimit'), useOutliers: checked('useOutliers'), watchPerChannel: number('watchPerChannel'), geminiModel: value('geminiModel'), youtubeDerivedUse: checked('derivedApproved') ? {approved: true, approvedOn: value('derivedOn'), reference: value('derivedReference'), confirmedBy: value('derivedBy')} : {approved: false}});
    if (kind === 'note') return api(`/api/families/${data.familyId}/competitor-notes`, {competitorKey: data.competitorKey, expectedRevision: data.expectedRevision, createdBy: value('person'), editingStyle: value('editingStyle'), voice: value('voice'), visuals: value('visuals'), thumbnails: value('thumbnails'), script: value('script'), strengths: value('strengths'), weaknesses: value('weaknesses')});
    if (kind === 'scan') return api(`/api/families/${data.familyId}/competitor-scans`, {familyRevision: data.familyRevision, requestedBy: value('person'), nexlevConnector: connectorPayload(form, 'nexlev'), youtubeConnector: connectorPayload(form, 'youtube'), claudeConnector: connectorPayload(form, 'claude')});
    if (kind === 'analyze') { const analysis = await api(`/api/families/${data.familyId}/competitor-analyses`, {familyRevision: data.familyRevision, scanId: data.scanId, connector: connectorPayload(form, 'claude'), requestedBy: value('person')}); selectedAnalysis = analysis.id; return analysis; }
    if (kind === 'review') return api(`/api/competitor-analyses/${data.id}/review`, data.revoke ? {decision: 'reject', reviewer: value('person'), notes: value('notes')} : {decision: value('decision'), reviewer: value('person'), notes: value('notes'), confirmations: {techniquesNotCopied: checked('techniquesNotCopied'), balanceAccepted: checked('balanceAccepted'), recommendationsReviewed: checked('recommendationsReviewed')}});
    if (kind === 'study') return api(`/api/families/${data.familyId}/style-studies`, {path: value('path'), title: value('title'), channel: value('channel') || undefined, link: value('link') || undefined, notes: value('notes') || undefined, connector: connectorPayload(form, 'claude'), createdBy: value('person')});
    if (kind === 'watch') { const result = await api(`/api/families/${data.familyId}/video-watches`, {requestedBy: value('person'), connector: connectorPayload(form, 'gemini'), videos: data.videos, again: checked('again')}); delete watchTicks[data.familyId]; delete watchLinks[data.familyId]; message = `${result.queued} video(s) queued for Gemini${result.skipped ? `; ${result.skipped} already watched, left out` : ''}.`; return result; }
    if (kind === 'watch-file') { const file = form.elements.transcriptFile?.files?.[0], transcript = file ? await file.text() : value('transcript'), engine = value('engine'); return api(`/api/families/${data.familyId}/video-watch-file`, {requestedBy: value('person'), path: value('path'), title: value('title'), competitorKey: value('competitorKey') || undefined, engine, connector: connectorPayload(form, engine === 'gemini' ? 'gemini' : 'claude'), transcript: transcript || undefined, url: value('url') || undefined}); }
    if (kind === 'watch-retry') return api(`/api/video-watches/${data.id}/retry`, {confirmInterrupted: checked('confirmInterrupted')});
    if (kind === 'watch-remove') { const result = await api(`/api/video-watches/${data.id}/remove`, {removedBy: value('person')}); delete watchDocs[data.id]; return result; }
    if (kind === 'roadmap') return api(`/api/families/${data.familyId}/competitor-roadmaps`, {requestedBy: value('person'), connector: data.connector});
    if (kind === 'roadmap-retry') return api(`/api/competitor-roadmaps/${data.id}/retry`, {confirmInterrupted: checked('confirmInterrupted')});
    if (kind === 'roadmap-review') { const result = await api(`/api/competitor-roadmaps/${data.id}/review`, {decision: value('decision'), reviewer: value('person'), reason: value('reason') || undefined, confirmations: {read: checked('read'), ownWork: checked('ownWork'), leads: checked('leads'), share: checked('share')}}); message = result.status === 'approved' ? `Approved: ${result.applied.skills.length} process(es) now lead this channel's jobs as pinned skills${result.applied.shared?.length ? `; ${result.applied.shared.length} new technique(s) became skills every channel can use` : ''}.` : 'Roadmap rejected.'; return result; }
    if (kind === 'study-retry') return api(`/api/style-studies/${data.id}/retry`, {confirmInterrupted: checked('confirmInterrupted')});
    if (kind === 'study-review') return api(`/api/style-studies/${data.id}/review`, {decision: value('decision'), reviewer: value('person'), techniquesOnly: checked('techniquesOnly'), balance: checked('balance'), reviewed: checked('reviewed'), ...(value('reason') ? {reason: value('reason')} : {})});
    if (kind === 'study-draft') { const result = await api(`/api/style-studies/${data.id}/style-draft`, {createdBy: value('person')}); message = `Style draft "${result.revision.spec.name}" created in the Style Library.${result.skipped.length ? ` ${result.skipped.length} change(s) skipped.` : ''}`; return result; }
    if (kind === 'style-draft') { const result = await api(`/api/competitor-analyses/${data.id}/style-draft`, {createdBy: value('person')}); message = `Style draft "${result.revision.spec.name}" created in the Style Library.${result.skipped.length ? ` ${result.skipped.length} adjustment(s) were skipped by validation.` : ''}`; return result; }
    if (kind === 'idea') {
      const list = (name, separator) => value(name).split(separator).map(item => item.trim()).filter(Boolean);
      const links = list('seedChannels', /[\s,]+/), isVideo = link => /youtu\.be\/|youtube\.com\/(?:watch|shorts\/|live\/)/i.test(link);
      const body = {title: value('title'), description: value('description'), audience: value('audience'), countries: list('countries', ','), formats: [...form.querySelectorAll('input[name="formats"]:checked')].map(input => input.value), keywords: list('keywords', ','), seedChannels: links.filter(link => !isVideo(link)), seedVideos: links.filter(isVideo), notes: value('notes'), createdBy: value('person')};
      const idea = data.id ? await api(`/api/niche-ideas/${data.id}`, {...body, revision: data.revision}, 'PUT') : await api('/api/niche-ideas', body);
      selectedIdea = idea.id; return idea;
    }
    if (kind === 'niche-settings') return api('/api/niche-settings', {revision: data.revision, monthlyTokenLimit: number('monthlyTokenLimit'), evaluationTokenLimit: number('evaluationTokenLimit'), similarLevel: number('similarLevel'), keywordResults: number('keywordResults'), analyticsTopChannels: number('analyticsTopChannels'), momentumChannels: number('momentumChannels'), readTokenLimit: number('readTokenLimit'), suggestTokenLimit: number('suggestTokenLimit')});
    if (kind === 'tubemind') {
      const args = {};
      for (const item of data.fields) { const input = form.elements[`tm_${item.name}`]; if (!input) continue; const raw = input.type === 'checkbox' ? input.checked : input.value; if (raw !== '' && raw !== false) args[item.name] = raw; }
      const read = await api('/api/tubemind/run', {connectorId: data.connectorId, tool: data.tool, args, requestedBy: value('person')});
      message = read.status === 'done' ? 'TubeMind returned research. It is kept 30 days and used as evidence for niche suggestions.' : read.status === 'paused' ? 'TubeMind answered "paused": its research data is paused while YouTube reviews its API use. Nothing else was used.' : 'TubeMind refused the request; its answer is shown in the card.';
      return read;
    }
    if (kind === 'niche-suggest') return api('/api/niche-suggestions', {mode: value('mode'), familyId: value('mode') === 'sub' ? value('familyId') : '', count: number('count'), note: value('note'), connector: connectorPayload(form, 'claude'), requestedBy: value('person')});
    if (kind === 'discover') return api(`/api/niche-ideas/${data.ideaId}/discoveries`, {ideaRevision: data.ideaRevision, requestedBy: value('person'), nexlevConnector: connectorPayload(form, 'nexlev'), youtubeConnector: connectorPayload(form, 'youtube')});
    if (kind === 'evaluate') return api(`/api/niche-ideas/${data.ideaId}/evaluations`, {ideaRevision: data.ideaRevision, discoveryId: data.discoveryId, connector: connectorPayload(form, 'claude'), requestedBy: value('person')});
    if (kind === 'niche-read') {
      const file = form.elements.image.files[0];
      if (!file || file.size > 4 * 1024 * 1024) throw new Error('Choose a PNG, JPEG or WebP screenshot under 4 MB.');
      const image = await new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = () => reject(new Error('The screenshot could not be read.')); reader.readAsDataURL(file); });
      return api('/api/niche-reads', {image, note: value('note'), connector: connectorPayload(form, 'claude'), requestedBy: value('person')});
    }
    if (kind === 'trend-scan') {
      const phrases = name => value(name).split(/[\n,]+/).map(item => item.trim()).filter(Boolean), sized = value('maxSubscribers').trim(), groups = {topicWords: phrases('topicWords'), angleWords: phrases('angleWords'), lookWords: phrases('lookWords')};
      const niche = value('nicheSource') === 'family' ? {source: 'family', familyId: value('nicheFamily'), ...groups} : {source: 'custom', text: value('nicheText'), ...groups};
      const scan = await api('/api/trend-scans', {keywords: value('keywords').split(/[\n,]+/).map(item => item.trim()).filter(Boolean), days: number('days'), perKeyword: number('perKeyword'), duration: value('duration'), niche, maxSubscribers: sized ? Number(sized) : null, minViews: number('minViews'), ...(form.elements.demand?.checked && connectorPayload(form, 'nexlev') ? {nexlevConnector: connectorPayload(form, 'nexlev')} : {}), connector: connectorPayload(form, 'youtube'), requestedBy: value('person')}); trendSelected = scan.id; trendFilter = {keyword: '', maxSubs: '', format: 'all', leftOut: false}; return scan; }
    if (kind === 'trend-settings') return api('/api/trend-settings', {revision: data.revision, topicTokenLimit: number('topicTokenLimit'), youtubeDerivedUse: checked('derivedApproved') ? {approved: true, approvedOn: value('derivedOn'), reference: value('derivedReference'), confirmedBy: value('derivedBy')} : {approved: false}});
    if (kind === 'intel-watch') return api(`/api/competitor-watch/${data.familyId}`, {revision: data.revision, enabled: form.elements.enabled.checked, everyDays: number('everyDays'), youtubeConnector: connectorPayload(form, 'youtube'), nexlevConnector: connectorPayload(form, 'nexlev'), claudeConnector: connectorPayload(form, 'claude'), setBy: value('person')});
    if (kind === 'trend-reddit-scan') { const scan = await api('/api/trend-scans', {source: 'reddit', keywords: value('keywords').split(/[\n,]+/).map(item => item.trim()).filter(Boolean), subreddits: value('subreddits').split(/[\n,]+/).map(item => item.trim()).filter(Boolean), days: number('days'), perKeyword: number('perKeyword'), connector: connectorPayload(form, 'reddit'), requestedBy: value('person')}); trendSelected = scan.id; trendFilter = {keyword: '', maxSubs: '', format: 'all', leftOut: false}; return scan; }
    if (kind === 'trend-topics') return api(`/api/trend-scans/${data.scanId}/topics`, {familyId: value('familyId'), count: number('count'), connector: connectorPayload(form, 'claude'), requestedBy: value('person')});
    if (kind === 'niche-review') return api(`/api/niche-evaluations/${data.id}/review`, {decision: value('decision'), reviewer: value('person'), notes: value('notes'), confirmations: {evidenceReviewed: checked('evidenceReviewed'), estimatesUnderstood: checked('estimatesUnderstood')}});
    throw new Error('Unknown form.');
  }, () => message);
});
document.addEventListener('change', event => {
  if (event.target.id === 'competitor-family') { competitorFamily = event.target.value; selectedAnalysis = ''; render(); }
  const pick = event.target.dataset?.watchPick;
  if (pick) { const set = watchTicks[event.target.dataset.watchFamily] || new Set(); if (event.target.checked) set.add(pick); else set.delete(pick); watchTicks[event.target.dataset.watchFamily] = set; render(); }
  const link = event.target.dataset?.watchLink;
  if (link) { (watchLinks[event.target.dataset.watchFamily] ||= {})[link] = event.target.value; render(); }
  const filter = {'trend-keyword': 'keyword', 'trend-maxsubs': 'maxSubs', 'trend-format': 'format', 'trend-look': 'look'}[event.target.id];
  if (filter) { trendFilter[filter] = event.target.value; render(); }
});
document.addEventListener('toggle', event => {
  const key = event.target.dataset?.keepOpen;
  if (key) { if (event.target.open) keepOpen.add(key); else keepOpen.delete(key); }
}, true);
document.addEventListener('submit', event => {
  const form = event.target.closest('[data-competitor-add]');
  if (!form) return;
  event.preventDefault();
  const owner = state.families.find(item => item.id === form.dataset.competitorAdd), error = form.querySelector('.form-error');
  api(`/api/families/${owner.id}/competitors`, {revision: owner.revision, add: form.elements.link.value}).then(async () => { await refresh(); toast('Competitor added. Tick what you like about it below.'); })
    .catch(failure => { error.textContent = failure.message; error.hidden = false; });
});
document.addEventListener('click', event => {
  const step = event.target.closest('[data-intel-step]');
  if (step) { document.getElementById(step.dataset.intelStep)?.scrollIntoView({behavior: 'smooth', block: 'start'}); return; }
  const tab = event.target.closest('[data-select-analysis]');
  if (tab) { selectedAnalysis = tab.dataset.selectAnalysis; render(); return; }
  const chip = event.target.closest('[data-keep]');
  if (chip) {
    const familyId = competitorFamily, next = structuredClone(picksFor(familyId)), key = chip.dataset.keep, trait = chip.dataset.trait;
    const list = new Set(next[key] || []);
    if (list.has(trait)) list.delete(trait); else list.add(trait);
    const order = Object.keys(state.intelligence.competitors.traits);
    if (list.size) next[key] = order.filter(item => list.has(item)); else delete next[key];
    pendingPicks[familyId] = next;
    render();
  }
});

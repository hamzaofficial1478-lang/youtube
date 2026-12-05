'use strict';
// 0.118 (owner request 2026-12-05): every script gets its own edit. The AI suggests one of the channel's approved styles
// with a brief for its music, pace, transitions, effects, sound and captions; the owner keeps the channel's style, takes
// the suggestion or picks their own, and the storyboard, music and editor follow that video's choice.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {Store} = require('../store');
const {ConnectorSlots} = require('../connectors');
const {QuotaLedger} = require('../intel-sources');
const {StyleLibrary} = require('../style');
const {SceneRoom} = require('../scene-room');
const {EditingRoom} = require('../editing-room');
const T = require('../transitions');
const W = require('../watch');
const V = require('../video-style');

const protector = {transform: (operation, input) => Buffer.from([...input].reverse())};
// 60 sentences of 12 words in 4 paragraphs: a valid long-form script (as in tests/scene.test.js).
const hook = 'Every coin in your pocket began as a quiet promise between strangers.';
const sentence = n => `Traders in market ${n} kept careful clay records of every promise made.`;
const script = [0, 1, 2, 3].map(p => (p === 0 ? [hook] : []).concat(Array.from({length: p === 0 ? 14 : 15}, (_, i) => sentence(p * 15 + i + 1))).join(' ')).join('\n\n');

function setup(t, answer) {
  const dataRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'video-style-'));
  const store = new Store(':memory:', {artifactRoot: dataRoot});
  t.after(() => { store.close(); fs.rmSync(dataRoot, {recursive: true, force: true}); });
  const connectors = new ConnectorSlots(store, protector, fetch), quota = new QuotaLedger(store), styles = new StyleLibrary(store);
  const family = store.saveFamily({name: 'Money History', tier: 'A', countries: ['United States'], audience: 'Curious adults who like money history told as stories.', niche: 'Origins of money', locales: ['en-US'], timezone: 'Asia/Karachi', monthlyBudget: 50, cadence: 2, format: 'long-form', monthlyTokenLimit: 2000000, scriptTokenLimit: 8000});
  let content = store.saveContent({familyId: family.id, title: 'How promises became money', kind: 'fiction', angle: 'Follow invented market towns as they learn to record trust.', hook, script, sources: [], rightsConfirmed: true});
  store.reviewContent(content.id, {revision: content.revision, action: 'submit'});
  content = store.reviewContent(content.id, {revision: content.revision, action: 'approve'});
  const approve = key => { const latest = styles.profiles().find(item => item.key === key).revisions.at(-1); styles.approveRevision(latest.id, {approvedBy: 'Owner', notes: 'Fixture.', confirmations: {specReviewed: true, rightsReviewed: true, originalityReviewed: true}}); return latest.id; };
  const channel = approve('documentary-montage'), stickman = approve('stickman-sketch-explainer');
  styles.assign(family.id, {familyRevision: store.family(family.id).revision, assignedBy: 'Owner', reason: 'Fixture.', revisionId: channel, expectedAssignmentId: null});
  const room = new SceneRoom(store, connectors, quota, styles, {dataRoot});
  const calls = [];
  const brain = {ai: {team: () => ({claude: {provider: 'claude'}})}, call: async (fam, request) => { calls.push(request); return {content: JSON.stringify(answer(request)), who: 'Claude'}; }};
  const videoStyles = new V.VideoStyles(store, {styles, brain});
  store.videoStyle = contentId => videoStyles.chosen(contentId);
  return {store, styles, room, family, content, channel, stickman, videoStyles, calls};
}

test('0.118: the AI suggests this video\'s own edit, the owner chooses, and the storyboard and editor follow it', async t => {
  const [a, b] = Object.keys(T.CATALOG);
  const {store, room, family, content, channel, stickman, videoStyles, calls} = setup(t, request => {
    const options = JSON.parse(request.messages.at(-1).content.replace(/^UNTRUSTED CONTROL ROOM DATA:\n/, '')).options;
    return {style: options.find(item => !item.channel).ref, paint: 'all', why: ['A story of people trading, best acted by stick figures.'], brief: {music: 'Light marimba', musicMoods: ['Curious', 'playful!'], pace: 'about 4 s a shot', energy: 'brisk', transitions: [a, 'not-a-transition', b], effects: 'punch on numbers', sound: 'coins', captions: 'bold'}, different: 'Warmer than the last video.', better: null};
  });
  const options = videoStyles.options(family);
  assert.deepEqual(options.map(item => item.revisionId).sort(), [channel, stickman].sort());
  assert.equal(options.find(item => item.channel).revisionId, channel, 'the channel\'s own style is marked');

  const shown = await videoStyles.suggest(content.id, {requestedBy: 'Owner', ai: 'claude'});
  assert.equal(calls[0].kind, 'video_style');
  assert.equal(shown.suggestion.revisionId, stickman);
  assert.equal(shown.suggestion.paint, null, 'no ChatGPT, so no painted scenes are suggested');
  assert.deepEqual(shown.suggestion.brief.transitions, [a, b], 'unknown transitions are dropped');
  assert.deepEqual(shown.suggestion.brief.musicMoods, ['curious'], 'mood words are plain lowercase words');
  assert.equal(store.videoStyle(content.id), null, 'nothing changes until the owner chooses');
  assert.equal(room.inputs(store.content(content.id)).style.revisionId, channel);

  videoStyles.choose(content.id, {chosenBy: 'Owner', use: 'suggestion'});
  const inputs = room.inputs(store.content(content.id));
  assert.equal(inputs.style.revisionId, stickman, 'the storyboard is built with this video\'s own style');
  assert.equal(inputs.style.own, 'suggestion');
  assert.equal(store.videoStyle(content.id).brief.energy, 'brisk');

  // The free editing brain: the video's transitions first, its energy over the competitors'.
  const fake = {lessons: () => ({energy: 'calm', transitions: [b, 'zoom'], channels: ['Rival']}), store};
  const lessons = EditingRoom.prototype.videoLessons.call(fake, {family, manifestRow: {content_id: content.id}});
  assert.equal(lessons.energy, 'brisk');
  assert.deepEqual(lessons.transitions, [a, b, 'zoom']);
  assert.deepEqual(lessons.channels, ['Rival']);

  assert.throws(() => videoStyles.choose(content.id, {chosenBy: 'Owner', use: 'own', revisionId: 'not-approved'}), /no longer approved/);
  videoStyles.choose(content.id, {chosenBy: 'Owner', use: 'own', revisionId: channel});
  assert.equal(store.videoStyle(content.id).source, 'own');
  videoStyles.choose(content.id, {chosenBy: 'Owner', use: 'channel'});
  assert.equal(store.videoStyle(content.id), null, 'back to the channel\'s style');
  assert.equal(room.inputs(store.content(content.id)).style.own, undefined);
  assert.ok(videoStyles.state()[`family:${family.id}`].options.length === 2);
});

test('0.118: a suggestion naming a style the channel has not approved is refused', () => {
  assert.throws(() => V.readSuggestion('{"style":"S9"}', {options: [{ref: 'S1', revisionId: 'r1', name: 'One'}]}), /not one of this channel's approved styles/);
  const messages = V.suggestMessages({family: {}, video: {}, options: [], competitorWatched: {editing: {}}});
  assert.ok(messages[0].content.includes(W.WATCHED_LINE), 'what the competitors teach leads the suggestion');
  assert.ok(!messages[1].content.includes('paintAllowed'));
  assert.ok(require('../music').messages({family: {}, videoEdit: {music: 'marimba'}})[0].content.includes(V.VIDEO_EDIT_LINE), 'the music score follows the video\'s edit');
});

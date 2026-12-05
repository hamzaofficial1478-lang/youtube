# YouTube Control Room - detailed build process

Last updated: 2026-12-05. Current application: 0.120.0: a used-up Gemini allowance holds the competitor watch queue until the next hour (the videos stay waiting and go on by themselves; a raised cap applies within a minute), and a watch collected after a drop or a restart counts once.

## Resume here

Read AGENTS.md (the delivery rule: GitHub `main` is the source of truth since 2026-10-28), README.md, build-status.json and the newest implementation-log entry below; then the room document for the work at hand. CONTINUATION-REVIEW.md holds the 2026-10-28 review.

Next: the owner updates to 0.120.0 and restarts; the videos shown as "Blocked by data cap" go back in line by themselves and are watched as the hourly allowance allows (or raise "Gemini watches an hour" under Data caps); then the roadmap (step 4) from the watched videos.

## Owner decisions (2026-10-04)

- Verified changes go to the owner's local folder; GitHub pushes happen only on request. (Superseded on 2026-10-28: GitHub `main` is the source of truth; see AGENTS.md.)
- Hermes stays the writer for scripts and research briefs.
- Each room is built to full depth before moving on; integrated testing of all rooms follows.
- Human approval gates stay until the Y03 autopilot gate passes per format.
- The owner assigns styles to channels; Documentary Montage is the first executable style because visuals come from stock libraries and AI generation.
- Each family stores 3-10 competitor channels; competitor learning uses roughly 30% reference patterns and 70% original contribution.
- ElevenLabs is the narration provider.
- A Niche Factory will use the NexLev API/MCP plus the owner's niche ideas.

## Agreed delivery sequence

These delivery steps group the tracked milestones into one dependency order. Complete and verify each step before enabling the next dependent capability.

1. [x] Live Hermes validation, completed 2026-09-10.
2. [x] Daily research and topic evidence briefs, completed 2026-09-11.
3. [x] Expressive narration in the family’s selected primary locale, completed 2026-09-20.
4. [x] Five versioned editing-style profiles and explicit channel-family assignments, completed 2026-10-04.
4a. [x] Competitor Intelligence (R05) and Niche Factory (R06), added by the owner on 2026-10-04 and built the same day (live provider verification pending keys).
5. [x] Real scenes and licensed visual assets bound to narration and style revisions, completed 2026-10-04 (live provider verification pending keys).
6. [x] FFmpeg readiness, deterministic proxy rendering and one sandboxed style proof, completed 2026-10-04 with fixture media (the owner's first proof on real visuals is pending).
7. [x] Revisioned editing timeline and single-scene repair, completed 2026-10-05 as the Editing Room with the editing brain and critic (canvas motion templates follow as P06b).
8. [ ] Production captions and visible-text QC.
9. [ ] Licensed music, sound effects and audio-mix QC.
10. [ ] Complete audiovisual Review & QC evidence. (0.16.0: Room 08 built and tested on fixtures; proof on real material pending.)
11. [ ] Reviewable packaging variants, then final render, recovery and human master approval.
12. [ ] Optional configured-language editions with independent retries and approvals.
13. [ ] Per-channel YouTube OAuth, private upload and reconciliation.
14. [ ] Attach approved captions/thumbnails and schedule the exact approved edition.
15. [ ] Authorized analytics and controlled autopilot.
16. [ ] Gradual scaling toward 10 to 15 channel families.

## What the user requested

A UI-based program that researches markets and competitors, proposes differentiated niches and daily topics, writes original scripts, directs expressive voice, edits videos, optionally localizes into user-selected family languages, uploads and manages 10-15 channel families with a variable number of channels, then learns from results. Tier A/B are user-defined market profiles. The 90-100 day period is a validation target, not a guarantee of ranking or earnings. The user requested a separate folder and a detailed record of completed and remaining work.

## Current milestone and acceptance

Current milestone (2026-10-28): see build-status.json `milestone` and the newest log entry. The paragraph below is the v0.14 record. Historical milestone: captions (P07, primary language) and the YouTube craft engine (S02), v0.14. Acceptance: captions are part of the immutable edit revision and follow the narration, carry every narrated word exactly once, never overlap, are burned in as the top layer only when switched on and download as SRT; graphics keep out of the caption band; the craft scores equal the upstream Python tools on the same inputs; craft output is advice or a draft only; never-used words block Hermes candidates but never the owner's own draft. Remaining for P07: measured word timing, owner-editable caption text, WebVTT, locale caption editions (L01-L03). Earlier: FFmpeg readiness and assembly proxy (P05) v0.10 is complete. Acceptance: readiness records versions, checksums, filters, encoders and a byte-identical fixture; renders run only with the pinned binaries and only from current approved inputs whose checksums still match; the proxy is frame-exact against the narration for cut, crossfade and dip-to-black; QC covers duration, frame, audio, black and frozen pictures; results and manifests are immutable; a human records the style-proof verdict. Previous milestone: Scene & Visual Room (P04) v0.9 is complete with fake-provider verification. Acceptance: a plan needs an approved script, an approved narration and a ready style handoff; every revision is immutable with stable scene and shot IDs; stock searches stay within hourly caps and a 24-hour cache; downloads come only from provider media hosts with size, type, checksum and ffprobe checks; AI images are admitted against a monthly budget and never retried silently; a named human approves the plan and the full board with rights and AI-disclosure decisions; any later change ends the approval. Previous milestone: Competitor Intelligence (R05) and Niche Factory (R06) v0.8 are complete with fake-provider verification. Acceptance: no outside request without an explicit owner action, reserved data caps and token budgets, no automatic retries, YouTube data about other channels display-only and purged after 30 days, blueprints blocked unless they pass the 30/70 rule and copy guard, niche scores computed in code with hard filters winning, and every effect (script guidance, narrator prefill, style draft, new family) behind a named human review. Previous milestone: Style Library & Assignment Room v0.7 is complete. Acceptance: five launch styles exist as reviewable drafts; no draft can be assigned; every revision is immutable; a family default must be approved and format-compatible; overrides need explicit acknowledgement; fallbacks are manual-only; retiring or revoking blocks the handoff instead of switching styles. Preserve original data during editing and tests; configured language slots are still not connected YouTube channels.

<!-- CHECKLIST:START -->
Completed: 21 / 68 tracked work items. These items have different sizes; this is not a percentage of total engineering effort.

### 01 · Local foundation

A dependable local workspace that preserves every draft and distinguishes planning from live automation.

- [x] **F01 Blueprint review and repository register** (done) - Reviewed blueprint and pinned source; preserved licenses and recorded reuse decisions in REPOSITORIES.md.
- [x] **F02 Channel families and local persistence** (done) - Automated checks passed on 2026-09-08; desktop family, draft, review and storyboard flow verified. See BUILD-PROGRESS.md.
- [x] **F03 Content studio and review gates** (done) - Automated checks passed on 2026-09-08; desktop family, draft, review and storyboard flow verified. See BUILD-PROGRESS.md.
- [x] **F04 Saved storyboard planning jobs and export** (done) - Automated checks passed on 2026-09-08; desktop family, draft, review and storyboard flow verified. See BUILD-PROGRESS.md.
- [x] **F05 Local request protection and browser usability** (done) - Request boundary tests passed; desktop and 390 x 844 browser draft editing/revision checks passed on 2026-09-08.
- [x] **F06 Process ledger, launcher and release checks** (done) - 29 automated checks passed; Windows start/stop/restart passed under the same user. Ledger, setup guide and GitHub workflow updated.
- [x] **F07 Family competitor channels** (done) - 2026-10-04: families store 0-10 validated competitor channels (@handle, UC… ID, /channel/, /user/ links; duplicates, video, /c/ and non-YouTube links rejected). Edits keep approved scripts. 3 automated checks in tests/competitors.test.js.

### 02 · Accounts and research

Approved data access and evidence-led research without invented metrics.

- [ ] **R01 Protected provider and channel credentials** (testing) - Named connector CRUD, encrypted credentials and read-only YouTube/OpenAI/ElevenLabs tests implemented (37 checks passed). Per-channel OAuth for publishing is built in 0.46 (Room 11; live sign-in not yet verified). Remaining: per-channel OAuth state/PKCE, identity binding and refresh/revocation; MCP/Reddit live adapters.
- [ ] **R02 YouTube read-only connector** (testing) - Implemented/tested bounded public channel lookup with synthetic responses. Remaining: real Google project/key verification, owner identity, recent-video collection, quota accounting and source retention.
- [ ] **R03 Permitted web, Reddit and Agent-Reach tools** (planned) - Confirm platform access and permitted use; add narrow adapters and real health checks. Agent-Reach get_status alone is not reading/searching.
- [x] **R04 Daily niche and topic evidence briefs** (done) - Version 0.5 stores revisioned permission-labeled evidence and immutable date-scoped review-only briefs with source links, confidence, deduplication, expiry, token accounting and deliberate retries. A live brief completed on 2026-09-11; desktop and 390 x 844 layouts passed. Automatic collection is intentionally not enabled.
- [x] **R05 Competitor Intelligence Room** (done) - Version 0.8 (2026-10-04): Competitors page with revisioned owner observations, explicit NexLev/YouTube scans against reserved data caps (no automatic retries; 3 deliberate attempts), YouTube data display-only and purged after 30 days unless derived-metrics approval is recorded, Hermes technique blueprints with evidence refs, prompt compaction, 30/70 rule and 8-word copy guard, named review with three confirmations, revoke/supersede/outdated detection; approved blueprints feed Hermes script guidance, narrator-form prefill and a validated style draft, each still human-gated. Fake-provider tests in tests/intelligence.test.js; full suite 123 tests, 121 passed, 2 Windows-only skipped; desktop and 390 x 844 browser flows passed. Live NexLev/YouTube/Hermes verification pending owner keys. 0.9 adds per-competitor blend picks (voice-over, narration, editing, thumbnails, visuals): revisioned, enforced per area (picked channels only, at most 30% reference per area), with a blend recipe, packaging brief and outdated detection when picks change.
- [ ] **R05c Style studies: the program learns a reference video's look from frames on this PC (measured rhythm and colours, Claude study, 30/70 and copy guard, named approval, style draft with a planning brief)** (testing) - 0.30.0 (2026-10-15): live study of our own preview (37 s, 7,757 tokens) mapped to Stickman · Whiteboard with 5 learned techniques and 12 of our own; dialog checked in the browser; npm test 263/263 passed.
- [x] **R06 Niche Factory** (done) - Version 0.8 (2026-10-04): Niche Factory with revisioned owner ideas (keywords, seed channels), explicit NexLev discovery (niche overview, similar channels, keyword search, labelled analytics estimates), Hermes rubric evaluation with evidence refs and 20 distinct episode ideas, score computed in code (25/25/20/15/15), hard filters forcing do-not-produce, 6-word title copy guard, separate monthly token budget, shortlist/reject/approve review and family creation from an approved niche. Fake-provider tests and browser flows passed; live NexLev MCP (OAuth) not used, REST API only; live verification pending owner keys.
- [ ] **R07 Trending topics** (testing) - 0.49.0 (2026-10-21): Trending topics: 1-30 keywords searched on YouTube for the most-viewed videos of the last 1-30 days (the owner's mindstory.py method, videos and channels matched by ID), units reserved first, the first refusal stops the scan, data purged after 30 days, filters (keyword, small channels under 3,000, length); worked-out numbers and Claude topic ideas (title under 60 characters, hook, promise, why click, what we add, cited trend videos, copy guard) only with the recorded YouTube derived-use approval; "Start a draft" prefills the draft form. Tested in tests/trends.test.js (stand-in YouTube and Claude) and in the browser on a throwaway workspace. npm test (326 tests, 326 passing after updating one state-keys assertion) passed. 0.73.0 (2026-10-30): scans stay inside a niche (a channel's or another typed in, with niche words; title or description excerpt must name one) and optionally the owner's channel size (channels that size or smaller, 50 results per keyword for the same 100 units); left-out videos are shown on request and never sent to Claude; Claude's topics must stay inside the niche. tests/trends.test.js (new niche/size test) and Playwright (dialog, kept/left-out card). Tests: npm test 396, 393 passed, 0 failed, 3 skipped (Windows only); Playwright 25 checks on a scratch workspace. 0.74.0 (2026-10-31): scans and topic ideas can be deleted (ticked or all shown) and exported as PDF, Word or CSV with the 30-day note. Tests: npm test 400, 397 passed, 0 failed, 3 skipped (Windows only); Playwright 15 checks on a scratch workspace. 0.76.0 (2026-10-31): topic, angle and look words; a video must join subject and angle; AI-suggested words and joined search phrases. npm test 402, 399 passed, 0 failed, 3 skipped; Playwright 6 checks. 0.83.0 (2026-11-03): relevance order, 50 a keyword with a niche, up to 365 days, readable titles, kept per keyword, thin-scan note, 3-video rule for ideas, off-niche mark. 0.84.0 (2026-11-03): minimum views, NexLev proven demand (outliers), topic ideas from proven demand without the YouTube approval, interest per 1,000 views with it.
- [ ] **R08 Niche intake (links, screenshots), rising competitors and the go/no-go** (testing) - 0.50.0 (2026-10-21): niche ideas from video links (channel found with one YouTube call) and screenshots read by Claude (type checked, kept in the data folder, a click inside a token reservation; the page prefills the idea form); the top candidate channels measured over 90 days and up to 10 rising competitors (NexLev data); the go/no-go answer adds the viewers, 3-8 gaps competitors miss with how we fill them, how we win, competitor notes and ways to earn beyond AdSense, with evidence checks and the copy guard; approval prefills the family with the recommended (rising) competitors. Tested in tests/niche-intake.test.js and the updated tests/intelligence.test.js (stand-in providers) and in the browser on a throwaway workspace. npm test (334 tests, 334 passing) passed. 0.70.0 (2026-10-29): niche suggestions - sub-niches of a channel from its competitor scan and hit keywords, or new niches on the rise - from the stored Reddit, YouTube (with the derived-use approval), NexLev and screenshot evidence; one Claude answer per click inside a Niche Factory reservation, refs and copy guard checked; tests/niche-intake.test.js and a browser check (prefilled idea form).
- [ ] **R09 Reddit topic scans through the owner's Reddit app, with Claude topic ideas that never retell a post** (testing) - 0.57.0 (2026-10-22): tests/reddit.test.js (sign-in, top-post search, adult posts dropped, subreddit checks, the connection test, a scan with its hourly allowance, topic ideas without YouTube approval, the 30-day purge). Reddit is reachable from the owner's PC; anonymous reading is refused, so the owner's app is required.
- [ ] **R05d Competitor watch: scheduled rescans, hit videos at 2x their channel median, keywords to Trending topics** (testing) - 0.57.0 (2026-10-22): tests/competitor-watch.test.js (keywords only from hit videos, YouTube data only with approval, the schedule, waiting while a scan runs, a failed start waiting a day, switching off).

### 03 · Original scripts and production

A sourced primary-language master becomes a real, reviewable video.

- [x] **P01 LLM writing with claim and budget controls** (done) - Version 0.5 enforces long-form/Shorts word and structure policy, current evidence links, transactional monthly/per-job token reservations, usage settlement, unknown-use blocking and capped deliberate retries. A live 888-word long-form candidate passed on 2026-09-11 using 2,855 tokens; the saved draft remained unchanged. 0.77.0 (2026-10-31): the writer gets the script order and hook rules (SCRIPT_CRAFT), the partner and the revision get what the checks found (craftNotes); "Approve script" beside "Edit draft" under the AI's script (approveCandidate); the script streams live. npm test 405, 402 passed, 0 failed, 3 skipped (Windows only); Playwright 16 checks on a scratch workspace.
- [x] **P02 Directed, expressive primary-language narration** (done) - Version 0.6 implements immutable family voice profiles and pronunciation lexicons, consent/commercial-rights evidence, fixed OpenAI/ElevenLabs adapters, pre-request validation, family-local character reservation/settlement, capped deliberate retries, immutable checksummed WAV artifacts, fail-closed FFmpeg decode and measured QC, human comparison and intelligibility approval, revocation, artifact-integrity checks and downstream invalidation. The protected HTTP/runtime workflows, local real-audio fixtures, corruption/tampering cases, 1440 x 1400 desktop and exact 390 x 844 mobile reviews passed. The complete 100-test suite passed after all eight findings from the independent fail-closed review were fixed. No live provider request is claimed; that remains a separate explicit potentially billable operator action. 0.72: free VoiceStudio test voices on this PC (keyless local connection, test-only narrator profiles, uploads refused); tests/voice.test.js. 0.77.0 (2026-10-31): the VoiceStudio connection test says one word with each engine its narrator profiles use, so a licence that was not accepted fails in Connections; voice jobs say free or not charged instead of a paid attempt that never happened. npm test 405, 402 passed, 0 failed, 3 skipped (Windows only); Playwright 16 checks on a scratch workspace. 0.78.0 (2026-11-01): VoiceStudio over plain local HTTP with named causes and 1,200-character parts; the test speaks a sentence and times it; voice direction with 8,000 + 150 tokens a sentence and named failures; attach your own voice-over (checked, approved like a take, never a test voice); clear failed attempts; live narration part by part. npm test 411, 408 passed, 0 failed, 3 skipped (Windows only); Playwright 18 checks on a scratch workspace.
- [x] **P03 Style Library and channel assignments** (done) - Version 0.7 (2026-10-04): five launch profiles seeded as reviewable drafts; immutable, trigger-protected revisions with diffs; named human approval with three confirmations; custom and derived styles; family default, acknowledged channel overrides and manual-only approved fallbacks; renderer compatibility checks; retire/revoke without silent switching; per-family style handoff; invalidation ledger. 9 style checks; full suite 110 passed, 2 Windows-only skipped; desktop and 390 x 844 browser flows passed. Documentary Montage chosen as the first executable style.
- [x] **P04 Scene & Visual Room with rights provenance** (done) - Version 0.9 (2026-10-04): Scene & Visual Room with rule-based and Hermes scene plans (stable scene/shot IDs, word-share timing from the approved narration, style-bound checks, immutable revisions, single-scene repair), versioned capability registry, Pexels/Pixabay search with hourly caps and 24-hour cache, licensed downloads restricted to provider media hosts with checksum and ffprobe evidence, OpenAI image generation with monthly budget admission, deliberate retries, visual approval with rights and AI-disclosure decisions, snapshot handoff and invalidation. 9 scene checks with real FFmpeg on generated media and fake providers; full suite 133 tests, 131 passed, 2 Windows-only skipped; desktop and 390 x 844 browser flows passed. AI video, generated graphics and maps have no adapter yet; live provider verification pending owner keys. 0.77.0 (2026-10-31): the plan shows its steps live (map, parts, review, designed shots, pictures); "Change with words" redraws one drawn shot from the owner's request (changeShot, ownerAsks). npm test 405, 402 passed, 0 failed, 3 skipped (Windows only); Playwright 16 checks on a scratch workspace. 0.79.0 (2026-11-02): one storyboard button per connected AI, the picture maker chosen in the same window, "Continue with" the other AI on a failed plan, the plan names its AI. npm test 412, 409 passed, 0 failed, 3 skipped (Windows only); Playwright 10 checks on a scratch workspace. 0.80.0 (2026-11-02): a second storyboard needs a warning and a yes, the budget message names the channel's own limit with numbers, unreached jobs release their holds, earlier plan jobs fold with Clear, quality-first picture planning (ceilings 12 pictures and 15 natural paintings a minute). 0.81.0 (2026-11-02): Stop and Resume (AbortSignal to the AI apps), paused jobs keep map, parts, review chunks and pictures, part checks with one re-ask, camera moves told and mended, honest usage holds, network and limit pauses. 0.82.0 (2026-11-03): the road to editing, drawing Stop and Draw the remaining (drawState, stopDrawing), Fix the long shots (fixLongShots, add-shots, redraw of new shots), pace-aware part checks, picture entrances by look, drawing settings shown. 0.82.2 (2026-11-03): redraw jobs keep the AI's drawings before their pictures (resume never asks again), designed frames kept per job, the road as four boxes to the owner's sketch. 0.84.0 (2026-11-03): storyboards paused by a lost connection wait and go on by themselves (resumeWhenOnline). 0.85.0 (2026-11-04): stone-age sets, props and hides; worldOf/worldCast/worldMend for prehistoric stories; the pen speeds up so drawings finish inside their shot. 0.86.0 (2026-11-04): approval waits for the drawings; Clear keeps work in progress; delete and redo of revoked drawings; build again with keep/replace and new/previous/merge (tests/scene.test.js 0.86).
- [x] **P05 FFmpeg readiness, proxy renderer and first style proof** (done) - Version 0.10 (2026-10-04): FFmpeg readiness (versions, binary SHA-256, filter/encoder inventory, byte-identical fixture), owner-pinned binaries re-checked before every render, deterministic 360p assembly proxy of the approved board on the approved narration (frame-snapped shots, Ken Burns stills, held/trimmed clips, cut via concat or crossfade/dip via frame-exact xfade), QC (duration, frame, audio, black, frozen), contact sheet, immutable render manifest with commands and logs, cancellation, restart recovery and a human style-proof verdict. 5 render checks with real FFmpeg; full suite 138 tests, 136 passed, 2 Windows-only skipped; desktop and 390 x 844 browser flows passed. Documentary Montage proven with fixture media; the owner's first proof on real visuals and his Windows FFmpeg build is pending. 0.83.0 (2026-11-03): previews at 1080p and 1440p; the master's preview check scales both sides. 0.84.0 (2026-11-03): previews keep and reuse their verified parts like masters; a stalled drawing browser is restarted up to three times. 0.88.0 (2026-11-04): RenderRoom.remove for unfinished renders (tests/render.test.js cancellation).
- [x] **S01 Skills Engine: reviewed operating knowledge used at runtime** (done) - 313 builtin skills seeded as drafts from the three owner documents (38 + 51 + 64, the CB YT AI Mastery bundle added in 0.11.1) and the editing-brain research (160); channel and niche profiles are pin-only and reach only the family they are pinned to; a coverage test asserts every skill ID the build brief maps. Immutable revisions with a named three-point approval, owner skills, import/export, per-family pins and blocks, a compiled brief injected into the Hermes script and research prompts inside the family token limit, a usage log of the exact revisions injected, deterministic rule helpers, and a learning loop whose lessons only ever produce a draft. 16 Skills tests; full suite 154/154 on Node 24.18.1 (0.11.1). Nothing is injected until a human approves that exact revision. 0.71: 46 claude-youtube drafts (499 builtin), pack updates arrive as drafts beside the approved revision, skills in competitors.blueprint, audio.mix and niche.discover, steps sent for skills without do rules. 0.73.0 (2026-10-30): built-in skills approved with the program on every PC (approveBuiltins; retired and owner revisions untouched), own skills private and approved by name; per-job brief budgets and job-first order (script job 3 -> 21 skills with everything approved); 'Skills in every request' on the Skills page. Tests: npm test 396, 393 passed, 0 failed, 3 skipped (Windows only); Playwright 25 checks on a scratch workspace. 0.74.0 (2026-10-31): skills chosen per request (rankSkills: request words by rarity, written-for-job, priority, format; area spread; templates as alternatives; Shorts and other engines' skills left out; reasons recorded in skill_usage). Tests: npm test 400, 397 passed, 0 failed, 3 skipped (Windows only); Playwright 15 checks on a scratch workspace. 0.79.0 (2026-11-02): each skill use reads how its own job ended and which video it was for (jobOf, USAGE_JOBS); drafts show the skills chosen for that video. npm test 412, 409 passed, 0 failed, 3 skipped (Windows only); Playwright 10 checks on a scratch workspace.
- [x] **P06 Editing Room: editing brain, critic and revisioned edit** (done) - Version 0.12 (2026-10-05): a deterministic editing brain (editing-brain.js) drafts the edit from the approved board, the narration pauses measured with FFmpeg silencedetect and the family style: sentence-snapped cuts, breathing holds with heroes and the hook limit, eased camera moves that never repeat on neighbours, long-still punch-ins, clip trims and safe slow-downs, structural transitions within a budget, a fade-out ending, retention markers and proposed motion graphics (stat, quote, date, plan text, the owner's title card at turns). A critic scores slideshow risk and files critical/suggestion/polish findings with fixes and skill IDs. Immutable revisions, optimistic concurrency, undo, single-scene repair, owner-correction lessons, and an edit render through the pinned FFmpeg with an ASS graphics layer, uniform BT.709 segments, planned-dark QC and a byte-identical re-render. 8 editing tests; full suite 162/162; desktop and 390 x 844 browser flows passed. 0.14.1: stock clips are measured for hidden cuts and kept inside one shot; the critic flags hidden cuts and edit renders check for unplanned cuts (claude-video scene detection). 0.83.0 (2026-11-03): the road and the live player (render's engine and setup, narration clock, unsaved drawings drawn), Who made this edit. 0.85.0 (2026-11-04): Ask Claude / Ask ChatGPT buttons; set-audio, AUDIO data, kit and world in the editor command; music refused in the dry run without the current score. 0.86.0 (2026-11-04): drafts carry the library music and effects (autoAudio; tests/editing.test.js 0.86 and 0.60). 0.87.0 (2026-11-04): story sounds, Freesound asked for what the video needs, the edit follows a new score or fill (tests/soundtrack.test.js, tests/sound-online.test.js, tests/editing.test.js 0.60 and 0.86). 0.88.0 (2026-11-04): carryForward, audioTracks rows, polish with the editing.plan skills and competitor lessons, folded sections (tests/editing.test.js 0.88, 0.60, full control). 0.89.0 (2026-11-04): paper collage and pixel art finishes (contracts, paper filters and pixel helpers, checks, held frames, the pixel grid) and the new skills in the frame worker, pictures, paintings, review and editor (tests/atelier.test.js 0.89, tests/scene.test.js pixel atelier, tests/skills.test.js). 0.90 (2026-11-04): the audible mix (DUCK, mixGains), the live player's music and effects, per-video Freesound searches and subject sounds (tests/soundtrack.test.js 0.90, tests/sound-online.test.js 0.90, tests/editing.test.js 0.60 picks). 0.91 (2026-11-05): meaning-based effects, edit sound changes, the music feel, the editor reaching named shots and asking Room 04 to redraw them, scene rules updates and stone-age props (tests/soundtrack.test.js 0.91, tests/editing.test.js 0.54 and 0.60, tests/scene.test.js atelier shots, tests/drawn.test.js stone age). 0.92 (2026-11-05): changes scaled to the video and applied in full, render waits and fewer browsers after a stall, drawn shots reused across renders (tests/editing.test.js full control and the preview resume test with a third render drawn from the cache). 0.93 (2026-11-05): script breakdown and detail notes in planning and review, per-video drawing tile (tests/sketch.test.js 0.93 detailing, tests/scene.test.js drawn scenes). 0.94 (2026-11-05): one-shot changes drawn afresh, no repainting of finished pictures, resume without error, skills rotation (tests/scene.test.js atelier shots, painted pictures and Stop/Resume; tests/skills.test.js 0.74). 0.95 (2026-11-09): skills as directives (tests/direct.test.js, tests/skills.test.js brief test), Fix button for fast captions (tests/qc-review.test.js), Freesound per video (tests/sound-online.test.js). 0.96 (2026-11-09): rotating effect takes (tests/soundtrack.test.js), directed frame scan and script review (tests/frame-scan.test.js, tests/craft.test.js), six skill packs (tests/skills.test.js). 0.97 (2026-11-10): skills by fit and need (tests/skills.test.js 0.97), TubeMind connection and research (tests/tubemind.test.js). 0.98 (2026-11-10): network self-retry (tests/net-retry.test.js), storyboard fault pause with its real cause (tests/scene.test.js 0.98), gate skills on the room's job (tests/ai.test.js). 0.99 (2026-11-10): reference videos, polish with report, copy guard (tests/script-polish.test.js). 0.100 (2026-11-10): Codex outcomes (tests/ai-team.test.js), picture step never stalls (tests/scene.test.js 0.100). 0.101 (2026-11-10): live steps and board (tests/live.test.js, tests/scene.test.js 0.101), chosen picture maker draws (tests/scene.test.js). 0.102 (2026-11-10): paintings aimed at the checks, lessons across paintings (tests/scene.test.js 0.102). 0.103 (2026-11-10): every part kept, restart resume, timings (tests/scene.test.js 0.103), designed shots side by side (atelier test). 0.104 (2026-11-10): stop reasons, keep-awake, sleep-aware waits, restart retries, unchecked paintings kept, long shots never fail a part (tests/keep-awake.test.js, tests/net-retry.test.js, tests/scene.test.js 0.104), docs on the version (tests/docs.test.js). 0.105 (2026-11-10): the fallback drawing reads the world kit and never fails, program-fault pauses resume after an update, failed designs and drawings remembered, kept scenes shown while paused (tests/scene.test.js 0.105). 0.106 (2026-11-11): videos served to the live player, designed shots redesigned from the editor, three ways to edit, picture allowance waits, Motion Graphics MAIN LOOK (tests/editing.test.js 0.106, tests/scene.test.js 0.106, tests/engines.test.js). 0.107 (2026-11-11): competitor videos watched by Gemini from the link or from the owner's files, a study per video by the ticked subjects, a roadmap approved by name that leads the channel's jobs as pinned skills (tests/video-watch.test.js). 0.108 (2026-11-11): edit requests kept and shown per revision, one editing task at a time, the editor's redraws waiting in Room 04 with Redraw with ChatGPT or Claude, a redraw check that fits (lean neighbours, halved stretches), scenes all painted, mixed 60/40 or free, and the skills quality guard (tests/editing.test.js, tests/scene.test.js 0.108, tests/skills.test.js 0.108). 0.109 (2026-11-12): the vanishing proposal fixed, redraws marked on the storyboard, effects over the shots by engine grammar and feeling in the render, the player and the editor (tests/edit-fx.test.js, tests/editing.test.js 0.109). Version 0.110 (2026-11-18): the channel brain (CHANNEL-BRAIN.md) feeds the writers, planners, painter and editor; the creative director's approved playbook becomes pinned skills of the channel. Version 0.111 (2026-11-18): Meta Muse AI-video shots directed by the program and uploaded per shot (MUSE-AI-VIDEO.md). Version 0.112 (2026-11-18): Muse clips made by the program through the owner's connected account; new competitor techniques become shared skills while each channel's directions stay its own. Version 0.113 (2026-11-20): Muse clips four at a time; the redraw card shows its shots' real state; security review (SECURITY.md) with new headers, safer shutdown and reload after updates. Version 0.114 (2026-11-20): retries rotate skills and carry the owner's reason; competitor lessons per room; editable picture effects and Edit again with Claude or ChatGPT. Version 0.115 (2026-11-23): Muse sound choice (narrator, ambience, Muse speaking) mixed in the render and player; Fish Audio voice casting from the competitor studies. Version 0.116 (2026-11-23): Muse in every engine, Muse voice only in Muse-made videos, the 0.115 review fixed. Version 0.117 (2026-11-23): repo audit fixed: competitor lessons wired, lighter status check, shared media seeking and download reader. 0.118.0: tests/video-style.test.js and tests/video-watch.test.js (busy fallback and queue hold); browser check of the Room 04 "Editing for this video" card. 0.119.0: tests/video-watch.test.js background watch, dropped checks, error words and resume; browser check of Competitors step 3. 0.120.0: tests/video-watch.test.js allowance hold, older blocked rows requeued, one unit per started watch; browser check of the step 3 progress note.
- [x] **P06b Animated graphics: canvas charts, timelines, lists, comparisons and diagrams** (done) - Version 0.13 (2026-10-06): six deterministic Canvas2D templates (bar and line charts, timeline, list build, comparison, process diagram) with clean or hand-drawn finish, drawn in the local Microsoft Edge/Chrome over the DevTools Protocol (no npm packages, networking blocked) and overlaid on the edit as lossless RGBA clips. The editing brain proposes them only from the script's own data; owners edit the data line by line or add graphics. Browser readiness probe; manifest records browser and frame hashes. Full suite 165/165; a Shorts edit with an animated timeline renders byte-identically twice; a bar chart added from the page passed QC. Map routes and stick-figure animation remain.
- [ ] **P06c Drawn scenes: stick figures, hand-drawn and motion-graphics shots** (testing) - 0.19.0 (2026-10-08): sketch.js closed vocabulary with validation, a free fallback from the narration and Claude's planning guide; motion-templates.js sketch-scene draws figures, props, text, arrows and bubbles stroke by stroke with idle motion, hand-drawn or clean finish, text kept in frame and off drawings; generated-graphics is executable as the local drawn-scene capability (Draw all scenes, clips versioned by sketch and engine); drawn styles render through the montage assembler; light-palette captions use the style ink; no overlays duplicate a drawing's words. Demo: Claude planned a 62-second lightning explainer in 17 drawn shots (66 s, 10,190 tokens), drawn at 1080p in 4-6 minutes, edited and rendered with every check passing; frames reviewed and five layout/legibility issues fixed. Full suite 211/211.
- [ ] **P06d Engines that work together: stickman, hand-drawn, motion graphics and footage** (testing) - 0.20.0 (2026-10-09): engines.js primary/partner matrix with written refusals (stickman never joins hand-drawn); sketch.js cast with looks, 40 poses, 26 expressions, 15 emotes, about 125 props, 25 sets, moods, 25 motion effects, 9 kinetic text styles, cues on words, lenient repair of Claude drawings with named warnings; browser engine in six drawn-*.js files (pure functions of time, catalog equal to the vocabulary); Room 04 720p previews; renders redraw drawn shots on the captions' word times with three browsers and JPEG frames; the brain cuts on cue words and never trims drawn clips; launch library v2 drafts for unrevised launch profiles. Demo: Claude planned the 39.5 s lightning script in 18 cued shots with a cast of two (105 s, 14,569 tokens, no warnings), previews drawn in 276 s, render at 1080p in 150 s (489 s before the speed-up), every check passing; frame review found and fixed a counter hidden behind its burst, a title card over a drawn shot, false hidden-cut flags on drawn flashes, characters and a stamp cropped during zooms, and a slow ink reveal. Full suite 220/220 passed, 0 skipped (263 s).
- [ ] **P06e Engine reasoning, unlimited cast and the continuity review** (testing) - 0.21.0 (2026-10-09): engines.js now describes strengths, risks and usual mixes and nothing is forbidden in code (owner instruction: reasoning, not hard-coded rules); shots that leave the main look need a reason in their notes; launch library v3 restores photos/footage/AI images to drawing styles as options; the cast takes every character the script needs (sanity bound 40); scenes carry a setting; Sk.continuity notes place jumps and screen-direction flips; the continuity review (second Claude answer per part, own token limit) redraws shots that do not match their words. Real Claude test on the 39.5 s demo: the review changed 4 of 18 shots with reasons (a stamp naming the sun before it was spoken, a stamp cropped by a zoom, a picture that did not match 'hear it', a character jumping sides), 43,222 tokens for plan and review. Drawn frames back to lossless PNG.
- [ ] **P08b Voice direction: the narrator's emotion follows the script** (testing) - 0.22.0 (2026-10-09): delivery.js (18 emotions, energy, pace, pause, stressed words; inline tags on ElevenLabs v3/v4, per-segment voice settings or OpenAI instructions; request limits; Claude prompt); voice-direction.js (Claude on a click inside a token reservation, immutable revisions per script revision, strict owner edits); auditions perform the newest direction with billed tag characters and 3 paid attempts per direction; the scene planner receives each sentence's delivery. tests/delivery.test.js (4). Full suite 225/225.
- [ ] **P08c Music and sound effects: the score, generated music, the family library and the mix** (testing) - 0.23.0 (2026-10-09): music.js (score validation that refuses named artists, free score, Claude music-supervisor prompt, ElevenLabs music and sound-effect requests, 20 effect kinds in the main engine's flavour, effects placed from drawn-shot events by density, one FFmpeg mix graph with sidechain ducking); soundtrack.js (family settings with commercial-use confirmation and monthly limits, immutable scores and checksummed generated files, Claude and ElevenLabs only on a click inside reservations, never retried by themselves); the render mixes music and effects under the finished voice and normalizes the whole mix; Room 07 page with score, settings, library, players and the mix settings. tests/soundtrack.test.js (3, one with real FFmpeg for every ducking choice) and two render tests with real FFmpeg (a Claude score generated through a fake ElevenLabs, limits, retry, mix at -16 LUFS; effects on hand-drawn and motion cutaways). Two bugs found by the tests and the browser check and fixed: generated-file checksums and a rounding overlap in the free score. Browser check on the demo workspace: free score, settings save, paid buttons refuse without a tested ElevenLabs connection. 0.60.0 (2026-10-23, owner decision: no ElevenLabs for music and effects): the sound library (sound-library.js, Sound library page): folders of downloaded music and effects imported, measured, tagged and stored once by checksum with their licence; scores pick library tracks by mood, energy and length (Claude from a short catalogue), effect slots filled by name, owner changes per cue and slot, short tracks loop at render, credit lines in the description. Tests: tests/editing.test.js "0.60 ...", tests/soundtrack.test.js, tests/packaging.test.js; browser check with 10 sample files. 0.61.0: Freesound (effects) and Jamendo (music) connections with the owner's API-terms confirmation; search, preview through the program and add with licence, page and credit; empty effect slots filled from Freesound; CC0 and CC BY only; tests/sound-online.test.js. 0.75.0 (2026-10-31): Freesound fills the library (effects by most downloads, music per mood family) and a video's moods with a re-pick of its tracks. npm test 401, 398 passed, 0 failed, 3 skipped. 0.78.0 (2026-11-01): the settings name the library's real sources and offer ElevenLabs only when connected; Freesound failures named, paced searches, one retry for slow or throttled ones; a new score fills its moods and empty effect slots from Freesound by itself. npm test 411, 408 passed, 0 failed, 3 skipped (Windows only); Playwright 18 checks on a scratch workspace.
- [ ] **P06f Fixes applied by the program, scene continuity that mends itself, Claude token transparency** (testing) - 0.23.1 (2026-10-09, owner review): editing-brain autoFix applies every critic finding with a safe operation when an edit is drafted and lists it (Editing Room, Room 08); new operations for same-move, graphic-short, transition overuse/variety and long unchanged stretches. Sk.continuity accepts place changes the words or notes go to; Sk.mend fixes the rest on Claude and free plans; old plans show notes by today's rules (demo plan: 6 warnings became 0, 4 shots redrawn by the review shown). Fast captions are one Room 08 item sent to the Voice Room (demo: 13 suggestions became 1). Plan and review answers get up to 32,000 output tokens; a review that runs out of room keeps the plan; jobs record read/answer/thinking (demo plan: answer about 4,700 of 14,297 output tokens, the rest thinking). Page banner and plain message when the program is not running; server logs stray errors instead of stopping. Tests: sketch, editing (autoFix), qc-review (grouping), scene (token split; streamed fake answers). Full suite 229/229.
- [ ] **P06g Stickman engine v3: text that fits, no empty openings, staged objects, living props, shadows, bigger characters** (testing) - 0.24.0 (2026-10-10): live test on the demo. Fresh Claude plan with the 0.23.1 rules: 37,537 tokens (read 22,341, answer about 6,400, thinking about 8,800); the continuity review answered every note (2 place jumps fixed, 3 real moves kept with reasons, 1 misquoted text fixed), 0 continuity warnings, nothing left for the program to mend. The first attempt lost 16,958 tokens because a 663-character summary failed the 600 limit; descriptive text is now trimmed. 17 shots drawn in 215 s; fresh edit (no automatic fixes needed on drawn shots; caption speed follows the demo voice); 1080p render with all 9 checks passing. Frame review of that render found text running off the frame under a focus zoom, lone icons on plain backdrops, still props, small characters and pink-tinted faces under the danger mood; engine v3 fixes them (re-render: all checks pass, the counter and the face stay in frame). Tests: sketch (near-miss effects, carry), scene (trim), drawn (browser). Full suite 230/230.
- [ ] **P06h Atelier engine: Claude designs shots from scratch (HyperFrames and OpenMontage method), redesign of one shot** (testing) - 0.25.0/0.25.1 (2026-10-10): live Claude runs on the demo. Atelier plan 19,006 tokens; 9 designed shots, 167,486 tokens (2 retries: one false alarm of the audit, fixed; one real). Two near-black openings failed the render check; each was redesigned alone (about 14k tokens) and the re-render passed all 9 checks. Stickman with two atelier shots, hand-drawn and motion-graphics plans rendered with all checks passing. 45,147 tokens with frame design off (the review moved six arrows and one heart onto their words and kept one storm layout). 18 shots drawn; render passed all 9 checks. Frame review: faces on the dark palette were dark, and a burst stayed behind while its counter moved to the top edge; fixed (light faces, effects follow what they were placed on, big words keep headroom); the re-render passed all 9 checks. Full suite 238/238. 0.70.0 (2026-10-29): shown as the Motion Graphics engine; finishes motion graphics, HTML render (cel anime) and Mix (each frame names its finish, one colour script); tests/atelier.test.js.
- [x] **P06i Story director: every engine in one long video (Story Mix), chapters, re-hooks and a measured mix** (done) - 0.26.0 (2026-10-10): live 8 min 26 s Story Mix video planned by real Claude: story director 18,138 tokens (12 chapters, 50 beats, 16 atelier), plan job 423,128 tokens, 17 designed shots 254,843 tokens, 24 undesigned shots drawn by Claude for 50,621 tokens; mix hand-drawn 32%, stickman 30%, motion 26%, atelier 12%, longest stretch 39 s. 720p render (demo setting) in 19 minutes, 8 min 26 s, 77 MB, all 9 checks passed (71 measured cuts, all planned). Full suite 244/244.
- [ ] **P06j World kit: every story builds its own world, cast, objects, places and costumes; physics and era checks; long narrations in sync** (testing) - 0.27.0 (2026-10-11): sync measured on the 8-minute GPS narration - before, 79 of 104 sentence starts off by more than 1 s (worst 6.2 s early); after, none, all 61 scene cuts within 0.1 s. Live director answer (17,740 tokens) built a stone-age world, cast and kit of 8 items, drawn correctly by the three engines. Full suite 250/250.
- [ ] **P06k Hand-drawn engine v2 (a hand draws and writes every scene) and HyperFrames tools in the edit: transition brain, active-word captions, voice-over carve** (testing) - 0.28.0 (2026-10-15): hand and handwriting checked in the browser and on a 12 s preview; all seven xfade transitions run on the installed FFmpeg; carve measured (speech band -8.4 dB, bass -3.1 dB, medium); npm test 254/254 passed.
- [ ] **P06l Stickman looks (whiteboard with the drawing hand, storybook, doodle) and the hand-drawn engine as an illustrated explainer, each with its own editing** (testing) - 0.29.0 (2026-10-15): 28.7 s preview of every look drawn by the program; hand track probed (draws, writes left to right, lifts, leaves); Style Library fields checked in the browser; npm test 258/258, then 41 related tests after the brief field. 0.31.0 (2026-10-16): Style Library one card per engine (looks are Stickman features); hand-drawn keyword, versus, head; a 36-second hand-drawn demo (our own food-truck script, free Windows demo voice): Claude planned it in the hand-drawn engine (58,477 tokens: designed truck, fryer and fuel pump, keywords, price tag, sticky note, callouts, VS comparisons, cartoon people), the program drew, edited and rendered it at 1080p; every render check passed except audio clipping (the raw demo voice, 0.16 dBTP, no narration finish). The first render found a bug: a drawing browser restarted after a stall failed with 'MOTION is not defined' (fixed in motion.js start(), with a test); the review of the first render made places faint line art, moods light and keywords keep off the edge on the hand-drawn engine. npm test 265/265 passed.
- [ ] **P06m Whiteboard animation (hand-drawn engine), the illustrated stickman look, every transition for every engine, a bigger drawing vocabulary, no hard-coded taste** (testing) - 0.32.0 (2026-10-16): 36 s whiteboard demo planned by Claude (58,340 tokens) with its own scene transitions, moods, camera and new faces; render QC passed except clipping of the free demo voice; same-place cut flash found in the demo and fixed; Style Library card and editor checked in the browser; npm test 272/272 passed.
- [ ] **P06n Paid pictures inside drawn shots: Claude illustrates the shots that deserve it, the hand traces them; the planner decides where; Room 04 upgrades one shot** (testing) - 0.33.0 (2026-10-16): 39.5 s 720p showcase - Claude chose 3 pictures, 2 more added with Room 04 'Paid picture', every whiteboard look one paid and one free; render QC passed; three program faults found by the demo and fixed (lost pictures on a stop, a plan discarded over its reservation, picture pacing); Room 04 checked in the browser; npm test 276/276 passed.
- [ ] **P06o Mix of an engine's looks (stickman, hand-drawn) and paid pictures in every engine, each in its own style** (testing) - 0.34.0 (2026-10-17): one picture checked in all five stickman looks and motion graphics; npm test 280/280 passed.
- [x] **P06p Motion engine v2: five designs or a mix, charts, timelines, networks and kinetic type, flat-design people** (done) - 0.35.0 (2026-10-17): designs and tools rendered and checked; a live Claude plan completed with designs chosen per scene; npm test 284/284 passed. The demo rendered (47.4 s, all QC checks passed); its review led to the 0.36 readability fixes.
- [ ] **P06q History cartoon look, real maps and crowds for every engine** (testing) - 0.36.0 (2026-10-17): look, maps (four finishes, date line) and crowds rendered and checked; map and crowd validation, free maps and drawing tests added.
- [ ] **P06r One engine per style, motion graphics as a layer, the Documentary engine; places of the past** (testing) - 0.37.0 (2026-10-18): engine scope, documentary looks, period places, backdrops and map fly-in rendered and checked; Style Library checked in the browser; npm test passed (see commit).
- [ ] **P06s Motion layer upgrade: word animations, textures, depth layers, map moves** (testing) - 0.38.0 (2026-10-18): every animation, texture, layer, entrance and map move rendered and checked; showcase reel rendered; tests added (sketch and drawn).
- [ ] **P06t Skills that reach the video (pack approval, planner/director/voice injection), measured motion, film looks, evidence tools** (testing) - 0.39.0 (2026-10-18): every evidence tool and all 14 film looks rendered and reviewed; pack approval and the Film look setting checked in a throwaway workspace; tests added (sketch, drawn, skills, scene, engines); npm test 297/297 passed.
- [ ] **P06u Engine audit (planner, free planner, live Claude plan) and the Cinematic engine (footage cut with film grammar, one grade per video, grain, cinema bars)** (testing) - 0.40.0 (2026-10-19): planner prompts read for every launch style and fixed; the free planner rendered for five looks and fixed; one live Claude documentary plan (34,333 tokens) rendered shot by shot and its readability bugs fixed in the engine; all 8 grades rendered with the pinned FFmpeg (bars, BT.709/TV tags, repeatable grain, frame-exact concat) and reviewed on a photo; tests added (render, engines, scene, sketch, style); npm test 301/301 passed.
- [ ] **P06v Word colour by role, natural media (pencil, crayon, watercolour), motion blur and cadence, installed fonts, caption looks, effect attacks, narration pace, shot matching; study of eight repositories** (testing) - 0.41.0 (2026-10-19): every change rendered and reviewed (poster in gold, natural media, motion blur, seven caption looks burned with FFmpeg); font detection matches the drawing browser (Inter and Source Serif 4 missing); tests added (drawn, sketch, fonts, captions, soundtrack, voice, skills); npm test 309/309 passed.
- [ ] **P06w Owner review of a test video: scene-building standard, lip sync, nightfall, narrator vs story character** (testing) - 0.52.0 (2026-10-21): the owner's 16-point review answered. The same script was planned by Claude twice (58,114 and 56,024 tokens). The second plan, with the new rules: story characters with roles, era armour, animated key words, nightfall, no lock/clock/calendar symbols for unnamed words, faces matching the words. Engine: lip sync on spoken words, nightfall indoors and outdoors. Fixes: the kit set dropped by continuity mend, viewer lines era-checked, captions stopped by word times past the narration. Free draft labelled test-only and improved. npm test (337 tests, 337 passing) passed.
- [ ] **P06x Timeline editor: every track shown, every drawn element editable, frame previews, typed commands turned into checked changes** (testing) - 0.54.0 (2026-10-22): tests/editing.test.js "full control (0.54)" (strict owner drawing checks, the render scope using the edit's drawing, frame previews of saved, unsaved and stock shots, reset to the board, a typed command answered by a stand-in AI with good and impossible steps, usage settled, apply, a non-answer, a stale revision, no AI); browser check on a scratch workspace with full-size screenshots (tracks, 46 drawing beats, the synced render, the inspector, an unsaved animation and colour change previewed and saved as r2, a proposal with Apply).
- [ ] **P06y Visual rules per look: pictures, places and objects made in the engine and style, one style key per video, an art director's check** (testing) - 0.56.0 (2026-10-22): visual-dna.js rules for every look; planner VISUAL RULES lines; paint and illustrator prompts by the rules; style key attached to later paintings; art director check with one repaint (tests in ai-team.test.js and scene.test.js). Live: the owner's rejected camp painted again under the classic Stickman rules as a flat cartoon, passed by the art director and drawn with a stick figure on top. 0.57.0: Wikimedia Commons as the licensed archive source (live search from the owner's PC through api.wikimedia.org: public-domain maps and paintings of the port of Mocha and a Viennese coffeehouse found), a footage look painted by ChatGPT, the REAL WORLD rule, 720p previews; tests in tests/wikimedia.test.js. 0.58.0: the faults of the documentary test fixed and redrawn from its plan (words measured as drawn, boxes that hold tags and stamps, charts that keep their size and show shares, the headband, name chips beside the head); tests/drawn.test.js "0.58 words fit as drawn".
- [x] **S02 YouTube craft engine: hooks, packaging, chapters, Shorts, outliers, retention and writing voice** (done) - Version 0.14 (2026-10-06): craft.js ports youtube-agent-skill's hook scorer (five properties, 0.6 mean + 0.4 weakest, 21 formulas), title/thumbnail pairing linter, chapter drafting (pauses, vocabulary shift, scene and paragraph breaks; 0:00, 3+, 10 s rules), outlier multiples over the channel median, a Shorts finder (20-55 s, complete opening, a turn, ends on a line) and a retention-CSV reader ending in one fix. Scores match the Python originals exactly on the same inputs. Families gain a writing voice: Hermes writes in it and never-used words block a candidate. Advice shows on drafts, chapters and Shorts in the Editing Room, multiples and title formulas in competitor scans. 31 new draft skills (youtube-agent-skill 14, HyperFrames 17). 9 craft tests plus room and competitor checks. 0.73.0 (2026-10-30): hook scores explain each number (why, words) and the panel says it reads only the title and hook line. Tests: npm test 396, 393 passed, 0 failed, 3 skipped (Windows only); Playwright 25 checks on a scratch workspace.
- [ ] **S03 Retention writing (skills from the owner's screenshots, retention check)** (testing) - 0.51.0 (2026-10-21): 16 retention-craft draft skills restated from the owner's screenshots (script skeleton, 3-6 points, best first, re-hook after point 2, points tied to the promise, cold open, escalating beats with cliffhangers, payoff to hook, specificity, hook/value/solution/CTA, one aligned CTA, retention breakdown, underserved niche, title-promise-differentiator, revenue beyond AdSense, viewer model); a pure advice-only retention check on every draft (intro, promise, specifics, pulling sections, re-hook, payoff, one late CTA); the viewer study travels into the family form. Tested in tests/retention.test.js and tests/skills.test.js. npm test (335 tests, 335 passing) passed.
- [ ] **S04 AI team: ChatGPT subscription beside Claude (Codex app), scripts written together, painted pictures** (testing) - 0.53.0 (2026-10-22): live on the owner's PC: Codex found in the Store package, signed in with ChatGPT, one text answer and one painted picture (1672x941, about 11k uncached tokens); a drawn shot rendered on the painted backdrop. Tests: tests/ai-team.test.js with a fake Codex (isolation, usage, errors, image copy, team roles, script duo with partner and revision failures, paint prompts) and the painted-plan test in tests/scene.test.js, which found two bugs (a plan with pictures crashing at the end, a backdrop and a picture of one shot sharing a reservation). Browser check of the setup dialog and the AI team card on a scratch workspace; the card's save button was broken and fixed. 0.73.0 (2026-10-30): Claude Code refusals show Claude Code's words and are nothing-used failures (no unknown usage, no paid attempt); the connection test asks every model in use and a sign-in refusal fails it; Content Studio 'Ask AI to write' uses the team (together or the one connected) and 'Add my script' reads TXT, PDF and DOCX. Tests: npm test 396, 393 passed, 0 failed, 3 skipped (Windows only); Playwright 25 checks on a scratch workspace. 0.74.0 (2026-10-31): clean CLI environment and stderr reasons; Claude Code from npm found; free status checks before each test; the program's own ChatGPT sign-in folder; Sign in to Claude (Claude Code's own login in a window, polled, tested); results and errors on their card. Tests: npm test 400, 397 passed, 0 failed, 3 skipped (Windows only); Playwright 15 checks on a scratch workspace.
- [ ] **P07 Captions & Localization Room** (testing) - Version 0.14 (2026-10-06): every new edit carries a caption track (captions.js): words timed inside the narration's measured sentence windows with clause pauses anchored at commas; phrases split into the fewest even captions (never ending on a weak word); 2 lines x 42 characters for long-form, rate-sized groups for Shorts; scarce inline emphasis on figures and negations. Burned in as the top ASS layer (bottom band on 16:9, above the Shorts buttons on 9:16, clearing for full-screen graphics), SRT download per edit revision, on/off as an owner change, caption QC in the critic. 7 caption tests plus render checks; full suite 181/181 on Node 24.18.1 with FFmpeg 8.1.2 and Edge 154. 0.15.1 (2026-10-08): owner caption corrections as the revisioned set-caption op (timing fixed, narration words kept for coverage QC and reset, *word* emphasis, critic nitpick) and a WebVTT download beside the SRT; full suite 192/192, browser check of correct/save/reset/download on a scratch workspace.
- [ ] **P08 Audio Room for licensed music, SFX and mix** (testing) - 0.15.0: narration-only Audio Room reuses immutable edit revisions and the pinned render queue. Original levels or two-pass loudness normalization, 48 kHz stereo WAV, encoded AAC loudness/true-peak/silence/layout/duration checks, checksum-verified downloads and named listening confirmation. Real FFmpeg regression tests and browser checks are recorded in BUILD-PROGRESS.md.
- [ ] **P09 Review & QC Room with video intelligence** (testing) - 0.16.0 (2026-10-08): Room 08 Review & QC. Renders add full decode, audio/video alignment, clipping (without a narration finish), a dense hook contact sheet and tile geometry; black/frozen/unplanned-cut checks keep time spans. review.js (pure) builds one timecoded issue list (render checks per moment, the critic, captions caption by caption with narration coverage) with repair links, a sentence-by-sentence aligned read with frame thumbnails, and blockers (out of date, changed files, failed or missing decode proof) that the verdict cannot accept. The style-proof verdict stays the only approval, now opened from Room 08. Failing fixtures: truncated and damaged MP4s fail the decode, a 0.5 s audio shift fails alignment; verdict invalidation tested. Full suite and browser checks recorded in BUILD-PROGRESS.md. 0.17.0: Claude frame scan (frame-scan.js): frames at every clip, graphic and hook half-second, contact sheets from the pinned FFmpeg, per-answer token reservation, kept answers, findings with frames and repair links in the review, optional named per-family automatic scan; after a completed scan the verdict may confirm flagged moments instead of a full watch. Videos of any length: targetMinutes 1-180 scales the script, job token limit, streamed answers, scene planning in parts, narration and render limits; a 25.5-minute synthetic edit rendered and reviewed with every check passing.
- [ ] **P10 Packaging Room** (testing) - 0.18.0 (2026-10-08): Room 09 Packaging. packaging.js (pure) validates packages, checks honest figures (digits or English words), YouTube limits, title/thumbnail craft, writing voice, disclosure and chapters, composes the description with chapters, AI note and visual credits, and builds the thumbnail ASS layer. packaging-room.js keeps immutable revisions, draws content-addressed 1280x720 thumbnails from the approved visuals with the pinned FFmpeg, drafts with Claude inside a token reservation and approves by name only for a Room 08-approved render; approvals go stale on a newer package, script or Room 08 change. Browser check on a scratch workspace: free start drew 3 thumbnails at 1280x720; the edit dialog saved r2; Room 08 approval by flagged moments; package approval refused until the phone-size confirmation. One real Claude draft (7,196 tokens) was rejected for an accent word not among its overlay words; the parser now drops such an accent instead, and the real draft was not repeated.
- [ ] **P11 Final render, recovery and primary master approval** (testing) - 0.42.0 (2026-10-20): Room 10. The final master renders only from the preview approved in Room 08 with its approved package, the same pinned FFmpeg build and renderer; YouTube upload preset (H.264 High, 1080p, AAC 384 kb/s stereo, fast start); checks for the upload format and a frame-by-frame match with the preview (SSIM); finished parts recorded with checksums so a stopped or failed master resumes from verified parts and gives a byte-identical file; immutable named approval that goes stale with the preview, the package or a newer master. Tested with real FFmpeg (tests/editing.test.js Room 10) and in the browser on a throwaway workspace (a 20-s 1080p master passed all 11 checks, similarity 0.978; approval refused without confirmations, recorded with them, shown out of date after a package change). npm test 310/310 passed.

### 04 · Optional configured-language editions

Reuse the visual master while preserving meaning, natural voice and scene timing.

- [ ] **L01 Scene translation and local packaging** (testing) - 0.43.0 (2026-10-20): Room 06 language editions. An edition starts only from an approved, current final master. Narration sentences, every word on screen (drawn shots and graphics) and the package are adapted per extra language by Claude on a click inside a token reservation (parts of 150 sentences, finished parts kept) or by the owner; checks for missing items, lost figures and sentences that take much longer to say; immutable revisions and named approvals that go stale when the main video's words change; unchanged items keep their wording. Tested in tests/localization.test.js and in the browser on a throwaway workspace (Spanish edition of a real 20-s master with a fixture answer). npm test 313/313 passed.
- [ ] **L02 Language narration and synchronization** (testing) - 0.44.0 (2026-10-20): edition narration and timing in Room 06. Each language gets its narrator (the main narrator's connection and rights with this language's voice and model, named language-rights confirmation); the approved words are narrated on a click through the Voice Room's own speaking and audio-check code, inside the family's shared monthly voice limit, at most 3 paid attempts, interrupted attempts need a confirmed retry; every scene of the approved edit is timed to the new voice from measured word times (scene changes within 0.25 s of their words, scenes that change length beyond the natural range named with the sentences to shorten); named approval that goes stale with new words, a new voice, a changed file or another master. Tested in tests/localization.test.js (stand-in ElevenLabs returning real FFmpeg audio with character timing) and in the browser on a throwaway 55-s master (narration 61.7 s, all audio checks passed, scene changes within 0.01 s, one long scene accepted at approval). npm test 315/315 passed.
- [ ] **L03 Independent edition approvals** (testing) - 0.45.0 (2026-10-20): each language edition renders its own 1080p video from the approved master's recipe on its approved narration, with every scene retimed to the new voice, its words on screen and in the graphics, captions on its voice, music and effects kept in their scenes, and the package thumbnail drawn again with its words; the render worker treats it like a master (upload format, checks, recovery from verified parts) and keeps it out of the preview and master lists; a named release decision per language goes stale with new words, a new narration or another master. Tested in tests/localization.test.js (pure retiming) and tests/editing.test.js (real-FFmpeg edition render from a real master, thumbnail, release rules), and in the browser on a throwaway 55-s master (Spanish edition 61.7 s, all 10 checks passed, Spanish captions on the frame, release refused then recorded). npm test 316/316 (the pure L03 retiming test, added after that run, passed on its own) passed.

### 05 · Controlled publishing

Publish the right approved version to the right channel without duplicates.

- [ ] **Y01 Private resumable upload and reconciliation** (testing) - 0.46.0 (2026-10-20): Room 11 Publishing. Per-channel Google sign-in (loopback, state, PKCE, offline access; pending until the owner confirms the returned channel by name; refresh token encrypted; replaced connections revoked; refused renewal pauses the channel), and private resumable upload of the approved master or released edition (durable record, session saved before the first byte, every confirmed chunk recorded, lost answers resolved by asking the session, resume after a stop, reconciliation against the channel before any second copy, processing checks, YouTube upload bucket and unit quota). Tested in tests/publishing.test.js against a stand-in Google, and in the browser on a throwaway workspace (sign-in return page, confirmation, a 44-MB master uploaded privately with live progress and processed; nothing was sent to Google). npm test 320/320 passed.
- [ ] **Y02 Attach approved thumbnails/captions and schedule** (testing) - 0.47.0 (2026-10-20): after processing, the approved thumbnail and the edit's captions are attached by themselves once each, a failed one retried alone (a lost caption answer is looked up first, so no duplicate track); the owner schedules the time the private video goes public in a chosen time zone (daylight saving and clock-change gaps handled), with every attachment done or waived by name and the audience settings and YouTube's API audit confirmed; the update sends every other setting back unchanged; the schedule can be cancelled; after the time the program observes public or kept private. Tested in tests/publishing.test.js against a stand-in YouTube, and in the browser on a throwaway workspace (attachments added, schedule refused without the audit confirmation, scheduled for 20:00 Karachi = 15:00 UTC, cancelled). npm test 319/321; the 2 failures were footer-text checks, fixed and rerun (control-room.test.js 29/29) passed.
- [ ] **Y03 Rules-based unattended operation** (testing) - 0.48.0 (2026-10-21): per-family publishing rules (windows, time zone, lead time, caps, made for kids, category; immutable revisions); the blueprint's gate measured from the family's own records (10 consecutive published videos with today's niche, voice and style and no reported error, a recovered upload, no unknown charge, no access issue); unattended mode only when the gate passes now, switched on by name; the autopilot queues approved videos, attaches and schedules them into the next free window, and never retries, waives or pays; portfolio and family pauses hold everything new; every exception becomes an alert; reported factual/rights/language/destination errors and recipe changes send the family back to review. Tested in tests/publishing.test.js (stand-in YouTube) and in the browser on a throwaway workspace (locked gate with real numbers, rules saved, pauses, a reported error with its alert). npm test 322/322 passed.

### 06 · Learning and portfolio scale

Use actual owner evidence and measured capacity to reach 10-15 families.

- [ ] **A01 Authorized analytics and experiments** (planned) - Verify supported owner reports, measurement windows and approved derived-data use; show unavailable values honestly.
- [ ] **A02 Backup/restore and production reliability** (testing) - 0.55.0 (2026-10-22): backup.js with tests/backup.test.js (4 tests): consistent database snapshots and work files stored once by SHA-256, changed-only copies, damage found by the check, a restore done at the next start with the replaced database and files set aside and newer files kept, a changed backup refused at start without touching anything, a full drive refused, automatic backups waiting for renders and pruned to the setting, settings checks, the whole program over HTTP, renders refused below 2 GB free. Browser check on a scratch workspace (58 files backed up and checked, restore confirmation). Existing reliability: no automatic provider retries, interrupted jobs marked at start, render and upload recovery.
- [ ] **A03 Sustained scale and growth validation** (testing) - 0.59.0 (2026-10-23): operations.js and the Operations page (docs/OPERATIONS.md); tests/operations.test.js (window, outcomes, latest problems, render capacity by preset, tokens with unknown charges apart, paid cents and data units per family, language review load, channel days since the first public video, the report served on the real tables). Run on the 0.57 documentary workspace: 19 jobs finished well, 3 ChatGPT paintings with unknown charges, 720p at about 12.5 minutes of video per hour of rendering. 0.79.0 (2026-11-02): the tiles are buttons; Running now lists the running work with its family and last change. npm test 412, 409 passed, 0 failed, 3 skipped (Windows only); Playwright 10 checks on a scratch workspace.

<!-- CHECKLIST:END -->

## Implementation log

### 2026-12-05 - 0.120.0: a used-up Gemini allowance waits for the next hour

Owner report 2026-12-05 with a screenshot: many competitor watches showed "Blocked by data cap" with "The Gemini allowance (20 videos an hour) is used up. Wait for the next hour or raise it under Data caps, then press Retry."

- **Why it ran out**: the allowance is this program's own cap (Data caps, default 20 watches per UTC hour) and counts every watch Gemini started, also those that failed or dropped. Before 0.119 every dropped watch was run again by the automatic retry, each run a new unit, so a few drops used the hour.
- **Why every video was blocked**: once the cap was reached, the watcher took the next video, found no room and marked it blocked, then the next, and so on; each needed a Retry after the hour.
- **The fix** (`video-watch.js`): over the cap the video stays queued with a note (how many started this hour, the cap, when it goes on) and Gemini's queue waits; it is checked again every minute, so it goes on at the next hour or as soon as the cap is raised. Watches by frames are not held. A watch Gemini already started (kept id) takes no new unit when its answer is collected, and a restart keeps that unit counted instead of releasing it. At the next start, videos an older version blocked go back in the queue (nothing of them was sent). The page shows the waiting reason at the top of the progress box.
- **Tests**: tests/video-watch.test.js: the main watcher test now expects a queued video with the note, a hold of at most a minute, older blocked rows back in the queue at start and the watch going on once the cap is raised; the 0.119 resume test checks one unit for a collected answer and one unit kept after a restart. Browser check of Competitors step 3 with a patched state (the note in the progress box, waiting badges).
- **Not tested**: a live hour boundary on the owner's PC; the note's time is the PC's local time of the next UTC hour.

### 2026-12-05 - 0.119.0: competitor watches that survive a dropped connection, with real states, progress and causes

Owner report 2026-12-05 with three screenshots of Competitors step 3: titles they did not choose showed "watched"; "Watch 15 with Gemini" could be pressed again while those videos were queued; three watches failed with "Gemini could not be reached from this PC. UND_ERR_SOCKET: other side closed" and the rest would fail the same way; nothing showed what was happening, done or waiting; every error read the same.

- **"Watched" on titles not watched**: `candidates` counted a video as watched when it was only queued or being watched. Each video now carries its real state from its newest watch, and the page says "waiting to be watched", "being watched now", "watched" or "not watched: reason below".
- **The button**: it counted every ticked video, queued ones too. It now reads "Watching N…" and is off while this channel's queue runs (the server refuses a second batch too, 409), and otherwise counts only new videos; waiting and running videos cannot be ticked.
- **"Other side closed"**: the program held one request open while Gemini watched a whole 25-40 minute video; that idle connection was closed on the way (by Google, a VPN or the network), and the program's retry ran the whole watch again. Gemini now watches in the background (Google's background execution): one short request starts the watch and returns its id, and the program asks how it is going every 5 s; a dropped check is simply asked again (12 in a row allowed) while Gemini keeps watching. The id is saved, so a Retry or a restart collects Gemini's answer instead of watching the video twice. Videos are still watched one at a time; one failure never stops the next.
- **Real causes**: connection failures say what happened (the other side closed it, a reset, Google too slow to answer, the address not found, refused, an untrusted certificate) with how long it ran and the raw code, and "dropped" is told apart from "could not be reached"; a failed watch shows Google's own code and message.
- **Progress**: "Watched videos" opens with a box: watched, being watched now, waiting and failed counts with a bar, the running video with its live steps ("Gemini is watching: 4 min 05 s so far, checked every 5 s") and the next in line. Rows named "Video <id>" show the title the page lists.
- **Tests**: tests/video-watch.test.js: two 0.119 tests (background watch with dropped checks, error words per code, failed interaction mapping, too many drops keep the id; a Retry collects without a second POST, a restart requeues), and the main watcher test checks states, pre-ticks and the 409. Browser check of the step 3 card with a patched state (badges, disabled ticks, "Watching 3…" off, progress box, real error), no page errors.
- **Not tested**: a live Gemini background watch (Google's background execution is documented for standard models; the request shape follows the docs and the 0.107 answer parser); the exact moment a VPN or router closes idle connections.

### 2026-12-05 - 0.118.0: every video its own edit, and Gemini watches that survive "high demand"

Owner report 2026-12-05 with a screenshot: every competitor video watch failed with HTTP 503 ("This model is currently experiencing high demand") on gemini-3.7-flash, and the program kept using the same model; "will it see all videos at once or one by one?"; check that the engines, editing, music and every room adopt the competitor lessons and the ticked subjects; no template edits: every script its own edit, music, effects and transitions, the program suggesting the editing that fits and the owner choosing.

- **Why every watch failed**: the watcher takes one video at a time (by design, `claim` refuses while one runs), and each one failed straight away on Google's 503 with no second try and no other model, so the whole queue failed in turn. Nothing was charged.
- **The fix** (`gemini.js` `watch`, `lowerModels`; `video-watch.js`): a busy answer (5xx or 429) is asked again once after 15 s, then up to three lower models the key itself lists take over (two older flash models, then the best lighter one); a refusal of the video itself is never passed on. When every model is busy the video goes back to the queue, nothing used, and the whole queue waits 5 minutes and goes on by itself (four times, without using the owner's Retry attempts). The model that really watched is recorded with a note. The style match on the channel page uses the same path.
- **Lessons in every room** (audit): the script, voice direction, Muse voice, voice match, AI music score, editor and free editing brain already had them. Added: the storyboard planner now also gets the editing lessons, the story director gets the lessons and the video's edit (`WATCHED_LINE`), and packaging gets the packaging lessons.
- **Every video its own edit** (`video-style.js`, table `video_styles`): Room 04 "Editing for this video". Claude or ChatGPT reads the approved script, niche, competitor lessons (editing, sound, storyboard) and the channel's last three videos (`recent`: style, design, transitions, music moods) and suggests one of the channel's approved styles with how its scenes are made and a brief (music, moods, pace, energy, transitions, picture effects, sound, captions, what differs from the last videos, a better unbuilt engine if any); the `editing.plan` skills direct it. The owner keeps the channel's style, uses the suggestion or picks another approved style; only that video changes. `SceneRoom.inputs` uses the video's style (a built storyboard goes out of date and says why), so the storyboard, drawings, edit and render follow it; the planner and director get `videoEdit` and, for designed videos, `channelRecent` with the NOT A TEMPLATE line; the free and AI music scores use the video's moods; the editor and the free editing brain take its transitions and energy first.
- Tests: `npm run check`; full `npm test`; tests/video-watch.test.js (busy retry, lower models, the queue hold, nothing charged, lessons wiring) and tests/video-style.test.js (suggestion read and refused, choice, storyboard style, editing lessons, music line); a browser check of the Room 04 card (suggestion shown, "Use the suggestion" saved, no console errors). Fixed a dated test: the Niche Factory fixture's uploads were fixed to September 2026 and two fell outside the 90-day window on 5 December; they are now dated from today.
- Not tested: a live Gemini 503 and the real model list of the owner's key; a live suggestion from Claude or ChatGPT; publishing's unattended gate still counts the channel's style as the recipe, not a video's own.

### 2026-11-23 - 0.117.0: the repo audit, every point fixed and tested

Owner request 2026-11-23: check and fix every point of the audit and test each one.

- **1. Competitor lessons never reached the rooms** (`server.js`): `store.competitorLessons` was set after a `return` and never ran; 0.114's lessons per room and 0.116's Muse voice lessons were dead in the running program. Moved to its own line; tests/control-room.test.js starts the app with `createApp`, adds a watched study and checks the lessons come back.
- **2. Heavy status check** (`skills.js`): latest and approved revisions go as numbers (their text is already in `revisions`), and the reach count is kept until a skill changes. Measured on the test database: 5.6 MB in 0.43 s a poll became 2.3 MB in 0.14 s. The Skills page looks the revisions up once per state (`skillsAll`); tests/skills.test.js checks both.
- **3. Byte ranges copied four times** (`server.js`): the voice-audition, render and edition-narration routes call `sendMedia`; the HTTP test asks for the last 1,000 bytes (refused before, 206 now), an end past the file (trimmed) and a start past it (416).
- **4 and 5. Downloads**: one `readBounded` in `intel-sources.js` replaces five copies and reads the Fish sample only up to 8 MB (it read the whole file first); a test feeds an endless answer and checks the reader stops within a few pieces. The sixth "copy" in `visual-sources.js` streams to disk while hashing, so it stays.
- **6. Style studies one at a time** (`style-study.js`); tests/study.test.js runs two at once and fails without the guard.
- Tests: `npm run check`; full `npm test`; the new checks above; a browser check of the Skills page (671 skills, their text in Browse all, the reach table).
- Not tested: the owner's real database (the timings are from the test database), real Fish Audio samples.

### 2026-11-23 - 0.116.0: Muse in every engine, its voice only in a Muse-made video, and the 0.115 review fixed

Owner message 2026-11-23: fix all the review's issues; Muse's voice only for a video made from Muse; Muse led in detail on scenes and voice from what the competitors teach, through skills; the connected narrator when Muse is not used; "use Muse" an option of every engine, the program choosing where Muse serves and where the engine carries on.

- **Every engine**: Muse Off / "With this engine" in the channel style window for every engine ("Every shot" for Cinematic and Documentary); the planner keeps Muse shots in drawing engines and gets the WHERE MUSE line.
- **Voice**: Muse speaks by default only in a video made from Muse clips (the owner may pick the narrator or ambience); a mixed video keeps the connected narrator. A speaking shot is led by its timed words, the narrator voice, the line's delivery, the voice skills and the competitors' narration lessons.
- **Review fixes**: only clips made to speak replace the narrator; slowed clips keep lip sync (`atempo`); Fish model set by "Use this voice"; words timed, not shared by length; a failed voice search is repeated without the AI; no "1 pace"; unused code removed.
- Tests: `npm run check`; full `npm test`; tests/voice-match.test.js (Muse sound rule, the style refusal, every engine keeps its Muse shots and is told where, the voice lines, the slowed clip's graph, clips made to speak, the kept description and Search again) and tests/scene.test.js (a Muse-made video's direction with its timed words and the competitors' lessons; a Stickman style with Muse plans); a browser check of the style window.
- Not tested: a real speaking Muse clip, a Muse clip rendered inside a drawn or designed engine end to end, a real Fish Audio key, the owner's planner choosing Muse shots with a real AI.

### 2026-11-23 - 0.115.0: who speaks over a Muse clip, and a narrator like the competitors' from Fish Audio

Owner message 2026-11-23: when Muse is used the program should use Muse's voice-over, with the program doing the editing, effects and music; there should be an option for Muse's voice or the connected narrator's; with Fish Audio connected the program should read the competitors' voice and ask Fish for a matching voice, and lead Muse's voice when it generates.

- **Muse sound**: what Muse can do was checked (sound in every clip, speech from the prompt, no voice choice or reference audio, a voice that changes per clip). The style chooses `museSound` narrator | ambience | muse; with muse each shot's direction carries its own words, the narrator voice in words (the chosen Fish voice, the profile's voice design and delivery) and the line's delivery; converted clips keep their audio; the edit's `clipSound` mutes the narration over speaking clips (or lays ambience under it) in the render and the live player; editions drop it.
- **Fish Audio casting**: the Voice Room's "Find a voice like your competitors'" describes the voice from the watched competitor studies (Claude, ChatGPT or free from the studies) and searches Fish Audio's voice library (licensed voices first, in the channel's language), lists voices with their samples, and "Use this voice" fills the narrator profile. A competitor's voice is never cloned.
- Tests: `npm run check`; full `npm test`; tests/voice-match.test.js (Muse words, voice and delivery lines; clip sound settings; the mix graph; a real FFmpeg mix where the narration drops over a speaking clip and comes back; Fish voices read safely, ranked, searched with the key in the header and licensed only by default, samples only from Fish's hosts, the pick remembered and leading Muse; the AI description inside the reservation; the edit's clip sound); browser checks of the Voice Room card and the style window's "Voice over the Muse clips".
- Not tested: a real Fish Audio key, a real Muse clip that speaks, how Muse's voice sounds across clips.

### 2026-11-20 - 0.114.0: retries that learn, competitor lessons in every room, and editable picture effects

Owner message 2026-11-20 (an Editing Room screenshot): does a retry use the skills again or the same ones; it should look for more skills and ask the models what the owner did not like; where the real code is (main or the claude branch); PowerShell steps for another PC; was "0.113: tests, docs, release" done; what the Effects row is and why it cannot be changed; no "edit with GPT or Claude"; the editing is too basic; the competitor scan should lead each room by what was selected for each competitor.

- **Retries**: skills rotate for every job of the same video and task (`tried` from `skill_usage`); the owner's reason joins the request and finds skills; `Direct.retryText` tells the model the earlier attempt and the owner's words and asks it to name what was weak before doing better (script, voice direction, music, storyboard, editor); windows ask "What should be better ...?"; a new script version is a new job.
- **Competitor lessons per room**: `W.processLessons` gives each room its subjects from the watched competitor studies; the writer, storyboard, voice, music and editor read them with `WATCHED_LINE`; the free editing brain uses their transitions and rhythm.
- **Editing Room**: "Picture effects" row, effects changed or removed in the inspector, "Add a picture effect", "Edit again with Claude / ChatGPT" on the current edit with the owner's reason.
- 0.113's "tests, docs, release" was done (PR 62 merged on 2026-11-20).
- Tests: `npm run check`; full `npm test`; tests/skills.test.js (rotation per video, retry line in the instructions only), tests/edit-fx.test.js (one effect removed by its moment, brisk competitors earn more effects, process lessons), tests/editing.test.js (competitors' transitions first and named; Edit again on the current revision with the reason and the earlier attempt); a browser check of the Editing Room (Edit again buttons and window, Picture effects row, an effect changed from the inspector).
- Not tested: real Claude or ChatGPT answers to a retry (fakes stand in), a channel with real watched competitor studies end to end, the new windows on a phone-width screen.

### 2026-11-20 - 0.113.0: Muse four at a time, the redraw card's real state, and the security review

Owner message 2026-11-20 (two screenshots): make Muse clips in parallel; "Muse can make videos up to 1 hour"; the redraw card says "Not started" while its shots are being drawn and two processes are shown; is the program end-to-end encrypted, can one user reach another's program; and 48 points to check and fix.

- **Muse in parallel**: up to four clips are made at once (`MUSE_LANES`); a busy answer from Muse before a job started puts the clip back in the queue and holds every lane until Muse's own retry time (at most 6 tries); reference pictures are uploaded once for all lanes and a 503 upload is asked once more after 5 s.
- **Muse length checked**: one Muse generation is about 10 s (useapi.net's docs, reviews and Meta's own preview say 10-15 s, with no length setting); nothing credible shows one-hour single clips. Long videos come from many shots, which is how the program builds them.
- **Room 04**: the redraw card's label comes from its shots' jobs (Drawing N now, paused, drawn, stopped, still waiting) and explains that the waiting designed shots are sent when the running job ends. A running job shows once, in its live box with its line, instead of also as a row below (the "two processes").
- **Security** (docs/SECURITY.md, every point with its status): COOP, CORP and Permissions-Policy headers; `__proto__` keys dropped from request bodies; the Claude sign-in window refuses unsafe path characters; Stop closes connections and the database and exits within 15 s; the page reloads after an update.
- Tests: `npm run check`; full `npm test`; tests/scene.test.js (two Muse clips at once, a busy answer re-queued and held), tests/control-room.test.js (the new headers); a browser check of Room 04 and a Stop of the server with an open connection.
- Not tested: a real useapi.net account with four clips at once (how many Muse itself allows at the same time is not documented; the busy hold covers it), a screen reader, the shutdown on Windows (Stop Control Room ends the process itself).

### 2026-11-18 - 0.112.0: Muse connected to the program, and competitor learning that keeps each channel's directions its own

Owner message 2026-11-18: "I am not asking for the API, I am asking for the subscription: as Claude and GPT are connected, I have the same Muse subscription and want it connected; I checked that the Muse subscription can be connected to Claude." The skills of visual direction, editing and music, and the connected models, must lead Muse on each scene. Competitor reading goes straight into that channel family's directions; when the program finds something new it makes a skill; reading another family's competitors never overrides the first family's directions, but skills are shared by every channel ("mark this point"). Check and fix anything missing or wrong in the Muse build.

- **What "connected to Claude" was**: useapi.net's Muse connector, an independent service that runs Muse on the owner's own account (Meta still has no Muse video API). By the owner's choice the program now uses it directly: the owner adds the muse.ai account on useapi.net and gives the program only the useapi.net token (stored encrypted, never the Meta password), confirming that useapi.net is not Meta and that Meta could limit automated use.
- **The program makes the clips**: "Make it with Muse" per shot and "Make all with Muse" in Room 04 (approved plan): the direction written by the storyboard's AI with the owner's skills, the channel's reference character picture uploaded and named in the prompt, the job started, followed and downloaded, then checked, kept, disclosed and selected. A job already started is followed again on Retry, never made twice; a used-up weekly allowance is a hold with Muse's own words. Muse runs in its own lane, so drawings and searches never wait.
- **Fixes to the 0.111 Muse build**: the "planned for another source" tick now exists in the shot window; AI-video shots are planned at 10 s or less; clips that are not H.264 MP4 are converted so the live player and the render read them alike; the grade is told in words; the owner's picture skills reach every Muse direction as craft lines and are recorded per job.
- **Competitor learning**: a channel's watched-video studies and its approved roadmap's plan go straight into its own jobs (never another channel's). Approving a roadmap still pins its steps to that channel only; now every technique the shared library does not have yet becomes an approved shared skill any channel uses where it fits (a technique already known, or learned by another channel first, adds nothing).

Tests: `npm run check` passes; `npm test` 502 tests, 499 pass, 0 fail, 3 skipped (two Windows DPAPI checks and the Windows fonts check), with a scene-room test that makes a clip through a fake useapi.net (token only in its header, references, async job, poll, download, keep and select; an allowance refusal held), the Muse client's refusals and job reading, the skills craft line, and the shared-skill tests (novelty, no double learning, never pinned, the channel's own steps pinned only to it). Browser (throwaway server, a Muse style with a free storyboard): Connections offers "Meta Muse video (your Muse account, through useapi.net)" with "useapi.net API token" and the confirmation naming the risk; Room 04's Batch sourcing counts the Muse shots waiting and opens the next; the shot window shows the direction (with the program's lines), the upload and, without a tested Muse connection, how to connect it; no page errors. Not tested: a real useapi.net account and Muse clip, the exact answer of useapi.net's account list (undocumented), a full render of Muse clips.

### 2026-11-18 - 0.111.0: AI video from Meta Muse, directed by the program

Owner request 2026-11-18: connect the owner's Meta Muse subscription so the program makes AI videos directed by the program and its skills: the program decides each scene's detail and direction, Muse delivers the scenes, the program assembles, edits, scores and adds the sound, with fewer scenes generated again.

- **What Meta offers** (checked 2026-11-18): Muse Video was previewed on 7 July 2026 ("coming soon"); Meta's developer API has Muse Spark and Muse Image, not video. A third party can drive muse.ai only with the owner's Meta password; that is not built (MUSE-AI-VIDEO.md).
- **The program directs, the owner generates**: the channel style window's "AI video clips (Meta Muse)" (Cinematic and Documentary engines: off, some shots, every shot); the storyboard writes each AI-video shot as one continuous director's shot of at most 10 s with the owner's reference character; Room 04 writes the full direction for Muse (character "exactly as in the attached reference", world, camera, light, continuity, length and shape, what to avoid) with the pictures to attach and Copy; the clip is uploaded to its shot, checked (720p or more; shorter or another shape noted), kept as disclosed synthetic video with the direction it was made from, and selected.
- **The program finishes it**: approval, the Editing Room (the engine's grammar, effects by feeling), narration, music and sound effects, captions, review, packaging (credits name Meta Muse) and the master as for any footage. Muse's own sound is dropped.

Tests: `npm run check` passes; `npm test` 498 tests, 495 pass, 0 fail, 3 skipped (two Windows DPAPI checks and the Windows fonts check), with muse.test.js (direction and clip checks) and a scene-room test that plans Muse shots, writes a direction and uploads real FFmpeg clips (a 320x180 clip and a wrong file type refused, a 1280x720 clip kept as a synthetic, disclosed, selected video). Browser (throwaway server, a style switched to Muse and a free storyboard): Batch sourcing shows "3 of 3 Muse shots waiting for a clip"; the shot window shows the direction, Copy and Upload; a 6 s 1280x720 clip uploads, is selected and is noted as shorter than its 7.9 s shot and cropped for the Shorts frame; the style window shows the Muse option; no page errors. Not tested: a real Muse clip, a full render of Muse clips, a Claude storyboard with the AI-video line.

### 2026-11-18 - 0.110.0: the channel brain

Owner request 2026-11-18, read line by line (a survival niche: survivors in different situations, titles such as "Six Survivors. One Damaged Raft. No Land in Sight", "Fifteen Days From Safety. Five Days of Food.", "Trapped in Alaska for 30 Days. Your Food Will Last Ten.", and a character sheet of the survivor who lives through every video; competitors use stick figures and zombies): an idea the owner gives must be taken strongly by both writers with the skills; a place to define the niche (what it is about and what it does); reference pictures with how each is used; files (PDF, text) that the models read to understand the niche and the owner's wants; attach an existing idea when creating a script or a channel; a video link whose style is adopted by choosing the best engine automatically; the program learning from competitors and remembering, thinking of new ideas and techniques with the models, asking them anything at any time to make the channel outclass its competitors; and Meta's Muse for AI video (0.111).

- **Channel brain** on the channel page and its setup road (CHANNEL-BRAIN.md): niche brief, files, reference pictures with role and usage (described once by Claude or ChatGPT on a click), all read to text or checked on this PC.
- **Your idea** on every draft (`idea`, up to 8,000 characters) and idea files in the draft window: the writers build the title, angle, hook and story on it and keep every point; the second writer flags what the draft dropped.
- **Every job reads the brain**: the writers, the story director and shot planner (the owner's character cast by its picture id), ChatGPT's paintings (the owner's picture attached to every painting of that character) and the editor.
- **Creative director**: ask anything with Claude, ChatGPT or both (ChatGPT challenges Claude's answer); keep lessons in the channel's memory; a playbook of how the channel stands out that, approved by name, leads the channel's script, storyboard, editing, sound and packaging jobs as pinned skills. It reads the approved competitor roadmap and the watched-video studies of 0.107.
- **Adopt a video's style**: Gemini watches a YouTube link (no download) and names the engine, look, picture type and scene mode that fit; "Use the engine" opens the channel's style window with them ticked for the owner to approve.

Tests: `npm run check` passes; `npm test` 495 tests, 492 pass, 0 fail, 3 skipped (two Windows DPAPI checks and the Windows fonts check), with the new channel-brain tests (the brief, files and pictures, the description, the context in the writer, planner cast and painting prompt, both AIs answering with a challenge, memory, the playbook pinned and unpinned, the Gemini style match). Browser (throwaway server on a copy of the test workspace): the channel page shows the Channel brain step and section; the brief saves and shows; a reference picture uploads and shows its thumbnail; a text file is read (26 words); the draft window saves an idea and an idea file, shown on the draft's "Your idea" fold; the style window opens on the Documentary engine with Painted and Natural ticked for a match; no page errors. Not tested: real Claude, ChatGPT or Gemini answers (fakes only), a real Codex painting with the owner's picture attached, a PDF or Word file in the browser.

### 2026-11-12 - 0.109.0: the proposal stays, redraws marked on the storyboard, and effects by engine and feeling

Owner review 2026-11-12 with a screenshot: Claude's proposal did not show under the timeline though a second Ask said one was waiting; Claude's or ChatGPT's scene changes should show in the storyboard of Room 04 with build-with buttons; "each engine and each style must have its own editing style": the stickman and anime videos got the same plain edit that "overrides the emotions" and misses the editing tricks that make a video engaging.

- **The vanishing proposal** was a 0.108 bug in the page: it dropped a new proposal because its copy of the state was older than the answer. Fixed (keep unless the state names another request, refresh after every answer or refusal, refresh while a request runs, clear a dead proposal on Apply); a browser check reproduces the old behaviour and passes with the fix.
- **Room 04** marks every shot the editor asked to redraw on the storyboard, with the ask and a jump to the Redraw with ChatGPT / Claude card, and counts them in the heading.
- **Effects over the shots** (`edit-fx.js`): push, punch, shake, flash, impact frame, glitch, colour mood, vignette, letterbox, drawn by FFmpeg in each clip's segment (proved on a test clip, BT.709 TV range kept) and by the live player.
- **Each engine's editing grammar**: Stickman, Whiteboard, Documentary, Motion graphics, Anime (HTML render), Paper collage, Pixel art and Cinematic each weight the effects differently, cap them and prefer their own transitions; every clip edits by its own grammar.
- **Feeling first**: a fresh draft places effects on the words that land (hits, reveals, numbers, ideas, technology) and by the narrator's emotion and energy (colour mood and vignette for sorrow, tension or memory; letterbox for the turn; slow pushes on held shots).
- **The AI editor** gets the effects, the grammar and each clip's feeling, with `add-fx` and `remove-fx`; "Add effects by feeling (program, free)" adds them to a current edit as one revision.

Tests: `npm run check` passes; `npm test` 491 tests, 488 pass, 0 fail, 3 skipped (two Windows DPAPI checks and the Windows fonts check). Browser (throwaway server on a copy of the test workspace): a proposal arriving after the page's last refresh stays under the timeline and holds the buttons (the 0.108 page loses it, reproduced); Room 04's board marks three asked shots, the heading counts them and the jump stays on the page; Add effects placed two punch-ins on spoken numbers, shown in the Effects row and the inspector; the live player's frame changes at the punch; no page errors. Not tested: a real Claude or ChatGPT polish using the effects; a full render of a real video with effects on the owner's PC (the filters were rendered on test clips here); how the effects feel on a real anime or stickman video (taste needs the owner's eyes).

### 2026-11-11 - 0.108.0: revisions that open, one editing task at a time, redraws you choose, scenes all painted, mixed or free

Owner review 2026-11-11 with five screenshots, "focus on these so that these fixes should not create other issues": (1) the revision record is great but cannot be opened to see what was asked and answered; (2) Ask Claude, Ask ChatGPT and both Polish buttons can start tasks on top of each other: one task at a time; (3) most important: asking the editor for changes made the program draw scenes again by itself, which failed ("Claude returned no drawings ... Scenes S02-S21 were too long to review in one answer"); the changes should be listed, the owner goes to the room to confirm, and Room 04 offers Redraw with ChatGPT and Redraw with Claude for only those shots; (4) why a flat vector picture ("ONE GAUNTLET") next to a painting ("FIRST TARGET"), and options to make the scenes totally paid, a 60/40 mix, or free by the program; (5) no skill may make the models deliver lower quality.

- **Revisions open** (EDITING-ROOM.md 0.108): every Ask, Polish and Edit with is kept in `edit_commands` with the ask, the answer, the proposed and refused changes and the tokens; each revision row folds open to that story. A waiting proposal survives a reload; one on an older revision goes out of date.
- **One task at a time**: `assertIdle` refuses a second request (also a fresh draft) while one runs or a proposal waits; the page greys the buttons and names the task holding them; Discard frees them.
- **Redraws wait for you**: Apply never draws. Redraw-shot changes become a request in Room 04 (one per video, newer asks replace older ones for the same shot) with Redraw with ChatGPT (painted pictures), Redraw with Claude (vector pictures) and Set aside; only the named shots are drawn (drawn shots 20 a press, designed shots redesigned).
- **The failed redraw**: the continuity check sent neighbours with their vector pictures' path data, so six scenes never fitted one answer. Context neighbours now go lean and a stretch is halved until it fits (`leanSketch`, `splitSlices`).
- **The flat picture**: "ONE GAUNTLET" was a Motion Graphics designed shot (HTML and SVG written by the AI, vector by nature); "FIRST TARGET" was a ChatGPT painting; some planned paintings on that storyboard fell back to vector before 0.106. **How the scenes are made** is now asked for every storyboard: All painted (every shot a ChatGPT painting with the motion layer over it, nothing free; a failed painting holds the nearest painting), Mix (about 60% painted, 40% the engine's own) or Made by the program (no paintings). Skills direct every painting as before.
- **Skills** (SKILLS-ENGINE.md 0.108): `qualityRisk` keeps any skill that says to save cost, keep drawings basic, use fewer pictures, skip a check or settle for good enough out of every job; eight built-in skills and three look moods were rewritten; a test fails if any built-in skill is flagged. Choosing skills by fit and need per request (0.97) is unchanged.

Tests: `npm run check` passes; `npm test` 486 tests, 483 pass, 0 fail, 3 skipped (two Windows DPAPI checks and the Windows fonts check). Browser (throwaway server on a copy of the test workspace): a revision opens to its ask, answer and changes; with a proposal waiting the Ask and Polish buttons are disabled and say why; Room 04 shows the editor's redraw card with Redraw with Claude, Redraw with ChatGPT and Set aside; the storyboard window shows "How the scenes are made" with its three choices; Room 04 fits a 390 px phone; no page errors. Not tested: a real Claude or ChatGPT redraw from the card, a real all-painted storyboard (cost and time of painting every shot), ChatGPT's picture allowance on such a storyboard.

### 2026-11-11 - 0.107.0: the program watches competitor videos and the roadmap leads the models

Owner request 2026-11-11: "analyze https://github.com/bradautomates/claude-video deeply and take out the brain of the repo and add that into program vision brain": the program should watch competitor videos and see their visuals, write complete documents per video on each process the owner ticked about that channel, let the owner choose how many videos it watches per channel, and build a detailed roadmap that leads the models to make our video like the competitor's or better, adding any point the owner missed. Asked how the program may see a YouTube video, the owner chose "Gemini + my files".

- **Why not yt-dlp**: the program is a YouTube API client (the owner's API project and upload sign-in). Google's API policies forbid API clients downloading YouTube content, so building claude-video's downloader in would risk the owner's upload access. Gemini watches from the link; a video the owner saved is read from their own file.
- **Gemini** (`gemini.js`, from claude-video's engine at the same pin): the interactions API with the video's link (agentic processing), the Files API for a saved file (deleted after the answer), named failures with the key scrubbed; connection `gemini`, model in the scan settings, a data cap of videos per hour.
- **Frames for a saved file** (`watch.js`): claude-video's frame budget (up to 100 frames, one just after each cut, gaps filled), contact sheets with their times, the owner's transcript in SRT, WebVTT, timed lines or plain text, and numbers measured on this PC (shots, median shot, cuts in the first 30 s, words per minute, the hook's words, colours).
- **One study per video** (`video-watch.js`): by the subjects ticked for its channel with a professional's watch-guide per subject, plus retention and where to beat it on every video; timeline, steps, timed observations and numbers; opened on the page or downloaded as Word.
- **The roadmap**: per process (script, voice, storyboard, editing, sound, title and thumbnail) the goal, steps with numbers, do, avoid, checks, how we beat every watched video and our own contributions, with evidence; the points the owner had not ticked; the copy guard; approved by name it becomes pin-only skills pinned to this channel only, so they lead its jobs as the first directives.
- **Tests**: `npm run check` passes. `npm test`: 482 tests, 479 pass, 0 fail, 3 skipped (two Windows-only DPAPI tests and the Windows font reader); tests/docs.test.js run again after the version change: 2 pass. New: tests/video-watch.test.js (7 tests: frame budget and times, transcripts and measured numbers; lenient study reading; the roadmap's checks and skills; the Gemini client with a fake Google (link, refusals, Files API upload and delete); candidates, queue, Gemini once per video and the data cap; the roadmap approved and pinned to one family only, and unpinned when dropped; a saved file read from its frames by a fake AI with real FFmpeg). Browser check (Playwright, throwaway server with seeded data): steps 3 and 4 on the Competitors page, a study opened, the watch dialog, the roadmap approved through the page (9 job pins), no page errors, no sideways scroll at phone width.
- **Not tested**: a real Gemini key and a real competitor video (the interactions API shape is claude-video's, which the owner tested on this PC), a real Claude or ChatGPT study of real frames, a real roadmap and how much better the next video is when led by it.

### 2026-11-11 - 0.106.0: HTML scenes in the player, the editor and designed shots, three ways to edit, pictures that wait

Owner report 2026-11-10 with four screenshots of a Motion Graphics (HTML render) ninja video: the HTML scenes were black in the live player; asked to fix them, Claude proposed drawing all 18 again, every one was refused and only Discard was offered (32,994 tokens); one picture was a fine painting and the next a flat drawing "like the free model"; the scenes and the editing were basic, "the same as stickman"; "the program will not edit the video by itself: three options, by Claude, by ChatGPT or by the program".

- **Black HTML scenes (a program bug)**: the live player plays a designed shot (and footage) from Room 04's saved video, and `SceneRoom.assetFile` refused every video ("Only images are shown in the browser in this room", from 0.9). Reproduced with Playwright on a test copy (404, then a black frame), fixed, and checked again (the video plays). The render is not affected: it draws designed shots from their compositions.
- **The editor and designed shots**: `redraw-shot` on a designed shot designs it again (`redesignFrame` with several shots, `composeFrames` with a list and a reason per shot, failed ones keep their design); the editor is told it cannot see pictures and must not guess; a proposal with nothing to apply says so. The 18 refused proposals cost the one answer only: nothing was redrawn.
- **Three ways to edit**: Edit with Claude, Edit with ChatGPT, Edit with the program (free) in road step 1 (`EditingRoom.editWith`: the brain's cut, then the AI's polish of the whole video applied as one signed revision).
- **Uneven pictures**: when ChatGPT's picture allowance ran out, every later picture was drawn as plain vector art without a word. Now the storyboard pauses and goes on by itself an hour later (at most three times), and Room 04 names every picture not painted as planned with its reason.
- **Basic-looking Motion Graphics videos**: the planner used plain drawn guest shots for most shots; a Motion Graphics video is now told to design every shot except one better told by a painted picture, never a plain drawn shot.
- **Tests**: `npm run check` passes. `npm test`: 475 tests, 472 pass, 0 fail, 3 skipped (two Windows-only DPAPI tests and the Windows font reader); tests/docs.test.js run again after the version change: 2 pass. New: tests/editing.test.js "0.106: the live player gets its saved videos, and Claude or ChatGPT edit the whole video as one signed revision"; tests/scene.test.js "a used-up picture allowance pauses the storyboard ..." and the 0.105 Motion Graphics test extended with a two-shot redesign; tests/engines.test.js "a Motion Graphics video is told to design its shots, and only it". Browser checks (Playwright, throwaway server): a saved video plays in the live player; road step 1 shows the three choices and opens the Edit with Claude window; no page errors.
- **Not tested**: a real Claude or ChatGPT edit of a whole video, real ChatGPT picture limits, and a new real Motion Graphics storyboard under the MAIN LOOK rule (how many shots the AI designs, and the time and tokens that takes).

### 2026-11-10 - 0.105.0: a finished storyboard saved again

Owner report 2026-11-10 with a screenshot: a Motion Graphics (HTML render) storyboard of a ninja video reached its last step and paused with "the program hit a problem of its own: Set must be one of: none, room, ..."; Resume did nothing visible, the scenes shown while it was built had gone, and it kept happening all day. "Is it the engine, the style or a bug in the program?"

- **Cause (a program bug)**: a designed shot that fails its checks twice is drawn by the program from its words (`Sk.fromText`), standing in its scene's place. The AI had placed the scene in a set of the story's own world kit (`kit:<id>`), which the scene check accepted with the kit; the fallback checked it again strictly without the kit and threw a plain error. That happens only when the storyboard is put together at its last step, so every finished step was kept and every Resume went straight back to the same error. Reproduced in a test with a Motion Graphics storyboard, a kit place and a failed design (the old code pauses exactly so).
- **Fixes** (sketch.js `fromText` `kit`/`warn`, lenient; scene-room.js `buildPayload` passes the plan's kit, `pauseRun` records `version`, `resumeWhenOnline` resumes a program-fault pause once after an update, `composeFrames`/`illustrate` keep `<key>:failed` after two failed checks, `publicPlanJob` `board`; public/scene-room.js `scenePreview` and the "Kept · not saved yet" card). Also: a short line on the motion engine with nothing to draw failed "A drawn scene needs 1-12 elements"; it now shows its own words.
- **Tests**: `npm run check` passes. `npm test`: 472 tests, 469 pass, 0 fail, 3 skipped (two Windows-only DPAPI tests and the Windows font reader); tests/docs.test.js run again after the version change: 2 pass. Browser check (Playwright, throwaway server): the paused storyboard's "Kept · not saved yet" card lists its kept scenes; no page errors. New: tests/scene.test.js "a failed design is drawn in its kit place, the storyboard is saved, and a Resume never asks for a failed design again" (fails on the old code with the job paused).
- **Not tested**: the owner's own paused storyboard on the laptop (it should go on by itself after the update and redesign its failed shots once, since the old version did not remember them); real ChatGPT designs.

### 2026-11-10 - 0.104.0: why the program stopped, sleep, restarts, long shots, docs

Owner report 2026-11-10, four points: (1) the storyboard said "the program was closed" though the owner never closed it or shut the laptop down, and the program should keep working while the laptop sleeps; (2) why the Motion Graphics storyboard's saving was not found earlier, every engine's storyboard must survive a shutdown, and it did not go on by itself; (3) "each shot was given 6 s as for the stickman": do not bind the AI to one style's timing; (4) are the docs updated with every release, and does the program run on old docs.

- **(1) Cause**: the "closed" pause is written only when the program starts and finds a storyboard still running, so the program had really stopped (Stop, Update Control Room, which stops and starts it, a Windows restart, power loss or a crash); sleep alone freezes and resumes it. Nothing recorded which one: Stop and Update killed the process without a note and the launcher overwrote the logs at every start. **Fix**: `last-stop.json` from Stop/Update/Ctrl+C and a 30-second `heartbeat.json`; the pause names stop, update or an unexpected stop with its time (scene-room.js `stopMessage`); previous logs kept (`*.previous.log`, Start-ControlRoom.ps1). The PC is kept awake while work runs (keep-awake.js, Windows `SetThreadExecutionState`; shown in Working now with the lid note); a sleep is detected on waking and its time is not counted against the hour of waiting (`awakeFor` in scene-room.js and net-retry.js).
- **(2) Cause**: the last-part bug (fixed in 0.103) was missed because the tests that pause and resume storyboards all used drawing engines, where the continuity check saved the last part. Still open after 0.103: a painting finished but not yet checked at a stop was painted again; work in other rooms cut off by a restart was not tried again. **Fix**: unchecked paintings kept (`plan_pictures` `:unchecked-N`) and checked on resume; `NetRetry` `RESTART`. Every engine's storyboard keeps its map, every part, its review (drawing engines), designed shots and pictures as they finish, and restart pauses go on by themselves (0.103).
- **(3) Cause**: the "6 s" was a test's example; the pace a part is checked against is the video's own (the AI's design, or a fixed style's own shot length). But a part whose shots stayed long after its extra ask stopped the whole storyboard. **Fix**: a part whose only findings are long shots is kept (`PACE_NOTE`); the finished plan lists them and "Fix the long shots" splits them.
- **(4)**: each release updates AGENTS, README, HANDOFF, BUILD-PROGRESS, build-status.json and the room's document; the program takes its behaviour from code, skills and prompts, but shows build-status.json and BUILD-PROGRESS on the Build page and opens PRODUCTION-ROOM.md from the Production panel, which was last updated at 0.10. **Fix**: PRODUCTION-ROOM.md opens with a map of today's room documents; SCENE-ROOM.md's older wait times are marked as changed; Room 04's "How this style makes the scenes" brought up to date; tests/docs.test.js keeps every release document on the program's version.
- **Tests**: `npm run check` passes. `npm test`: 469 tests, 466 pass, 0 fail, 3 skipped (two Windows-only DPAPI tests and the Windows font reader); after the last change the scene, docs, keep-awake, net-retry and install tests were run again: 49 pass. Browser check (Playwright, throwaway server): Room 04 "How this style makes the scenes" says every finished step is saved, and Working now shows the keep-awake line with the lid note (keep-awake state faked, as the PC here is not Windows); no page errors. New: tests/keep-awake.test.js, tests/docs.test.js, tests/net-retry.test.js "work cut off by a restart is tried again, and the hour counts from waking", tests/scene.test.js "a long-shot note keeps its part, a painting made before a stop is not painted again, and the stop is named".
- **Not tested**: keep-awake on a real Windows PC (the helper is PowerShell and runs only on Windows; here only its start and stop are tested with a fake), a real sleep and wake, and a real Windows restart.

### 2026-11-10 - 0.103.0: every part kept, restarts resumed, designed shots in parallel

Owner report 2026-11-10 with a screenshot: a Motion Graphics · HTML render storyboard started at about 8 am was still unfinished; it was paused "closed" ("Kept: the story map, 1 of 2 parts, 19 pictures"), did not go on by itself, and had stalled before. "Check how this work is done and what makes it so late."

- **Cause found**: the last part of a storyboard was saved only when a continuity check followed, and that check runs only for drawing engines. On Motion Graphics every stop after the last part (a restart for an update, a lost connection, a fault) planned that part again, and its new shots meant their designed shots and pictures were made again: hours repaid on every resume. A `closed` pause (the program restarted) also waited for a click.
- **Fixes** (scene-room.js): `parts` saved after every part; `resumeWhenOnline` resumes `closed` pauses; `composeFrames` writes three designed shots at once (`DESIGN_LANES`, own browser and AI lane each; ai.js `complete` `lane`); `timings` per run and step, shown as "Where the time went" (public/scene-room.js `sceneTimings`).
- **Tests**: `npm run check` passes. `npm test`: 466 tests, 463 pass, 0 fail, 3 skipped (two Windows-only DPAPI tests and the Windows font reader). New: tests/scene.test.js "every part is kept, a restart pause goes on by itself, and the time of every step is recorded" (no continuity check, a pause at the pictures keeps every part, a restart pauses it "closed" and it goes on by itself hours later, no part planned twice, two runs timed); the atelier test now proves designed shots are asked side by side. Browser check: the "Where the time went" fold; no page errors.
- **Not tested**: a live storyboard on the laptop; whether three designed shots at once hit the ChatGPT plan's limits sooner.

### 2026-11-10 - 0.102.0: paintings aimed at the art director's checks

Owner question 2026-11-10: "it says Picture 4 of 10: ChatGPT paints S17A again; does it draw the same scenes twice? That costs double. The program must decide which kind to draw right the first time."

- **Cause**: a second painting happens when the art director sends the first back (wrong medium, text, a forbidden thing, not what was asked, or the owner's craft checks) or, since 0.100, when the first ran out of time. The painter was never told the owner's craft checks, which only the art director judged by.
- **Fix** (illustrate.js `paintPrompt` `judged` and `lessons`; scene-room.js `illustrate` `lessons`, `report.repainted`): every painting is told exactly what it is judged on; whatever was sent back is told to every later painting of the storyboard; the live line names why a picture is painted again; the picture notes start with how many needed a second try. The second try stays as the quality safety net.
- **Tests**: `npm run check` passes. `npm test`: 465 tests, 462 pass, 0 fail, 3 skipped (two Windows-only DPAPI tests and the Windows font reader). New: tests/scene.test.js "paintings are aimed at the art director's checks, and a rejection teaches every later painting" (every prompt carries the checks, only the rejected picture is painted twice, its second try carries the reason, every later painting is told it, the notes count it).
- **Not tested**: real ChatGPT paintings on the laptop (how often the art director now sends one back).

### 2026-11-10 - 0.101.0: every step ticked, the storyboard so far, the chosen picture maker

Owner report 2026-11-10 with a screenshot: the storyboard planned 13-15 scenes, then sat on "Picture 2 of 10: ChatGPT draws S20A ... Waiting for the first words" for over 11 minutes while the board said "No scene plan yet"; "make it a step by step progress that gets marked when each step is finished".

- **Steps ticked** (live.js `plan`, step times, `progress`; public/app.js `liveSteps`; style.css `.live-steps`, `.live-marks`): every step named, finished ones ticked with their time, the running one counting its pictures, designed shots or check parts with each finished one marked.
- **The storyboard so far** (live.js `board`; scene-room.js `boardOf`; public/scene-room.js `sceneEmptyPlan`; `.plan-preview`): the planned scenes listed while the storyboard is built (it is still saved whole at the end).
- **Chosen picture maker** (scene-room.js `illustrate` `drawer`): with Claude as the picture maker, vector pictures were drawn by the storyboard's own AI (ChatGPT here, one long answer per picture); now the chosen picture maker draws them.
- **Tests**: `npm run check` passes. `npm test`: 464 tests, 461 pass, 0 fail, 3 skipped (two Windows-only DPAPI tests and the Windows font reader). New: tests/live.test.js (steps, times, counts, board), tests/scene.test.js (while pictures are made the live entry names every step, ticks the earlier ones, counts pictures and carries the planned scenes; the chosen picture maker draws the vector pictures while the storyboard stays with its AI). Browser check on a copy of a test workspace with a sample running job: the ticked steps with times, "kept from before", "2 of 10 pictures done" with the finished pictures marked, "The storyboard so far: 14 scenes, 41 shots" in place of "No scene plan yet"; no page errors.
- **Not tested**: a live storyboard on the laptop.

### 2026-11-10 - 0.100.0: a picture never stalls the storyboard, an hour of waiting

Owner report 2026-11-10: "it draws all the scenes and images, 5 of 5 and pictures 2 of 2, then says waiting for the first word and was stuck there all 3 times and failed; retrying again and again consumes extra tokens; wait 1 hour instead of 1 day".

- **Cause**: a painting and the art director's check send no words, so the live line said "Waiting for the first words" throughout; Codex's own reconnect notices were read as the run's outcome, so a painting stopped at the 8-minute limit was reported as a lost connection, which paused the storyboard, and the automatic resume (the internet was fine) asked for the same picture again.
- **Codex** (ai.js `CodexCli.run`): reconnect notices are not the outcome; a time-limit stop is a timeout with its last notice; a reconnect followed by an answer is an answer.
- **Pictures** (scene-room.js `illustrate`): troubled paintings, checks and drawn pictures get one more try and are then drawn, with a note; the storyboard pauses only for Stop, a really offline PC or the plan AI's own usage limit.
- **Live and pause** (live.js `note` wait; public/scene-room.js): the painting and the check are named with why no words arrive; a pause shows its message.
- **Waiting** (scene-room.js `NET_WAIT_MINUTES` 60, `NET_AUTO` 3; net-retry.js `MAX` 3, an hour).
- **Tests**: `npm run check` passes. `npm test`: 462 tests, 459 pass, 0 fail, 3 skipped (two Windows-only DPAPI tests and the Windows font reader). Browser check: the live line for a painting names it and why no words arrive; no page errors. New: tests/ai-team.test.js (reconnect notices then an answer is an answer; a hang stopped at the time limit is a timeout naming its last notice; Codex giving up is a lost connection; the fake Codex learned notices and hanging), tests/scene.test.js "a painting that times out or drops is painted once more, then drawn" (two tries each, the second timeout try succeeds, the dropping one is drawn, notes say so, the storyboard completes; offline it pauses). The wait tests now expect an hour.
- **Not tested**: a real slow ChatGPT painting on the laptop; why ChatGPT's image tool was so slow that day is outside the program.

### 2026-11-10 - 0.99.0: reference videos, your script polished by both AIs with a report

Owner request 2026-11-09, point 6: "in Content Studio there should be links; the program analyses that video's transcript and polishes with its own mind and skills; a 'polish with the program's mind' option for my own script, both models polishing, then a report of what was missing, lacking and updated; 'write with AI' led by skills, both models debating; and competitor links so the scripts are more authentic and appealing than those competitors".

- **Reference videos** (store `script_references`, `addScriptReference`, `removeScriptReference`, `scriptReferenceList` in the state; server routes; public/index.html `#reference-dialog`, public/app.js `referencesFold`): link, title, competitor or liked, transcript pasted or read from a file; timestamps removed (writer.js `cleanTranscript`). The program does not download videos or captions (YouTube's terms), so the owner supplies the transcript.
- **The writers study them** (writer.js `referencePack`, `REFERENCE_RULE`, critique line): about 60,000 characters shared, each whole or opening + ending; beat them, techniques only, never their wording or unsourced facts.
- **Copy guard** (writer.js `copiedRuns`; `assessScriptQuality`): eight-word runs shared with a transcript are named to the second writer and the revision, and block a finished candidate.
- **Polish my script** (store `scriptJobScope` shared by queue and retry; writer.js `ownScript`, `POLISH_REPORT`, `readReport`, `seal`; public/app.js `polishReport`): the writer polishes the owner's script, the other AI challenges it against the original, the writer finishes; the candidate carries the report (summary, missing, weak, changed with before/after/why) and the program's own before/after checks. The retry keeps the polish and now the competitor guidance too.
- **Tests**: `npm run check` passes. `npm test`: 460 tests, 457 pass, 0 fail, 3 skipped (two Windows-only DPAPI tests and the Windows font reader). New: tests/script-polish.test.js (transcripts cleaned and packed, copy runs found but never in the owner's own words, report read leniently; a polish with both AIs: prompts, report, checks before/after, a copying final version blocked, a copying draft named to the challenger; references kept per draft and checked, a polish job carries references and the owner's script, an empty hook takes the first sentence, a retried polish stays a polish, removing a reference, no polish without a script). Browser check on a copy of a test workspace: a draft's "Reference videos" fold, the Add window, the reference listed with its size, "Polish my script" beside "Ask AI for a new version" (with a stand-in AI, as the workspace has none tested) and a Polish report; no page errors.
- **Not tested**: a live polish or write with Claude and ChatGPT (no connection here) and real transcripts of real videos.

### 2026-11-10 - 0.98.0: the real error, scenes explained, skills in every room, the internet waited for

Owner report 2026-11-10 with three screenshots: a Motion Graphics · HTML render (anime) storyboard built with ChatGPT; "is it building with HTML render, or painting?", "the storyboard step does not show which skills it used; I want to see the skills used on each section", "Interrupted · cost unknown ... Claude scene planning failed while ChatGPT was planning: show the real error", and "if the network fails, keep checking and retry by itself when it is back, not ask me every time".

- **The real error** (scene-room.js `stepLabel`, `processNextPlan`): errors name the AI and the step; a fault of the program itself pauses the storyboard (`pause.kind` `error`) with its cause, keeps the finished steps and resumes from that step on the owner's Resume (never by itself); an unreadable story map is left out with a warning (public/scene-room.js shows the cause in the paused box).
- **How the scenes are made** (public/scene-room.js `sceneHowMade`, `inputs.style.engine`/`atelier`; scene-room.js `FINISH_WORDS`): Room 04 says, per engine, who plans, what the continuity check does, how designed shots (HTML the AI writes, checked, played frame by frame in this PC's browser) and pictures (ChatGPT paints or Claude draws, only inside drawn shots) are made; the live note names the finish of each designed shot.
- **Skills in every room** (public/app.js `skillsUsedFold`; Room 04, Voice Room, Room 07, Editing Room, Room 08, Packaging, Language editions): the skills of this video's jobs of that room with the cited ones ticked; ai.js `complete({jobId})` and skills.js `gate().record` keep gate-chosen skills on the room's job, `USAGE_JOBS` `packaging.title`.
- **The internet** (net-retry.js `NetRetry`; server.js registry and timer; `/api/state` `netWait`; public/app.js `liveStrip`): storyboards wait a day and go on by themselves up to 12 times; every other AI job that failed for a lost connection is retried through its room's own retry once the AI can be reached (every 30 s, at most 6 times, for a day, logged as done by the program). Owner-approved exception to "never retried by itself".
- **Tests**: `npm run check` passes (now with net-retry.js). `npm test`: 457 tests, 454 pass, 0 fail, 3 skipped (two Windows-only DPAPI tests and the Windows font reader). New: tests/net-retry.test.js (only connection failures of the last day, nothing sent while offline, checked every 30 s, the room's own retry, a refused retry not tried again, logged, at most 6 tries), tests/scene.test.js "an unreadable story map is left out, and a fault of the program pauses the storyboard with its real cause" (paused with the AI, step and cause; not resumed by the program; Resume asks neither the map nor part 1 again), tests/ai.test.js (gate skills recorded on the room's job). Browser check on a copy of a test workspace: Room 04's "How this style makes the scenes" and "Skills used for this storyboard" (with ticks for cited skills), the folds in the Voice Room and Room 07, and "Waiting for the internet" in Working now; no page errors.
- **Not tested**: a live ChatGPT or Claude storyboard, the owner's original fault (its cause was only in the laptop's console; the next one shows on the page), a real network drop on the laptop, and the folds of the Editing Room, Room 08, Packaging and Language editions on a real video (the test workspace has no edit, render, package or second language; the same helper is used there).

### 2026-11-10 - 0.97.0: TubeMind, skills chosen by fit and need, quality first

Owner, 2026-11-10: "instead of NexLev I have TubeMind; add its setup in Connections" (search for it and learn it first), "make sure skills usage is flexible, not hardcoded: selected each time for all videos, channel families and engines; the program scans the skills and the need", and "quality is everything ... mark this now: each work will be done with skills direction".

- **TubeMind researched** (docs/TUBEMIND.md): tubemind.io (outliers, niche verdicts, channel research, similar and new channels); AI apps connect with a private connector URL that holds the key, over MCP Streamable HTTP, eight tools; its docs (2026-11-06) say connector and API-key data is paused while YouTube reviews TubeMind's API use, and a bare API key's use is not published.
- **TubeMind connection** (tubemind.js; connectors.js provider `tubemind`): the connector URL is checked (https on tubemind.io only), kept encrypted like a key and never shown or put in an error; the test opens a session, lists the tools with their fields and asks for one niche list, and says "paused" when TubeMind does.
- **TubeMind research card** (niche-factory.js `runTubemind`/`tubemindRead`/`tubemindState`, `tubemind_reads`; server.js routes; public/intelligence.js `tubemindCard`): a button per tool, a window built from its fields, one request per click, results kept 30 days and used as niche-suggestion evidence while ticked. NexLev stays in discovery, rising channels, proven demand and the competitor watch until TubeMind's real answers can be read.
- **Skills by fit and need** (skills.js `rankSkills`, `relatedSkills`, `skillStems`; public/skills-room.js): until now every one of the owner's skills (and every skill added from a .zip) was put first in its jobs whatever the video was about; now only pins are fixed, the owner's skills compete with a lift that grows with fit, and up to four skills of other jobs join a request that shares three or more of their words ("found by need").
- **Quality first** (AGENTS.md owner decision; skills.js budgets; direct.js `MAX_RULES` 8): fuller skill briefs for every job (default 6,000 bytes; storyboard 24,000; script and editor 16,000; voice 12,000; music and designed shots 10,000; competitors, pictures, frame scan and script review 8,000).
- **Tests**: `npm run check` passes (now with tubemind.js). `npm test`: 455 tests, 452 pass, 0 fail, 3 skipped (two Windows-only DPAPI tests and the Windows font reader). New: tests/tubemind.test.js (the connector URL accepted only on https tubemind.io and kept like a key; an MCP session over JSON and event-stream answers with its session id sent back; the tool's own fields checked; a refusal never shows the URL; the connection test passes and reports TubeMind's paused notice; paused runs are not evidence, research runs are until unticked, gone after 30 days), tests/skills.test.js "0.97" (a fitting owner skill near the front, an unfitting one not forced in, a pin leads, skills of other jobs join by need, none without words). Changed: the 0.39 and 0.74 skills tests (larger budgets; the Shorts check looks across the whole library). Browser checks on a throwaway server: the Niche Factory's TubeMind card shows the connection as "Paused by TubeMind" with a button per tool, a tool's button opens a window built from its fields, and Connections asks for the TubeMind connector URL; no page errors. The first browser check caught that the card's buttons were not routed to the Niche Factory (renamed niche-tubemind-*).
- **Not tested**: a live TubeMind connector (no connector URL here, and TubeMind's data is paused), the real shape of TubeMind's answers, and the owner's laptop.

### 2026-11-09 - 0.96.0: fifteen repositories, each brain in its engine or room

Owner request points 1, 4 and 5: analyse anthropics/skills and alirezarezvani/claude-skills and add their skills to the program and to Claude Code; analyse thirteen more repositories (autoclip_mvp, remotion, earshot, pixijs, motion-video-kit, video-talkcraft, ffmpeg-skill, synfig, opentoonz, threejs-skills, ghost-editor, ClaudeAnimationBase, flow-mcp); re-read the earlier ones; give each brain to the engine or room it belongs to.

- **Read** (docs/research/fifteen-repos-2026-11-09.md, docs/REPOSITORIES.md): every repository at a pinned revision, as data, never run. Licences recorded; video-talkcraft (PolyForm Noncommercial), Remotion, Synfig and OpenToonz are ideas only; flow-mcp is not integrated. The earlier repositories are mapped to where their brain lives now.
- **Skills** (skills/anthropic-design.json, content-strategy.json, animation-craft.json, sound-craft.json, film-gauntlet.json, explainer-craft.json; skills.js `PACK_FILES`): 72 skills in our own words, 671 built-in, bound to the storyboard, designed shots, pictures, scripts and their review, hooks, titles, packaging, niche work, music, the editor and QC. Since 0.95 they reach the models as directives.
- **Reviews directed** (frame-scan.js `skillsFor`/`scanMessages`, writer.js `reviewerBrief`/`critiqueMessages`, store.js `reviewBrief`, skills.js `TASK_BRIEF_BYTES`/`USAGE_JOBS`, public/app.js `SKILL_JOBS`): the frame scan gets the owner's QC skills and reports a failed directive as a finding with its code; the second writer reviews with the writer's directives and the script-review skills; both are recorded and shown with the other jobs, and the Skills page's "Skills in every request" lists them (`REACH`).
- **Fixed**: the writer's review and revision left the skills inside their labelled data ("UNTRUSTED CONTROL ROOM DATA:"), so the partner was never told to judge the draft against them (`directed` now reads labelled data like `Ai.complete`).
- **Sound takes** (music.js `effectTakes`/`slotFit`, soundtrack.js `effectTurns`, editing-room.js `audioTracks`): up to three library sounds that fit an effect slot nearly as well as the best play in turn, in the render, the live player and the Editing Room's rows; an owner's pick and generated sounds stay one sound.
- **Skills are for the models** (owner, 2026-11-09, mid-release: "the skills are for the models; the program must hand them over, never keep them to itself"): every AI request now leaves with its job's skills. `Ai.complete` gives a request a room sent without skills the approved skills of its job at the gate (ai.js `GATE_SKILLS`, `directed`; direct.js `withDirection`, `directed`, `requestText`; skills.js `gate()`; server.js `ai.skills`), recorded in Skills → Usage as added at the gate; a room's own skills are never doubled. Before this, the storyboard merge, trend word suggestions, niche screenshot reads and style studies ran without skills.
- **Skills from a folder or .zip** (skill-import.js, skills.js `readFiles`/`importPack`, server.js `/api/skills/read-files`, public/skills-room.js "Add skills (folder or .zip)"): the program keeps only the skill text, throws out code, media, fonts, licences, archives, dependency and system folders and housekeeping sections with the reason for each, splits each document into small skills by section, assigns each to the jobs its words are about, and adds and approves them by name in one step. Tried on Anthropic's canvas-design, frontend-design and skill-creator as a .zip: 83 skills from 7 files, 96 files thrown out.
- **Claude Code** (.claude/skills): Anthropic's frontend-design with its Apache-2.0 licence, and our own control-room-release routine.
- **Tests**: `npm run check` passes (now with skill-import.js). `npm test`: 452 tests, 449 pass, 0 fail, 3 skipped (two Windows-only DPAPI tests and the Windows font reader). New: tests/skill-import.test.js (a .zip with a SKILL.md, a reference, code, a picture, a licence, node_modules, __MACOSX, an encrypted file and a path that leaves the folder: what is kept, what is thrown out and why, avoid-rules from a lead-in, checks, housekeeping and code blocks left out, jobs assigned; a folder of notes with a JSON pack; import with a named approval and the skill reaching the voice job's directives), tests/ai.test.js (the gate adds a job's skills when a room sent none, never doubles a room's own, records the use), tests/frame-scan.test.js (QC directives in the scan's instructions, not its data), tests/craft.test.js (the partner review gets the writer's directives then the review skills; the revision's labelled data loses its skills), tests/soundtrack.test.js (effect takes). Changed: tests/skills.test.js counts (671). Browser checks on a throwaway server: the Skills page lists the six packs and the two review jobs, and "Add skills (folder or .zip)" read Anthropic's canvas-design, frontend-design and skill-creator as a .zip (83 skills, 96 files thrown out with reasons), added and approved them (754 approved, 83 the owner's), no page errors.
- **Not tested**: a live frame scan or script review answering with directive codes (the tests answer for the AI), a live model directed by the gate's skills, a folder chosen in Edge on Windows (the folder picker was not driven in the browser check; the .zip path was), how a real library with several takes per slot sounds in a render, and the owner's laptop.

### 2026-11-09 - 0.95.0: skills that direct the models, Fix buttons, Freesound for every video

Owner review with five screenshots and six points. This release answers points 2 and 3; points 1, 4 and 5 (the repositories) are 0.96 and point 6 (script links and polish) is 0.97.

- **Why the skills did not lead the models.** Every room put the approved skills inside the data message, as JSON beside the script and the plan, while the instructions told the model to treat that message as untrusted data and never follow instructions inside it. The language editions job even printed its skills as "[object Object]".
- **Skills direct the models** (direct.js, ai.js `complete`, writer.js `directed`, skills.js `recordApplied`, DIRECTION.md): at the one place every AI request passes, the skills leave the data and become numbered directives D1-Dn in the instructions; the model cites the codes it followed; the program reads them back, records them (`skill_usage.applied`) and shows them (Skills → Usage, the video's skills panel, Room 04's directive key). The storyboard names the codes in each scene's direction and the review checks each directive and names what failed.
- **Screens**: the fresh-draft button only when something changed; a frame scan button per connected AI; a button on every Room 08 issue, with "Slow these lines in the voice" for fast captions; an explained Language editions page with "Add a language to this channel".
- **Music** (sound-online.js `pickedFor`, editing-room.js `audioSources`, public/audio-room.js): every video's own cues are searched on Freesound (before, a cue the library already covered was not searched); tracks found again are reused, not downloaded twice; the edit and Room 07 say where each track came from.
- **Tests**: `npm run check` passes. `npm test`: 447 tests, 444 pass, 0 fail, 3 skipped (two Windows-only DPAPI tests and the Windows font reader). New: tests/direct.test.js (directives out of the data, into the instructions; labelled data and a draft after it; cited codes read back). Changed: the room tests that read the skill brief in the data now read the DIRECTION section (editing, intelligence, niche intake, scene, atelier, skills), Room 08 `voice-slow`, the Freesound fill of a video's own cues. The voice-over carve test (soundtrack) failed once in a full run and passed alone: its pink noise was unseeded and differed on every run; it is seeded now. Browser checks on a throwaway server: the Editing Room shows "Up to date" instead of "Draft a fresh edit" on a current edit, Room 08 shows a scan button per connected AI and a Fix button on every issue, Language editions explains the room and offers "Add a language". Not tested: a live Claude or ChatGPT answer citing the directives (fixtures only), a live Freesound search.
- **Not tested**: a live Claude or ChatGPT answer citing the directives (the tests answer for the AI), how much better the storyboards get with the directives in the instructions, and the owner's laptop.

### 2026-11-05 - 0.94.0: one shot means one shot, drawn afresh; Resume; skills that rotate

Owner report with a Room 04 screenshot. A change of S18C paused when the internet dropped; Resume then said "this one is running". The change said "1 of 7" for one shot. The changed scenes kept the same objects, drawings and stickman, only the background moved. "The skills or leads leading the drawings are hard-coded": four revisions and nothing new.

- **Resume** (public/scene-room.js `sceneBusy`; scene-room.js `resumePlan`): the page stopped refreshing while a storyboard waited for the internet, so it still showed "Paused" after the program had gone on by itself. It now keeps looking, and Resume on a job already going on says so instead of an error.
- **"1 of 7"** (scene-room.js `illustrate`, `redraw`): the picture step counted every picture without a Claude drawing, so ChatGPT's painted pictures looked unfinished and a change of one shot painted the video's painted pictures again. A painted picture is finished; a redraw paints only the shots it drew, and the review may change only the asked shots. The board marks the shot ("Being drawn again" / "Redraw paused").
- **The same drawing again** (scene-room.js `rejectedOf`, the DRAW AGAIN line in `reviewMessages`): the asked shot reached the AI as its old drawing to edit, under an old line about undesigned shots, and its painting (most of what you see) was kept by its image. Now it arrives only as what it had ("rejected"), the AI is told to design it afresh, and its picture is painted again from the new words.
- **Skills** (skills.js `rankSkills` `tried`; scene-room.js `triedSkills`; public/skills-room.js): the skills were chosen fresh each time, but the same video always ranked the same ones first. Each earlier use on this video now counts 10% less (the core rules stay, about half the rest is new), the owner's request is part of the text that chooses them, and Skills → Usage says which ones were used before.
- **Tests**: npm run check passes; full npm test 444 tests, 441 passed, 3 skipped (Windows-only), 0 failed; tests/scene.test.js, tests/editing.test.js and tests/skills.test.js 88 of 88; tests/scene.test.js "atelier shots" (the asked shot goes as "rejected" with the DRAW AGAIN line, a stray change to another shot is ignored, the note names the shot), "painted pictures" (a later job paints nothing again) and the Stop/Resume test (Resume after the program went on by itself returns `already`); tests/skills.test.js "0.74" (tried skills count less, the core rules stay); a browser check of Room 04 on a throwaway copy (the page keeps refreshing while a storyboard waits for the internet, the shot shows "Redraw paused", a second Resume answers "already going on", no page errors).
- **Not tested**: a live Claude or ChatGPT change of S18C (the tests answer for the AI), how different the new drawing looks on the owner's video, and the owner's laptop.

### 2026-11-05 - 0.93.0: storyboards that draw what the script names, tiles per video

Owner report with a Room 04 screenshot. The question of the last release was not answered: does a model render, or is the render free on the PC? The tile "Shots with a visual 77/77" stayed full while every scene was being drawn again from 0. Each video and each channel has its own data and nothing is added up across them ("mark this as a major thing"). Locked inputs should be a dropdown. And: how do we make the program the most intelligent at reading the script and building detailed visuals, objects, effects and expressions; "the detailing sector is still too weak".

- **The render** is the program's own work on the PC: a hidden Edge draws each frame and FFmpeg encodes; no AI model, no internet, no charge (RENDER-RECOVERY.md "How a render works").
- **Tiles** (public/scene-room.js `sceneShotsTile`): "Shots ready (this video)" counts drawings made with today's drawing only and says what the rest are (drawing now, older rules, not drawn). Every tile in Room 04 was already the chosen video's (the AI image tile is the channel's month, the stock tile is every channel's hour, both now say so); what fooled the tile was drawings of an older drawing counted as ready. Locked inputs folds (`scene-inputs-<id>`).
- **Detailing** (sketch.js `breakdown`, `detailNotes`, `FIGURATIVE`, `SEE_SKIP`, `SAME_THING`; scene-room.js planner `see` and DETAILING line, review `detailNotes`, `Detail:` warnings): the program reads what every sentence names that can be drawn, the planner draws it where it is said with its place, acted feelings and details of the world, and the review redraws shots that miss it. `table` draws as the desk.
- **Tests**: npm run check passes; full npm test 444 tests, 441 passed, 3 skipped (Windows-only), 0 failed; tests/scene.test.js and tests/sketch.test.js again on the final code, 54 of 54; tests/sketch.test.js "0.93 detailing" (breakdown, compound words, figures of speech, detail notes), tests/scene.test.js "drawn scenes" (the planner's `see`, the DETAILING line, the review's detailNotes, Detail warnings) and "0.86" (a shot being drawn again is not ready); a browser check of Room 04 (the tile read 1/3 with "2 drawn with older rules" where it used to read full, and Locked inputs folded).
- **Not tested**: a live Claude or ChatGPT storyboard with the new line and notes (the tests answer for the AI), how much richer a real stone-age storyboard becomes, and the owner's own video (it lives on the laptop).

### 2026-11-05 - 0.92.0: every change applies, renders that wait and reuse, download, editing during a render

Owner report with two screenshots. "Apply 29 changes" from a ChatGPT polish was refused ("Send 1-20 edit operations"). A 1080p render failed on S01A, S01B and S01C, three tries each. Questions: how does rendering happen, can it work in packets like a download manager, add a download button, and what happens to the buttons while a video renders.

- **Changes** (editing-room.js `opsCap`, `answerTokens`, `applyOps`, `editDrawing`): two changes a shot for a polish, one for a request, all applied at once (up to 1,000); a kind change replaces the element in place.
- **Render waits** (motion.js `send`, `evaluate`, `render`; render-room.js): minutes for setup and the first frame (measured about 5 s here for a shot whose hand traces painted pictures, where 30 s was the old limit for everything), two minutes a frame after, doubling on each retry, one browser after a stall, the step and shot named.
- **Parts reused** (render-room.js `cacheKey`, `cacheGet`, `cachePut`, `cachePrune`; backup.js): drawn shots kept by their exact recipe and reused by later renders; pruned past 8 GB; not backed up.
- **Screen**: Download the video (public/render-room.js `renderFileName`); the Editing Room's road says editing goes on during a render; "Last steps".
- **Tests**: npm run check passes; full npm test 443 tests, 440 passed, 3 skipped (Windows-only), 0 failed; tests/editing.test.js "full control" (scaled caps, kind change) and "a preview render that stops" (retries wait longer; a third render drawn entirely from the cache gives the same file).
- **Not tested**: the owner's laptop and video (the render that failed there), Windows Edge under load, and how much faster a real second render is (it depends on how many shots changed).

### 2026-11-05 - 0.91.0: an editor that does what you ask, effects by meaning, storyboards on today's rules

The owner's review of a stone-age video. The editor used tokens and changed almost nothing. Asked to add effects, it switched them all off. Redrawing gave the same scenes, nearly every effect was a pop, and there were twelve scene notes (S18C two winners, S21B pebbles on the table, S02C a win with thrown leaves, S06A and S09A rough line effects, S09B a groan, S11B facing, S16B a mammoth tusk drawn as a cross, S20C and the end need explanatory graphics).

- **Why the editor did nothing.** With nothing selected it sent drawings in order until about 90 KB, so S18C-S21B of a long video never reached it. It had no operation for one effect, the music or a redraw. Applying a 40-change polish was refused at 20.
- **Editor** (editing-room.js `namedClips`, `compactSketch`, `musicFeel`, `redrawShots`, `saveOps`; editing-brain.js `add-sfx`/`remove-sfx`; scene-room.js `changeShots`): named shots first, pictures and kit shapes kept out of the request, the effects in the edit shown, new operations add-sfx, remove-sfx, set-music and redraw-shot, up to 60 operations applied, and a toast that says what happens after a redraw.
- **Sound by meaning** (music.js `MEANING_SFX`, `meaningsOf`, `meaningKinds`, `applySfxEdits`): cheer, sad, groan, gasp, laugh, ding, boom and riser on the narrator's word; no sound for people walking on; pops rare; Freesound fetches the meaning sounds a script needs.
- **Music feel** (music.js `rulesScore` `feel`; soundtrack.js; Room 07 Free score): one feel for the whole video, searched by its own mood words; the edit's music follows new tracks for the same cues.
- **Storyboards** (scene-room.js `SCENE_RULES`, `oldRules`, `update-rules`; public/scene-room.js): plans record their scene rules; older ones say so and update in one click; the drawing step says that drawing again keeps the same scenes.
- **Stone age** (sketch.js, drawn-props.js, drawn-engine.js): props pebble, tusk and leaf, effect leaves, coins become pebbles and confetti becomes leaves; `drawn-scene/31`.
- **Tests**: npm run check passes; full npm test 443 tests, 440 passed, 3 skipped (Windows-only), 0 failed; tests/soundtrack.test.js "0.91", tests/editing.test.js "full control" (named shots, effects, redraw through Room 04) and "0.60" (the music feel and following new tracks), tests/scene.test.js "atelier shots" (several shots with their own words, the rules update), tests/drawn.test.js stone age (swaps, plurals). The new props and leaves were drawn and checked by eye.
- **Not tested**: a live Claude or ChatGPT edit command (the tests answer for the AI), the owner's own video and storyboard (they live on the laptop), and how the new effects sound on Freesound's real files.

### 2026-11-04 - 0.90.0: music and effects you can hear, Freesound by the video, a cleaner Audio Room

Owner report with two screenshots: music and effects were on the timeline but could not be heard; simpler volume controls with a default button; Freesound searched according to the video, not a few library tracks or random sounds; the Audio Room was messy; every description in the program short or a dropdown.

- **Why it was silent.** The live player played only the narration, and in a render the 0.28 carve and duck pushed the music about 20 dB under a normal voice (fixed threshold 0.02, ratios up to 20). With "Keep original levels" the music's level also ignored the narration's real loudness.
- **Mix** (`music.js` `DUCK`, `mixGains`; `render-room.js` `voiceLufs`): the threshold sits just under the narration, ratios are gentle (light, medium, strong), levels are relative to the narration's measured loudness, the default music level is -22 LUFS. Measured: medium dips about 3 dB, strong about 6 dB, light about 1.6 dB.
- **Live player** (`EditingRoom.player` `audio`, `GET /api/edit-revisions/:id/sound/:sha256`, public/editing-room.js `playSounds`): music cues from their in-point with fades and a dip while the narrator speaks, effects on their moments, stop and seek handled.
- **Levels window**: volume steps, ducking and how many effects in words, Reset to defaults, exact numbers under Advanced; Room 07 shows the levels in words.
- **Freesound by the video** (`sound-online.js` `cueSearch`, `subjectQueries`, `rankFound`, `queueFill` cues/subjects/recent; `music.js` `storySubjects`, `subjectEffect`; `soundtrack.js` `needs`, `repickTracks` picks, `soundtrackFor` own sounds, `askFreesound`; `POST /api/content/:id/freesound`): each cue by its own style words and world, each story sound by its thing on screen, ranked by match, never a recent video's track, nothing searched twice; the render plays each thing's own sound unless the owner picked the slot. CC BY effects are credited in the description.
- **Screen**: the Audio Room has a short header, Levels first, one Sound library card; `foldLong` folds long paragraphs program-wide to their first sentence with More/Less; the activation policy is a dropdown.
- **Tests**: npm run check passes; full npm test 442 tests, 439 passed, 3 skipped (Windows-only), 0 failed; tests/soundtrack.test.js "0.90" (the dip measured with real FFmpeg; story subjects and own sounds at render), tests/sound-online.test.js "0.90" (queries, ranking, picks, nothing twice, recent avoided), tests/editing.test.js 0.60 (a cue keeps its found track). Browser on a throwaway copy: the levels steps, Reset and the saved levels in words; the live player playing a cue at volume 0.13 with an effect lined up and Stop pausing it; folding checked on 13 pages and 11 rooms with no page errors.
- **Not tested**: a live Freesound search (the per-video queries ran against a fake Freesound), real speech and real music in a render on the owner's PC, and how the player sounds on laptop speakers.

### 2026-11-04 - 0.89.0 paper collage and pixel art, and five repositories' skills in every drawing step

Owner request: read five repositories in depth (cloveric/claude-drawing-skill, alexgreensh/anidoodle, kurbaitaev/ghost-editor, LPengYang/MotionClone, blixvip/MotionClone), make their brains skills that the program uses at every step, and add paper collage and pixel art to the Motion Graphics engine.

- Read: claude-drawing-skill's SKILL.md (process, interface, the failure lists of the media the program uses, animation notes) and its paper and pixel modules; every anidoodle reference and its 46-card motion deck; ghost-editor's SKILL.md, references and recipe systems; both MotionClones (one is GPU research code with no licence, the other a reference-rebuild app with no project licence: ideas only). research/five-repos-2026-11-04.md, REPOSITORIES.md, notices in vendor/.
- Skills: drawing-craft (33), anidoodle-craft (38), ghost-editor (25), motion-clone (4); 599 built-in. They now reach the designed-shot worker (`motion.template`), Claude's pictures, ChatGPT's paintings and the art director (`visuals.prompt`), the continuity review (the planner's skills) and the editor's commands (with the video's style), each recorded with its job. Medium skills reach only videos in that medium and come first there.
- Paper collage and Pixel art finishes (DRAWN-SCENES.md section 37): contracts, paper filters and pixel helpers in the page, palette and grid checks, frames held on twos and threes, a sharp pixel grid at every render size, the finish, palette and mix ticks in the channel style window and the style editor. The planner now receives every finish (it used to get only anime and mix).
- Tested: `npm run check` clean; `npm test` 440 tests, 437 passed, 0 failed, 3 skipped (Windows-only DPAPI and launcher tests); a browser check of the channel style window (the five finishes, the pixel palettes, the mix ticks). A sample paper collage and a sample pixel shot were rendered in Chromium and looked at (torn rims, paper shadows, newspaper and notebook papers, crayon underline; sharp cells, dithered sky, bitmap sign; held frames identical).
- Not tested: a real Claude or ChatGPT design of a paper or pixel shot (the tests use stand-in answers), these looks on the owner's Windows PC, a whole video in either finish, and render time on a long paper collage video (a 2 s sample took about 14 s to draw).

### 2026-11-04 - 0.88.0 your edit changes carry on, sound rows, the AI polish, Remove for renders, folded sections

Owner review (three screenshots, nine questions): the edit was out of date after a restart and a fresh draft started from nothing; the timeline had one Audio row; "sound effects on drawn moments (rich)" was unclear; a cancelled render could not be deleted; long sections made the room messy; the edit looked generic and basic and the skills seemed unused in editing.

- Why the edit went out of date: an edit belongs to its exact approved visuals, narration, script and style. The update changed the drawing engine, the scenes were drawn again and the visuals approved again, so the old edit no longer matched. Now a fresh draft replays the owner's own changes (`carryForward`), each checked again.
- Music and Sound effects rows with an inspector (`audioTracks`); the density explained there.
- Polish the whole edit with Claude or ChatGPT (`polish`): up to 40 changes with the `editing.plan` skills and competitor lessons; typed requests get them too. The editing brain itself stays the free rules program.
- Remove for cancelled, failed, out-of-date and stopped renders (`RenderRoom.remove`).
- The critique, graphics, captions and craft sections fold (`editFold`).
- Tests: `npm run check` clean; full `npm test` 434 tests: 431 passed, 0 failed, 3 skipped (Windows-only). New tests: a fresh draft after the visuals were approved again carries the owner's change and not the undone one; the timeline's music row holds the score's cues with their tracks; the polish asks with its instruction, the approved editing skill and 32,000 tokens and takes up to 40 changes, and the skills are recorded; an unfinished render leaves the list and keeps its record. Browser check (Playwright, throwaway server): Narration, Music and Sound effects rows, Polish with Claude and ChatGPT, the four sections folded. Not tested: a polish answered by a live AI, Remove on Windows.

### 2026-11-04 - 0.87.0 the program fetches each video's music and story sounds itself

Owner question: Freesound is connected - will the program search and add the music by itself as needed, or must the library be filled by hand? "The program must fetch the sfx and music, beats, effects, tracks by itself as per the video and script, matching the tone, the characters and the edit."

- What was already automatic: a new score asked Freesound for its moods and every empty effect slot. What was missing: the edit never switched the new music on, the effects were twenty generic cartoon sounds, and music searches ignored the story's world.
- Story sounds (music.js): ten kinds (fire, animal, waves, rain, wind, crowd, birds, drum, clash, stone) from drawn props, crowds and new places (beds that never push out an effect); a missing story sound is left out at render (soundtrack.js).
- Only what the video needs (soundtrack.js, sound-online.js): `needs` gives Freesound the effect kinds the drawings earn and the world's music flavour; music searched in the world first, then by mood; tracks tagged with both.
- The edit follows (editing-room.js, server.js): `refreshAutoAudio` after a new score or a fill, as a program revision while the audio is still the program's; never over the owner's mix; no repeat asking.
- Who scores (soundtrack.js, public/audio-room.js, public/render-room.js): the channel setting free (default) or AI.
- Tests: `npm run check` clean; full `npm test` 433 tests: 429 passed, 3 skipped (Windows-only), 1 failed: the paid ElevenLabs effect library would have generated the 10 story sounds too (30 paid effects instead of 20). Fixed: paid generation makes only the twenty classic effects (`PAID_SFX`); story sounds come free from the library or Freesound. That test then passed, and tests/soundtrack.test.js and tests/sound-online.test.js ran 14 of 14 and the sound-library editing tests 2 of 2. New tests: story sounds from drawings and places, world music in the free score, a missing story sound left out at render; Freesound asked only for the needed effects and for tribal music first; the edit follows a newer score by itself and never over the owner's mix; the AI-score setting queues the AI score. Not tested: live Freesound searches with the new queries, a render with story sounds on the owner's library, Windows.

### 2026-11-04 - 0.86.0 drawings before approval, revoked drawings, building again with a choice, music with the draft

Owner review with two screenshots: "Approve visuals" was clickable while the scenes were being drawn again after a revoke; "Clear them" took away the row of the drawing in progress; revoked drawings could not be deleted ("from the program and the PC") or redone; "Build again" should ask first, keep or revoke the old storyboard, then offer new, old or a merge of the best scenes; and the program should add music and effects by itself while editing.

- Approve visuals (public/scene-room.js, scene-room.js): off with its reason while drawings are made or out of date; the server refuses the same.
- Clear them: never queued, running, paused, or the job whose plan is being drawn; that row shows the drawing progress.
- Revoked visuals: `deleteRevokedDrawings` (rows and files; what a current approval holds stays; footage and AI images untouched; the note cleared) and `redoRevoked` (a redraw job of every drawn shot with the revoke reason); earlier revoke reasons reach the next storyboard (`ownerRejected`).
- Building again: a confirmation with keep or replace; `compareFor` and `chooseStoryboard` (new, back to the earlier revision, or an AI merge per stretch the two storyboards split the same way; shot IDs kept so drawings carry over; cast clashes renamed; never mended).
- Editing (editing-room.js, public/editing-room.js): `autoAudio` gives a fresh draft the library's music (the free score when none is current) and effects; shown in "Who made this edit, and how" and the road.
- Tests: `npm run check` clean; full `npm test` 431 tests: 427 passed, 3 skipped (Windows-only), 1 failed: the 0.80 "finished jobs can be cleared" test, because the new Clear rule also skipped jobs that never made a plan when nothing was being drawn. Fixed (the rule only applies while a plan is being drawn); tests/scene.test.js then ran 36 of 36 passing. New tests: the 0.86 storyboard test (approval waits for drawings, Clear keeps the job being drawn, delete and redo of revoked drawings, keep/replace on build again, merge and go back), the automatic music and effects unit test, and the 0.60 sound library test now checks that a draft carries the music and effects. Browser check (Playwright, throwaway server): Approve visuals off with its reason, Redo and Delete buttons, the build-again questions, the two-storyboards box. Not tested: a merge answered by a live Claude or ChatGPT, deleting drawings on Windows, a render of an automatic mix on the owner's library.

### 2026-11-04 - 0.85.0 the stone age, drawings that finish, Ask ChatGPT and audio in the editor

Owner test of a stone-age video: "the script was of stone age but there was no scene of stone age and the objects and people was not dressed up as stone age", "the scene was too fast even they gone up before getting fully drawn", and the editor (Claude) refused music, sound effects and a stone-age background; "why there is no button of ask gpt?".

- Why it happened: the drawing vocabulary had no stone-age place, objects or clothes (the stone age existed only through an optional world kit, which one-part plans often lack); under the pen (hand or whiteboard) drawings queued one after another past the end of short shots; the editor's operations had no audio operation and it was asked Claude first by a fixed rule.
- Stone age (sketch.js, drawn-sets.js, drawn-props.js, drawn-figures.js, drawn-engine.js, scene-room.js): sets `cave` and `prehistoric`, props `campfire`, `spear`, `stone-axe`, `mammoth` (with near-miss names), outfit `fur` for stick figures and people, place words and free-draft words; `Sk.worldOf` finds a stone-age script, `Sk.worldCast` dresses story characters in hides, `worldMend` moves rooms to the cave and outdoor or medieval places to the stone-age land and dresses figures without a cast id; viewer lines stay today. `drawn-scene/30`.
- Drawings finish (drawn-engine.js): the pen's queue runs, then `PACE` speeds the pen (down to 40%) until everything ends 0.15 s before the cut; a drawing that still would not finish starts earlier.
- Editor (editing-room.js, public/editing-room.js, audio.js): one Ask button per connected AI (`ai: claude|chatgpt`), `set-audio` in the command prompt with the AUDIO settings and the video's score; music without a current ready score is refused in the dry run with the way to Room 07; the kit and world of the plan are sent; cast clothes are explained as the storyboard's.
- Not changed: the transition brain (a transition at most about every 20 s, cuts inside scenes, a drawing's own opening move is its transition); the owner can ask the editor for transitions.
- Tests: `npm run check` clean; `npm test` 429 tests, 426 pass, 0 fail, 3 skipped (Windows-only DPAPI and installer checks); new tests: the pen speeds up on a 2 s shot and keeps its pace on 8 s, the stone-age world (worldOf, worldCast, worldMend, free draft), the editor asks ChatGPT by its button and refuses music without a score while switching sound effects on. Browser check (Playwright, throwaway server): Ask Claude and Ask ChatGPT buttons, the request names ChatGPT, the answer is labelled ChatGPT. Stone-age frames drawn at 1280x720 in the stickman and motion looks and looked at. Not tested: a live Claude or ChatGPT storyboard or editor answer with the new vocabulary, a render with music and effects switched on by the editor, Windows.

### 2026-11-03 - Previews continue from their finished parts; storyboards wait for the internet; trends measured by demand (0.84.0)

- **Owner review (2026-11-03, a screenshot "drew S01B (1 of 77) · attempt 2/3"):** a preview render reached about drawing
  69 of 77, stopped, and started again at 1 on Retry, "while I raised this many times"; on a weak or lost connection the
  program should wait instead of cancelling and go on from where it was; and "trending means many views, growing
  viewership and the audience's interest", not a 57-view video that matches the topic.
- **Found:** only final masters (0.42) kept their finished parts; a preview threw its work away on any failure. A drawing
  browser that stopped answering was restarted once, then the render failed. Rendering uses no internet at all: the
  "connection" was the program's link to the local drawing browser. Storyboards paused on a lost connection (0.81) but
  waited for the owner's Resume. Trend scans kept any video inside the niche, however few its views.
- **Built:** every render keeps its finished parts and the retry continues from them ("Continue from the N finished parts");
  the drawing browser is restarted up to three times per shot; storyboards paused by a lost connection are checked every
  30 s and go on by themselves when the AI can be reached (30 minutes after each pause, at most 5 times); trend scans keep
  only videos with the views chosen (10,000 by default in the form), measure proven demand with NexLev (outliers of the
  niche's channels at 2x their usual and more), let Claude turn 3 or more of them into topic ideas without YouTube's
  approval (only NexLev's data is sent), show interest per 1,000 views with the approval, and explain on the page what
  counts as trending.
- **Tested:** `npm run check`; the full `npm test` (427 tests: 424 pass, 3 skipped because they need Windows, none failed), and the render and editing files once more after the last change (35 of 35 pass); new tests: a preview render with a drawing browser that stalls twice (restarted, not failed) and a
  stop after the first kept drawing: kept, survives a restart, the retry reuses it and makes the same file to the byte, and
  the finished render clears its parts; a storyboard paused offline keeps waiting while offline, stops waiting after 30
  minutes, and goes on by itself from part 2 when the connection is back, on the same attempt; a trend scan with 35,000
  minimum views and NexLev demand (videos under the views left out, each in-niche channel asked once, only outliers inside
  the niche with enough views, best first, NexLev units counted), topic ideas from proven demand without the approval
  (YouTube's list not sent), a scan without either still display-only. Playwright (10 checks: what counts as trending, the
  proven demand table, a 57-view video left out, topic ideas open on demand, the 10,000 default, the NexLev hint, "Continue
  from the 68 finished parts", the waiting note, no page errors) and the screenshots were looked at.
- **Not tested:** a live NexLev outliers answer (its fields are read by the same normaliser as the Competitors page), a real
  stalled browser on the owner's laptop, a real lost connection. The render that stopped before this update kept nothing,
  so it starts once more from the beginning; renders that stop after the update continue.

### 2026-11-03 - The Editing Room road and live player; 1080p and 1440p previews; trends inside the niche (0.83.0)

- **Owner review (2026-11-03, five screenshots):** the Editing Room had "no clear option where to start the render or
  the edit"; "which does the editing?"; render sizes 1080p and 1440p; "make it like a real editor ... play the timeline
  and see the video ... play button, stop button"; and trend scans that kept 2 of 24 videos (55 and 9 views), found
  gold-coin and crypto videos for "money before coins", showed "I&#39;m" in titles and gave topics outside the niche.
- **Found:** two render buttons in different cards and no order; the editor showed a render only after rendering; the
  master's preview check could not compare a 720p preview at all (FFmpeg's ssim needs the same size); the old frame
  preview did not set a drawing up the way the render does; trend searches used `order=viewCount` (most-viewed videos
  sharing any one word), only 14-30 days, escaped titles, and topic ideas were asked for from two tiny videos.
- **Built:** the Editing Room road (four boxes, one button per job) and "Who made this edit, and how"; the live player
  (viewer, ■ Stop, ▶ Play / ❚❚ Pause, frame steps, Space; drawn shots by the render's own engine from `/engine.js` with
  the render's setup, stills with the render's move, footage from its in-point, dissolves, plain captions, the narration
  as the clock, unsaved drawings checked and drawn as they are typed, painted pictures by checksum); previews at 1080p
  and 1440p with the size on the card; both sides of the master's preview check at 360p; trend searches by relevance,
  50 videos a keyword with a niche, up to a year back (90 days by default), readable titles, kept counts per keyword, a
  "Not enough to call a trend" note, topic ideas only from 3 or more videos in the niche, off-niche ideas marked, a
  channel-size dropdown.
- **Tested:** `npm run check`; the full `npm test` (425 tests: 422 pass, 3 skipped because they need Windows, none failed); new tests: the player data for drawn shots, stills, joins, captions and the narration, a drawn
  clip rebuilt the render's way gives identical data, unsaved drawings checked strictly, the engine draws it; the HTTP
  routes (`/engine.js`, player, narration, art, player-clip with the token); previews at 1080p (1080x1920 for Shorts) and
  1440p queued, an unknown size refused, a 360p preview compared with a 720p master (the old comparison fails on it,
  checked by hand); relevance order, readable titles, kept counts, the 3-video rule and the off-niche mark. Playwright on
  a real fixture edit (2 drawn shots, a still, a real narration; 19 checks: the road and its states, one Render button,
  no plain assembly, a drawn paused frame and a still with its move drawn, Play moves the playhead with sound, Pause
  holds, Stop returns, Space, an inspector change drawn before saving and checked by the program, the four sizes, "Who
  made this edit" opens, no page errors) and on the trend card (7 checks); the screenshots were looked at, in 9:16 and
  16:9. The full suite also caught a mistake made on the way: the player's picture route first reused the name of the
  painting code's own `artFile`, which broke painted pictures; it is `artForPlayer` now and both painting tests pass.
- **Not tested:** the player on the owner's PC and a long real video (77 clips; frame rate on a laptop), a live YouTube
  scan with relevance order, a 1440p render of a whole video.

### 2026-11-03 - The process tab as sketched; a stopped fix resumes where it was (0.82.2)

- **Owner review (2026-11-03, a sketch and a screenshot):** "the design you build was too generic and was too ugly";
  the sketch: one outer box, three boxes in the first row (the first without a button, the second with two buttons side
  by side at its bottom, the third with one centred button) and one box under the first. And "the process was 2 of 5
  and it was stop, when i resume it start from 1 of 5 why?" for "Drawings for 1 undesigned shots" (the long-shot fix).
- **Found:** a redraw job (the long-shot fix, a change asked in words, undesigned shots) did not keep the AI's new
  drawings. Stopped during its pictures, it asked the AI for the drawings again on Resume; the new answer described the
  pictures in other words, and finished pictures are found by their words, so it began again at picture 1. Designed
  frames were not kept by any job. The row also called a long-shot fix "Drawings for 1 undesigned shots".
- **Built:** the redraw keeps the AI's drawings with the job before its pictures (only when it drew something, so a
  deliberate retry after "no drawings" asks again) and its review chunk by chunk, and reserves nothing more for them on a
  resume; designed frames are kept (`frame:<hash>` in `plan_pictures`); the row names the job ("Drawing 4 new shots
  (long-shot fix)", "Changing S12B as you asked") and a paused one lists "the new drawings" and designed shots it keeps.
  The road is four boxes as sketched (approving the visuals and going to the Editing Room are one box), three a row and
  each as tall as its row, with a Done/Next/Later chip, "n of 4 done" and links in the text; box 2 has "Fix the long
  shots with" over Claude and ChatGPT side by side, box 3 one centred button; two a row in a narrow window, one on a phone.
- **Tested:** `npm run check`; the full `npm test` (422 tests: 419 pass, 3 skipped because they need Windows, none failed); a new unit test (a long-shot fix with four new shots, stopped by the owner during its second
  picture: paused with the drawings and the first picture kept, then resumed: the AI was asked for the drawings once,
  each picture once plus the stopped one, completed on the same attempt; the same test fails on 0.82.1); a second unit test
  (a redraw that came back without drawings fails, and its deliberate retry asks the AI again and completes); a Playwright
  check (17 checks: four boxes, row one equal, the fourth under the first at the same width, box 1 without a button, the
  caption and two buttons side by side at the bottom of box 2, one centred button at the bottom of box 3, no second set of
  buttons, "1 of 4 done" and the chips, both links jump, the paused long-shot fix row, "4 of 4 done" with Go to the
  Editing Room, two a row at 820 px, no page errors), and the screenshots were looked at.
- **Not tested:** a live Claude or ChatGPT long-shot fix stopped and resumed on the owner's PC; the road on the owner's
  screen size.

### 2026-11-03 - The long-shot fix splits the shot itself; one button per step (0.82.1)

- **Owner test (2026-11-03, three screenshots):** "Fix with ChatGPT" answered "Those scenes already have the most shots a
  scene can have (8); split them instead" for "S33A would hold 6.5 s, above the style's 3.3 s shot limit"; the top
  three steps of the road were taller than their content; the Fix buttons appeared twice (road and plan card), "keep
  one"; and the story's chapter list should be a dropdown.
- **Found:** S33's shots start on their own words; the second shot's cue came 6.5 s in, so the first shot held that long.
  The scene did not lack shots: one shot held too long. 0.82 only appended copies at the end of a scene, found no shots
  to add there, and wrongly named the scene as full. The road's grid stretched every box to the tallest.
- **Built:** the fix splits the long shot itself (new shots right after it, each with a cue on its own words, checked as
  the plan check times them; the next shot keeps its cue); evenly shared scenes get the shots their length needs; a scene
  really at 8 shots is named with "split it". Every step's button lives only in the road; the cards keep their facts.
  Compact steps in one row; "Story & engines" folded with its chapters as their own dropdown.
- **Tested:** `npm run check`; the full `npm test` (420 tests: 417 pass, 3 skipped because they need Windows, none failed); a new unit test (a scene of 11 s whose second shot
  starts on "market 2 kept", so its first shot holds about 7 s: the fix inserts a shot right after it on its own words,
  both old shots keep their IDs and the cue, the plan has no hold problems, the redraw asks for only the new shot, no
  other scene changes) beside the 0.82 fix test; a Playwright check (12 checks: Fix buttons only in the road, one draw
  button and one See the storyboard button there, no separate Review plan, the five steps in one row each as tall as its
  content, Story & engines folded, the chapters dropdown staying open across redraws, the hand box, no page errors).
- **Not tested:** a live "Fix" by either AI on the owner's plan.

### 2026-11-03 - From storyboard to editing: the road, drawing Stop, the long-shot fix, looks drawn as chosen (0.82.0)

- **Owner review (2026-11-02, four screenshots):** the 34 scenes were built but could not be seen, and the storyboard
  buttons did not say it was done; the "9 warnings" and "4 fixed before you saw it" lists opened and closed by
  themselves; "Draw all scenes" stayed after every scene was drawn, with no Stop or Resume and no "draw the remaining";
  "now all scenes are drawn, how will the editing proceed? there is no approval button"; and "I chose classic cartoon
  and storybook but it made me hand-drawn scenes, why?"
- **Found:** the board was at the bottom of the long plan card with no heading. The page redraws every 1.5 s while
  drawings run, which closed every open list. The drawing row counted only shots without a visual and always said
  "Draw all scenes", though the server already skipped finished drawings. The plan could not be approved: its own
  adaptive design chose shots of at most 3.3 s while the planner had been told 0.8-10 s, so drawn shots of 6-7 s became
  problems that block approval, and the page never said so near the buttons. On the looks: the plan check keeps every
  drawing inside the Stickman engine and the ticked looks, but a picture always entered by being traced line by line
  (looks hand-drawn), quality-first planning put a picture in many shots, and the drawing hand of the style (every
  element drawn line by line) was never shown in the channel style window, so a hand switched on earlier stayed on.
- **Built:** the road (`sceneRoad`), "See the storyboard" and the board heading, "Build again with …", problem labels
  that jump; folded lists kept across redraws for the whole program; `drawState`, "Stop drawing" (`stopDrawing`), "Draw
  the remaining", "Draw them all again" (`again`); the design pace made binding in the prompt, the part check for scenes
  with too few shots, "Fix the long shots" (`fixLongShots`, edit `add-shots`, a redraw of only the new shots); picture
  entrances by finish, the guide's wording, `fs.hand` in the channel style window, the drawing settings and a hand
  warning in Room 04, `drawn-scene/29`.
- **Tested:** `npm run check`; the full `npm test` (419 tests: 416 pass, 3 skipped because they need Windows, none failed); new unit tests (thirty one-shot scenes over the pace:
  the drawing count, 30 queued, Stop cancels the 30 waiting, "Draw the remaining" queues them again, the long-shot fix
  makes a new revision without hold problems where every scene keeps its first shot's ID and queues a redraw of only the
  new shots with its ask; a part whose shots hold over the 4.5 s pace is asked again with that finding and the plan has
  no hold problems); a Playwright check on a throwaway workspace (14 checks: the road and its fix buttons, See the
  storyboard jumps to the board, Build again, the built note, the drawing line and the hand warning, all-drawn, drawing,
  stopped and out-of-date rows, a problem label as a link, the warnings list staying open across redraws, the hand box in
  the channel window, no page errors).
- **Not tested:** a live "Fix the long shots" by either AI, the new picture entrances on the owner's real drawings (only
  the code path; the drawings are redrawn by "Draw the remaining"), and the owner's style settings themselves (whether
  the hand was on): Room 04 now shows them.

### 2026-11-02 - Storyboards that stop, resume and never lose finished work; weak internet; the busy AI's button (0.81.0)

- **Owner review (2026-11-02, five screenshots):** "when i left the program the process was at part 2 of 3 ... now
  when i start it begin at 1 of 3 why?"; what happens when the internet is lost and how long the program waits; "if
  user closed the app ... will program start from it was left? and will program start with the same mind and same
  intelligence"; make "GPT is already building" more visible and switch off the busy AI's button; what "No sign of
  life ... the job stops by itself" means; the Audio Room's effects and music as a closed dropdown; unstyled "Open
  Editing Room" buttons in the Audio, Review & QC and Render rooms; "how will we build our program to be more stable in
  low or weak internet"; a job shown at 2:26 PM in a 7:23 PM screenshot; whether tokens explode (106,740 for a 2:37
  narration); and "there is no pause or resume button ... when i press retry instead of starting from it left it begins
  from the 0 again ... make sure the stop button must stop the process".
- **Found:** a drawn-only style's planner was never told the allowed camera moves, yet each shot had to name one and the
  final check refused unknown ones; Claude guessed an allowed one, ChatGPT did not, twice. A plan that failed the final
  check cleared every finished part, so the retry began at part 1 (the map was kept). Parts, the map and pictures were
  already kept across stops, but the continuity review was not, a stopped run held the whole job's reservation (about
  610,000 tokens for three parts) as unknown, and nothing could stop a running AI. The AI apps retry a lost connection
  for a short while themselves; the program then failed the job ("interrupted, cost unknown"). The quiet message's "stops
  by itself" meant the step's overall time limit (15 minutes, or 40 ms per allowed output token: about 43 minutes for a
  64,000-token part), not a quiet limit. The 2:26 PM was when the storyboard was first asked for; the row never showed
  the retry's time. The 106,740 tokens were three parts and the continuity review of one attempt (read 57,488,
  thinking about 13,072, answer about 36,180): the drawing instructions for about 40 shots, spent where they should
  be. The waste was two whole attempts thrown away for one camera move.
- **Built:** the planner is told the moves and `mendShots` mends them; `partFindings` checks each part as it arrives
  and asks it once more with the findings; a failing finished plan keeps its parts; Stop (`AbortSignal` to Claude Code,
  Codex and the SDK) and Resume (also on the other AI) with status `paused`, the continuity review kept chunk by chunk,
  `runs` and per-run keys; honest usage for stopped runs (`spent`, `endRun`, `callLimit`) and resumed runs that reserve
  only what is left (`planNeed`); a storyboard running at shutdown is paused, not interrupted; `networkError` and the
  DNS `reachable` check (no request sent while offline), network and usage-limit failures pause the storyboard, "Check
  my connection" (`/api/net-check`); the busy AI's button off with a note, a coloured warning box, Stop under the live
  progress, paused rows with Resume, asked and last-run times, folded lists kept open across refreshes, styled
  room-link buttons in five rooms, an honest quiet message with the step's real time limit.
- **Tested:** `npm run check`; the full `npm test` (417 tests: 413 pass, 3 skipped because they need Windows, 1 failed: an older test still expected a dropped connection to mark the storyboard interrupted; it now expects the pause and Resume, and the scene file passed again, 30 of 30); new unit tests (Stop ends a running Claude Code app
  within moments and an already stopped job starts nothing; "Connection error" is named as a dropped connection and an
  offline OAuth refresh as unreached, not as a sign-in; offline is refused before anything is started; the DNS check's
  answers; a storyboard stopped during part 2 pauses with part 1 kept and at most one answer's limit held, resumes
  offline into a network pause with nothing held, then resumes online on the same attempt and asks part 1 only once;
  "push-in" is mended and named; a part with a source the style lacks is asked again alone with "Scene 31" in its
  findings); two older tests updated (a closed program now pauses; a broken single-part answer is asked once more with
  its findings); a Playwright check on a throwaway workspace (16 checks: the busy AI's button off, the other on, the note,
  Stop under the progress, the quiet wording with 42 min 40 s, asked and last-run times, Earlier attempts staying open,
  the paused row with Resume, Resume with Claude and Check my connection, the coloured warning, the folded effects
  staying open, styled room links, no page errors).
- **Not tested:** a live Stop on the owner's PC (Claude Code and Codex on Windows are ended with the process kill used
  for time limits), a real dropped connection, the DNS check on the owner's network, and a live re-ask of a part. The
  "same mind" question: a resumed storyboard uses the same AI, model, style, skills, cast, art direction and finished
  parts; the AI does not remember its earlier thinking, it reads the same inputs again.

### 2026-11-02 - A second storyboard asks first, "over budget" explained, quality-first pictures, VoiceStudio voice tags (0.80.0)

- **Owner review (2026-11-02, three screenshots):** "when i start the story board to build with claude and for testing
  i press the storyboard with gpt button and it starts to build ... it should warn and then ask"; "they saying over
  budget while i have the daily and weekly limit on both models then why"; "GPT PAINTS THEM, CLAUDE DRAW THEM what is
  means of these terms? ... when am pressing BUILD WITH CLAUDE then why GPT is showing there"; the job messages as a
  dropdown with the newest showing and a delete button; "i do not want to compromise on quality ... no matter if the
  whole video needs the model painted scenes ... at the right tight and targeted place"; and "does our program or any
  model leads or give the directions to the voice studio that which type of voice we want ... or the voice studio
  made it on its own?" (a 2 min 37 s narration).
- **Found:** the guard against two plans existed, but the first job was refused by the budget at once, so nothing was
  running when the second click came; nothing warned either way. "Over budget" was the channel's own monthly AI token
  limit in the program: a storyboard holds its planner limit for each part and the map plus the review while it runs,
  and the ChatGPT job that never reached OpenAI ("No such host is known", 0.79's case) still held about 170,000 tokens
  as an unknown charge. VoiceStudio's OmniVoice keeps only voice-design tags (gender, age, pitch, accent, whisper)
  from the instructions and drops prose, so the narration was the engine's default voice at the profile's pace; the
  voice direction had failed earlier anyway.
- **Built:** a second storyboard needs a ticked yes (`alsoWhileRunning`, 409 otherwise) after a warning naming the AI
  at work; `store.budgetMessage` with the numbers in storyboard, script and voice direction jobs, "Raise the channel's
  limit" on the row; `store.repairUnreachedJobs` at start releases the holds of jobs that never reached the AI; the
  picture choice explained ("Detailed pictures inside the shots are made by", two jobs); the newest plan job shown
  with "Earlier attempts (n)" folded and "Clear them" (`clearPlanJobs`, `cleared_at`); the PICTURES planner line made
  quality-first with a reason per shot and the ceilings raised (12 pictures, 15 natural paintings a minute); a
  VoiceStudio narrator's "The voice VoiceStudio uses" (gender, age, pitch, accent; `voiceDesign`, validated, sent
  first in every part).
- **Tested:** `npm run check`; the full `npm test` (414 tests: 411 pass, 3 skipped because they need Windows; two older scene tests first failed on the new wording and the new picture ceiling, were updated, and the scene file passed again, 28 of 28); new unit tests (a second storyboard needs the yes,
  the budget message names the channel limit, cleared jobs leave the list, unreached jobs are released once; the
  VoiceStudio voice tags are validated and sent first); a Playwright check on a throwaway workspace (only the newest
  job shows, "Earlier attempts (2)", "Clear them", "Raise the channel's limit" and the words "not your Claude or
  ChatGPT plan"; the ChatGPT window warns that Claude is building and asks with a tick; the picture choice explains
  the two jobs; a VoiceStudio narrator shows the four voice pickers; no page errors).
- **Not tested:** a live storyboard by either AI, a live VoiceStudio narration with the voice tags (OmniVoice's
  answer to them), and the planner's picture choices on a real script (the quality-first line is a prompt, judged
  only on a real plan). Saved visual settings keep their own picture numbers.

### 2026-11-02 - Lists that stay open, storyboards by Claude or ChatGPT, Operations running list, honest skill records (0.79.0)

- **Owner review (2026-11-02, five screenshots):** the sound library's Kind list "opens up but unable to select"; Room 04
  offered "Plan with Claude" while ChatGPT was connected and its window said "Ask Claude to direct the scenes" with GPT
  picked: "what is mean of this direct the scene? ... where the story board is being build ... make it like this that
  asks build story board with claude second button of gpt if both connected ... if one model hit limit the user will get
  the real message ... proceed with second model connected but firstly asking permission"; the ChatGPT plan ended
  "Interrupted · cost unknown ... Codex said: Reconnecting... 2/5 (stream disconnected before completion: No such host is
  known. (os error 11001))"; Operations' "Running now 2" was not clickable; Skills → Usage showed some records completed
  and some pending, and "the program will see every time which skills will be used in each video ... not hardcoded".
- **Found:** the page redraws every 1.5 s while any work runs, which closed an open list. "No such host is known" is
  the owner's PC failing to find OpenAI's server (no internet or DNS), so nothing was generated, but it was reported as
  an unknown charge. Only script and language jobs ever wrote an outcome on their skill-use record; every other room's
  records said "pending" for good. Skills were already chosen per job since 0.74.
- **Built:** no redraw while a list or box on the page has the focus. Room 04: a "Storyboard with …" button per
  connected AI, a window that explains the storyboard and the visuals and asks who makes the pictures, "Continue with"
  the other AI on a failed plan, the job naming its AI, "Which AI" in the other windows. `ai.js`: `kind: 'limit'` and
  `kind: 'network'` (no such host, DNS, refused) with plain words and nothing used. Operations: clickable tiles and the
  running list with last change. Skills: each record reads its job's real status and video (`jobOf`), Skills → Usage
  says it in words, and each draft lists "Skills chosen for this video".
- **Tests:** `npm run check` passes; `npm test` 412 tests, 409 passed, 0 failed, 3 skipped (Windows only). New: Codex's
  usage limit is `kind: 'limit'` and suggests Claude; "No such host is known" is "could not be reached from this PC",
  `kind: 'network'`, nothing used; Operations lists the running work with its last change; each skill use reads its
  job's real status and video (a failed script job, a finished voice direction, a job record that is gone).
  Playwright (10 checks): a focused list is not redrawn while work runs and the page catches up when it is left; Room 04
  shows "Storyboard with Claude" and "Storyboard with ChatGPT", a failed ChatGPT plan offers "Continue with Claude",
  the window explains the storyboard and the visuals and asks who makes the pictures; the Operations tile is a button
  that opens the running list; no page errors. Not tested: a real storyboard by ChatGPT or Claude, a real usage limit.

### 2026-11-01 - VoiceStudio without the 5-minute cut-off, attach your own voice-over, live narration, real sound sources, Freesound by need (0.78.0)

- **Owner test (2026-10-31, four screenshots):** "now i have accepted the license on voice studio software and also
  generated the test audio on the voice studio program and when i ran the test on the program it failed 2 times and
  also i tested the claude narration it also get failed why?"; the Generate audition and Direct the voice buttons were
  not placed well; "add the delete or clear button" for the retry rows; show the voice generation live like the script;
  "there is no option to attache the file of voice over"; "will the scenes be directed after the voice over approval?";
  the music source setting named Pixabay and the YouTube Audio Library while the sounds came from Freesound; a
  Freesound fill added 9 and failed with "Freesound did not answer"; "the program will find the music and sfx as per the
  need of usage".
- **Found:** VoiceStudio's speech route answers only when the whole part has been spoken and encoded, and Node's fetch
  (undici) stops waiting for an answer to start after 5 minutes, which a laptop processor exceeds; the program reported
  "did not answer" while VoiceStudio was still reading, and hid the cause. The voice direction gave Claude about 60
  tokens a sentence while its thinking counts against the same limit, so the answer was cut off and unreadable. The
  Freesound music searches (40 results sorted by downloads) ran past the 30-second limit; Freesound's own limit
  (60 a minute, 2,000 a day) answers HTTP 429, which never happened.
- **Built:** `loopbackFetch` (plain HTTP on this PC, our own clock: 45 minutes a part, 10 for the test), `studioDown`
  (not running, closed while working, too slow), 1,200-character parts, a timed test sentence with processor routing
  and minutes per 1,000 words. Voice direction with 8,000 + 150 tokens a sentence and named failures. The Voice Room
  card: status top right, "1 · How it is read" and "2 · The narration" with Generate audition and Attach my voice-over
  side by side; `VoiceRuntime.attach` + `store.recordUploadedNarration` (raw upload up to 500 MB, converted to WAV, the
  same real-audio checks with the script's length, provider `upload`, free, current while the script is, never a test
  voice); "Clear them" (`clearVoiceJobs`, nothing deleted, unknown charges stay); live narration part by part with a
  note on why a local voice is quiet; the approved take links to the Scene & Visual Room. Audio: real sources named
  (`bySource`), ElevenLabs only when connected and its fields only when chosen; Freesound failures named, one search a
  second, music searches of 25, one more try for slow, throttled or server-side failures; a new score of a library
  family asks Freesound by itself (`scored` → `autoFill`).
- **Tests:** `npm run check` passes; `npm test` 411 tests, 408 passed, 0 failed, 3 skipped (Windows only). New: the
  loopback client waits for a slow local answer, stops on its own clock and refuses anything but this PC; not running,
  closed while working and too slow are named; the test speaks a timed sentence; the direction has 8,000+ tokens and a
  cut-off, a wordy or an empty answer says so; an attached file is refused without a narrator, rights or an audio type,
  a 3-second file for a whole script fails the length check, a right-length file is a validated take that is approved,
  hands off to the scenes, stays current under a newer narrator and is not a test voice; clearing hides only attempts
  that went nowhere and lets a fresh one start; a narration's parts, joining and checks reach the live list; Freesound
  timeouts, 429 and refused keys are named, a slow search is asked once more and answers, a new score's moods are
  filled by "Program (automatic)", quiet without a connection or while an import runs, and the library counts its
  sources. Playwright (18 checks): the Voice Room card with two numbered steps and its three buttons inside the card,
  Generate and Attach side by side, a real file attached through the dialog and listed as a checked take and free, a
  failed attempt cleared, live narration with its quiet-time note and the Working now strip, the Audio settings naming
  "Freesound: 2 tracks, 1 effect" with ElevenLabs hidden, no sideways scroll at 390 px, no page errors. Not tested: a real
  VoiceStudio reading on the owner's PC, a real Claude voice direction, real Freesound searches.

### 2026-10-31 - Scripts in order, live progress, approve from the AI's script, Room 01, change a shot with words (0.77.0)

- **Owner review (2026-10-31, five screenshots):** "why the hook is not getting perfect while the program is analyzing
  the hook the weak then why program is not leading the model that is writing script that in which order or how the best
  script will be written and while writing scripts does the skills will be being used?"; the Voice Room's two buttons
  did not fit on one line, VoiceStudio failed with "Licence not accepted for k2-fsa/OmniVoice,
  eustlb/higgs-audio-v2-tokenizer" while Connections passed, and three tries still said "Paid attempt 1/3"; "what is
  script&brief room while i have approved the script but nothing appear here"; "THAT USE CANDIDATE MUST BE THE EDIT DRAFT
  BUTTON AND BESIDE IT APPROVE SCRIPT BUTTON"; the "6-scene planning scaffold"; "show a progress bar or a live script
  writing ... the live process of each work being done or in progress in each room".
- **Found:** the writer was told the length and "begin with the hook" but never what a hook is (the scorer wants 9-24
  spoken words) or the order the retention check reads; the approved skills did reach both writers. The VoiceStudio
  test only listed voices, and VoiceStudio checks a model's licence only when it speaks. A free VoiceStudio failure
  never counted as a paid attempt, so the counter stayed at 1, but the label said "Paid attempt". Room 01 was a static
  contract page. The scaffold was the old rough storyboard, used by no later room. No job reported progress.
- **Built:** `SCRIPT_CRAFT` (hook, promise, value best first, re-hook, payoff, one call to action) in every script
  request, the second writer judges against it, and `craftNotes` (hook score and failed retention checks) go to the
  partner and the revision. `live.js`: steps, signs of life and the streamed answer of the script writer and the scene
  planner (Claude Code `--include-partial-messages` only for those jobs; streamed pieces are not kept, so they never
  count against the reply size; stdout decoded as UTF-8), a "Working now" strip on every page with renders and voice
  jobs, render cards saying when they last moved. "Edit draft" and "Approve script" under the AI's script
  (`approveCandidate`); an empty draft with a candidate shows only the candidate; the scaffold left Content Studio and
  an approved draft lists its next rooms. Room 01 lists drafts and AI scripts in, approved scripts out with the next
  step. Room 04 "Change with words" (`changeShot`, `ownerAsks` in the continuity review). The VoiceStudio test says one
  word with each engine its narrator profiles use; voice jobs carry `provider` and `charge` ("Free on this PC", "Not
  charged"); the script row keeps its status and button on one line.
- **Tests:** `npm run check` passes; `npm test` 405 tests, 402 passed, 0 failed, 3 skipped (Windows only). New: the
  writer's prompt carries the order and hook rules, the partner and the revision get the hook score and the failed
  retention checks, a strong draft adds none; Claude Code streams the answer in pieces to the live view (thinking counts
  as a sign of life) and without a live view nothing changes; the live list follows steps, words, notes and forgets a
  finished job; a candidate is approved in one click only with the rights confirmed, never over a newer or approved
  draft; "Change with words" refuses designed shots and short requests, the request reaches Claude as `ownerAsks`, and
  every shot keeps its ID; the VoiceStudio test sends one spoken word and fails with the licence message where the Voice
  Room would. Playwright (16 checks): Room 01 lists the draft and the approved script with "Voice Room →", the "Working
  now" strip and the draft's live block (step, bar 43%, words, preview, a quiet job named), "Edit draft" and "Approve
  script" on one line with no empty-draft checks, no scaffold, next steps on the approved draft, the Voice Room status
  and button on one line and readable, a VoiceStudio take "Free on this PC", no sideways scroll at 390 px, no page
  errors. Not tested: real Claude Code streaming on Windows, a real VoiceStudio with and without the licence, a live
  scene plan or "Change with words" with real Claude.

### 2026-10-31 - Trend scans match a niche of subject and angle (0.76.0)

- **Owner test (2026-10-31, one screenshot):** a stickman channel about "stone age finance" scanned the keywords stone
  age and finance and got "Global Finance Awards", "Queens of the Stone Age" and kids' songs: "in topics it gave me
  totally different and out of the book thing ... if style is stickman selected then program should be able to search
  for that the style and niche is finance but stone age word is being used so the program had to give the stone age
  finance YT channels and the topics on finance."
- **Found:** each keyword is one YouTube search, so a lone broad word finds everything with it; and the 0.73 niche
  filter kept a video that named any one niche word ("finance", "stone", "age").
- **Built:** topic, angle and look words per scan; a video must name a topic and an angle phrase (whole phrases);
  look words mark "same look" with a Look filter; "Suggest words and keywords with AI" fills the three lists and joined
  search phrases from the channel's niche, audience and style (one small request inside the channel's limit, owner's
  words only); the keywords hint asks for joined phrases; topic ideas must join subject and angle and suit the style.
- **Tests:** `npm run check` passes; `npm test` 402 tests, 399 passed, 0 failed, 3 skipped (Windows only). New: the
  owner's four off-niche titles are left out and three joined titles kept, "stone" alone never matches "stone age", a
  scan keeps only the video naming both, look words mark it, the AI suggestion fills the lists inside a settled
  reservation and reads the niche and style, angle words without topic words are refused. Playwright with a stand-in
  Claude Code: the scan window asks the three lists, the AI fills them and the joined keywords and says why, no page
  errors. Not tested: real YouTube results for the suggested phrases.

### 2026-10-31 - Freesound fills the library and a video's music by itself; the Scans list (0.75.0)

- **Owner request (2026-10-31, one screenshot):** "check the scans tab why it is looking weird fix that. and as now i
  have api key of freesound and that is connected in program with api now why i had to do all the work manually like
  finding and adding music, sfx the program should be able to search into the program into the sound library where is
  browse option and program should add the sfx the most used sfx into the audio room in production panel".
- **Found:** the 0.74 tick box became the first child of the history row's grid, so the scan's text fell into the 10 px
  column (one word per line). Freesound could already fill empty effect slots, but only from one video's Audio room and
  by best rating; music had no automatic fill at all.
- **Built:** rows with a tick get their own columns. `queueFill` now also fills music: every mood family the music
  picker uses with fewer than `perMood` tracks gets the most downloaded CC0/CC BY tracks of at least 45 s; effect slots
  take the most downloaded sound. "Fill my library from Freesound" on the Sound library page (effects and two tracks
  per mood); "Find music for this video on Freesound" in the Audio room (the score's moods, three tracks each), after
  which the video's music is picked again (`repickTracks`, a new score revision only when a track changes).
- **Tests:** `npm run check` passes; `npm test` 401 tests, 398 passed, 0 failed, 3 skipped (Windows only). New: one
  click fills 20 effect slots and 11 moods with the most downloaded sounds (31 searches), a second fill is refused,
  a video's moods are read into families (warm already counted through calm tracks), the fill calls the video's
  re-pick; with real FFmpeg, re-picking keeps the score when nothing better exists and takes a better new track as a
  new revision. Playwright: the Scans rows have room (text 662 px wide), ticking works, the Sound library shows the fill,
  no sideways scroll at 390 px, no page errors. Not tested: real Freesound searches (the quality of its music varies;
  the most downloaded tracks are taken, and any can be switched off or changed per cue).

### 2026-10-31 - Connections that sign in and say why; skills per request; delete and export on the lists (0.74.0)

- **Owner request (2026-10-31, two screenshots):** "when i connect gpt and after a few while when i test the gpt it says
  test failed why? and also same for the claude ... when i tried to setup claude i click save button and nothing
  happens"; "check for the connection setup"; "we have 122 skills of script writing ... why still program using 19? ...
  on which bases the program will ... check which skill ... or the program is hardcoded ... program should be able to
  explore the skills related to the job ... and choose those for more effective output on any job"; "what is concern
  and use of the Research briefs section"; "add the delete all, delete the selected and export file button that will
  ask user if user want to export as pdf, word files or csv ... in trending topics ... content studio even on all those
  tabs where there is need"; and again whether Freesound finds music and effects by itself.
- **Found:** the program shared the Codex app's ChatGPT sign-in file; ChatGPT's refresh token works once, so the two
  signed each other out ("test failed after a while"). Both CLIs' error output was thrown away, so an old Claude Code
  (unknown flag), a nested Claude Code session or a missing sign-in all read as "not logged in". Claude Code from npm
  (`claude.cmd`) was not found; a moved Codex app was remembered until a restart. A connection test's error was written
  into the YouTube research panel, and one running test silently blocked every other Test click. Saving a Claude
  subscription connection did not test it. Skills were chosen in a fixed order (pin, origin, priority), so every
  script got the same 19; with all 122 script skills the brief would be about 24,000 tokens per request, half of them
  program rules rather than writing advice.
- **Built:** clean CLI environment and stderr reasons (`cliEnv`, `cliProblem`); the npm install found; apps looked up
  again; free `status()` checks (version, sign-in, Console key named) before each test's questions; the program's own
  ChatGPT sign-in folder; "Sign in to Claude" (Claude Code's own login in a window, the card polls and tests) started
  by saving; results and errors on their card; relevance-ranked skills per request (`rankSkills`, context from every
  job, area spread, templates as alternatives, format and engine filters, reasons recorded and shown); `manage.js`
  list tools on Trending topics, Content Studio, Niche Factory and Research briefs (delete ticked or all shown, export
  PDF via the PC's browser, Word, CSV); Content Studio deletes mark drafts removed so usage stays, and drafts that
  became videos are kept; Research briefs explains itself.
- **Tests:** `npm run check` passes; `npm test` 400 tests, 397 passed, 0 failed, 3 skipped (Windows only). New or extended:
  the CLIs run without a parent session's variables (the subscription token kept), an old Claude Code's unknown flag
  is named with "claude update", a signed-out or Console-key Claude Code is refused before any question, an old one
  without auth status still tests, Sign in to Claude goes straight to the test or waits for the sign-in window and
  then tests, Codex keeps the program's own sign-in folder and names a missing or used-up sign-in; skills follow the
  request (the mystery script gets the case-file structure, a Short gets none of the long-form-only skills, a
  Stickman plan none of the anime, whiteboard or footage rules, the same request the same skills, reasons recorded);
  list deletes keep running work, finished videos and usage records, exports give CSV (byte-order mark, formula
  cells as text, the 30-day note), Word and PDF, and the routes need the page's token. A real PDF was printed through
  Chromium (Urdu text correct). Playwright on a scratch workspace with a stand-in Claude Code passed 15 checks (saving
  the Claude subscription tests it by itself, version and subscription on the card, no error in the research panel;
  Content Studio tick, CSV export of the ticked draft, delete; Niche Factory ticks; Research briefs explains itself;
  Skills explains the choice; no page errors; no sideways scroll at 390 px). Not tested: the real Claude Code and
  Codex sign-in windows on Windows, and the owner's own ChatGPT and Claude plans.

### 2026-10-30 - Fixes from the owner's tests (0.73.0)

- **Owner request (2026-10-30, four screenshots):** "check this error ... intrupted user unknown"; "the claude is not
  loged in while i have run the channels audit ... why it says claude is not connected?"; "make the script writing
  process easier in content studio ... ask claude to write ... both models will write the script but if we have only 1
  model then that model will do all the stuff ... or attach your script ... paste the script and also attach the pdf,
  txt or MS word file"; "make the skills as the main built in skills ... each user adding his skills will remain to its
  own pc"; "how much the skills will enhance the output quality?"; trending topics "give the titles on the keywords
  out of the topic", "how many subscribers the channel" has with topics from channels "the same subscribers or less",
  and a niche choice ("find from the niche and other will be from niche we are working on"); "nothing is written but it
  asking for submit for review"; "export planning file should be in either pdf or word file"; "lenght 78 why? and from
  those numbers came?"; and whether the program finds Freesound music and effects by itself.
- **Found:** the Claude Code connection test asked only the support model, while scripts run on the AI team's models;
  any Claude Code error mentioning "login" was shown as "not logged in" (Claude Code's message for a model the plan does
  not include ends with "run /login"); every failure after the process started became "interrupted, usage unknown" and
  used a paid attempt. The channel audit (competitor scan) uses NexLev and the YouTube API only; Claude writes the
  blueprint afterwards. With every skill approved, a script job carried 3 of 122 skills (the brief was full at 1,800
  bytes). "Submit for review" showed on drafts that could not enter review. The hook numbers read only the hook line.
- **Built:** `claudeCodeRefusal` shows Claude Code's own words and names a model the plan cannot use, a sign-in, a usage
  limit or an output limit; such refusals are `nothingUsed` (plain failure, reservation released, no paid attempt) and
  `Ai.counted` marks a job started only after an answer or an error that may have used something; a sign-in refusal
  marks the connection test failed. The Claude Code test asks every model the connection is used with. Codex and the
  Claude API name their refusals the same way. Content Studio: "Ask AI to write" (both AIs together or the one
  connected, as the AI team says) or "Add my script" (typed, pasted, .txt, .pdf through pdfjs-dist 6.4.299, .docx
  through our own reader; `documents.js`, `/api/script-file`); an empty hook takes the first sentence; "Submit for
  review" only when nothing blocks; the planning file is a Word document. Hook scores list what each number found.
  Built-in skills come approved with the program on every PC (`approveBuiltins`); the owner's own skills stay on this
  PC and need approval; briefs per job (script 12,000 bytes, scene 14,000, voice 8,000, audio 6,000, competitors
  4,000), job-first order, script token limit grows by the brief; the Skills page shows "Skills in every request"
  (script 21, scene 21, voice 12, audio 7, competitors 6 with everything approved). Trending topics: niche choice (a
  channel's niche or another), niche words, the owner's channel size; videos outside the niche, from bigger channels
  or with hidden sizes are left out (shown on request, never sent to Claude), 50 results per keyword when sized, and
  Claude's topics must stay inside the niche (Reddit ideas too). The full test run found that, with every skill
  approved, the daily research brief no longer fitted its token limit and was refused; its limit now grows by the
  skill brief, like the script job's.
- **Tests:** `npm run check` passes; `npm test` 396 tests, 393 passed, 0 failed, 3 skipped (Windows only). New or extended:
  Claude Code refusals (signed out, a plan's model, usage limit, generic error) and when a job counts as started; the
  connection test asking every model; documents (TXT, UTF-16, DOCX round trip, PDF paragraphs, refusals, the planning
  blocks); the Word export and `/api/script-file`; hook score reasons; built-in skills approved with the program, own
  skills still drafts and retired skills not revived; trend scans inside a niche and channel size with only kept videos
  sent to Claude. The first full run found the research brief refused with every skill approved (fixed). Playwright on
  a scratch workspace passed 25 checks (Content Studio choices, attach a text file, no Submit while empty, reasons in
  the craft check, the Word download; Skills tabs and reach table; the scan dialog's niche and size, kept and left-out
  videos; no page errors; no sideways scroll at 390 px). Not tested: a live Claude Code refusal on the owner's plan, a
  real YouTube scan with a niche, real PDFs and Word files from the owner, and how much the larger skill briefs change
  a live script.

### 2026-10-30 - Free VoiceStudio test voices (0.72.0)

- **Owner request (2026-10-30):** "i have no gemini api as it would be extra i do not want gemini watcher ... analyze
  this repo completely and lets proceed with the program free voice models for testing the program voice"
  (https://github.com/debpalash/VoiceStudio).
- **Decided:** no Gemini watcher (recorded in build-status decisions; competitor looks are still learned from NexLev
  data, notes and style studies of local files).
- **Built:** connection `voicestudio` (no key) to the VoiceStudio app on the same PC at `127.0.0.1:3900`; its test
  reads the ready engines and saved voices. Narration through VoiceStudio's OpenAI-style speech endpoint (WAV, pace,
  the voice direction's instructions), parts of at most 2,500 characters, up to 30 minutes each, a failed part costs
  nothing. The narrator window fills in model `tts-1` and voice `default` and asks for test-only use instead of
  commercial use. Room 11 refuses to upload any master or edition narrated by a VoiceStudio voice. VoiceStudio is
  AGPL-3.0 and its default voice weights are non-commercial: nothing of it is copied or bundled
  (research/voicestudio.md, CONNECTORS.md).
- **Tests:** `npm run check` passes; `npm test` 391 tests, 388 passed, 0 failed, 3 skipped (Windows only). New: the
  speech request (address, no key, WAV, speed, instructions, nothing marked paid), the licence (403), loading (503)
  and not-running messages, the voice list, the keyless connection and its test, the test-only narrator profile, and
  the upload refusal for an approved VoiceStudio narration. Playwright with a stand-in VoiceStudio on port 3900
  passed 9 checks (no key field, the connection test reads the engines, the narrator window shows `tts-1`, `default`
  and the test-only box, the profile saves as a test voice, no page errors, no sideways scroll at 390 px). Not
  tested: the real VoiceStudio app (not installed here), its sound quality and speed on the owner's laptop.

### 2026-10-30 - claude-youtube skills, skills in three more jobs, music lessons (0.71.0)

- **Owner request (2026-10-30):** wire the competitor music lessons and make a visual guide; explain how Claude learns
  a competitor's editing, visuals, voice and colours without seeing the videos; use claude-video to watch videos;
  analyse claude-youtube "from its core to working process" without missing any skill or feature and update our
  skills from it; analyse yt-dlp and youtube-transcript-api.
- **Built:** the music supervisor receives what the approved competitor blueprint learned about music and sound
  (`musicGuidance`, `musicLessons`). claude-youtube (MIT, `84c3fa6`) is restated as 46 draft skills
  (`skills/youtube-growth.json`, 9 pin-only channel types) and 7 existing skills got new pack text; a changed builtin
  skill now arrives as a new draft revision beside the approved one (never over an owner revision). Approved skills
  reach the competitor analysis, the music score and niche suggestions, each logged in `skill_usage`. The brief sends
  the steps of a skill without do rules (75 skills had reached prompts with only their avoid list and checks).
  yt-dlp and youtube-transcript-api are read only (YouTube's terms and the API audit); the Gemini watcher is written
  up as an owner decision. File-by-file map in research/claude-youtube.md. A visual guide of the whole process was
  published as a private page for the owner.
- **Tests:** `npm run check` passes; `npm test` 390 tests, 387 passed, 0 failed, 3 skipped (Windows only). New or
  extended: the pack seeds as 46 drafts with clean quality notes; an updated pack skill arrives as a draft beside the
  approved one, an owner revision is untouched, re-seeding adds nothing; a skill without do rules sends its steps; the
  competitor analysis, the Room 07 score and niche suggestions carry and log their skills; the music lessons reach the
  music prompt. A database seeded with the 0.70.2 packs gained exactly the 7 updated skills as drafts. Playwright on a
  scratch workspace: the claude-youtube pack card shows 46 drafts, its review window lists the new skills and channel
  types, 499 drafts in state, no page errors, no sideways scroll at 390 px. Not tested: a live Claude answer with
  these skills, the owner's own database.

### 2026-10-30 - Keep or delete a channel's style and settings (0.70.2)

- **Owner request (2026-10-30):** "while deleting channel ask from user if user want to delete the settings and style of
  the channel or wants to keep them ... if user select save then the style, data and the settings will remain save and
  program will tell the user where the data is saved."
- **Built:** the family card's Delete asks "What happens to its style and settings?". Keep them (the default): the
  channel's own style stays in Editing Engines under "Versions of this engine" (a new channel with the same name picks
  it up again), its settings and work records are saved as one JSON file in the data folder's `saved-channels`
  folder (secrets left out), its files stay; the families page shows the file, the styles and the folders until "Got
  it". Delete everything: its own style copy (unless another channel uses it) and its folders of files go too. There is
  no button yet to bring a saved channel back from its file.
- **Tests:** `npm run check` passes; `npm test` 388 tests, 385 passed, 0 failed, 3 skipped (Windows only); a new test
  keeps one channel (the record file has the family, its competitors and its style; the style copy and the files stay)
  and deletes another with everything (its style copy and both folders of files go; the engine, the other channel's
  files and the style history guard stay); a Playwright check passed 10 checks (the choice with keep preselected, the
  work listed, the saved path shown and the file there, the style kept, the note closes, delete everything removes the
  style copy, no page errors, no sideways scroll at 390 px). Not tested on the owner's own data.

### 2026-10-29 - Deleting a family with its work (0.70.1)

- **Owner request (2026-10-29):** "Finance already has work (1 style assignments, 3 competitor picks), so it cannot be
  deleted ... this channel was a dummy ... if user want to delete the user will get a warning while deleting and if
  user will allow then that channel family will be deleted."
- **Built:** the family card's Delete lists the family's work with a warning (what goes, that videos on YouTube stay
  there, that only an earlier backup brings it back, that archiving keeps it) and a tick "Delete all of this too";
  with the typed name and the tick the family and every record that belongs to it are deleted in one transaction
  (rows with its family ID and everything hanging off them by foreign key, history tables included); running or
  waiting work blocks it; other families are untouched. Files in the data folder and the channel's saved style copy in
  Editing Engines stay.
- **Tests:** `npm run check` passes; `npm test` 387 tests, 384 passed, 0 failed, 3 skipped (Windows only); a new test
  deletes a family with a script, a history table that refuses deletes, a row hanging off it and a job (a running job
  blocks it; after the tick 4 records go, the other family's script and history stay and the history guard is back); a
  Playwright check of the owner's case (a style assignment and 3 competitor picks) passed 8 checks: the warning lists
  the work, nothing goes without the tick, with it the family goes and the other channel stays, an empty family shows
  no warning, no page errors. Not tested on the owner's own data.

### 2026-10-29 - The Motion Graphics engine and niche suggestions (0.70.0)

- **Owner review (2026-10-29), points 3 and 10** (the rest shipped in 0.69.0). Point 3: "what is mainly atelier
  engine? ... rename it with motion graphics engine ... name the anime as html render and also make this too so user
  can also mix motion graphics and html engine". Point 10: the Niche Factory should suggest niches itself - sub-niches
  of our niche from our competitors, with more chance to go viral, or new niches on the rise - using the YouTube API,
  NexLev, Reddit scans and screenshots.
- **Built:** the Atelier engine is shown as Motion Graphics everywhere the owner sees it (engine card, launch style
  through launch library v13, editor, channel window, Room 04); its finishes are Motion graphics, HTML render (the cel
  anime of 0.68) and the new Mix, where each designed shot names its finish, one finish per scene, both in one colour
  script (DRAWN-SCENES.md section 34). Niche suggestions: "Suggest niches" asks Claude once for 3-8 sub-niches of a
  channel or new niches on the rise, from the evidence the owner's scans already hold (competitor scans and hit
  keywords, Reddit and YouTube trend scans, NexLev discoveries, screenshot reads; YouTube only with the derived-use
  approval), each with why it is rising, the chance to spread, the competition, how we win and its evidence; "Create
  niche idea from this" fills the idea form (NICHE-FACTORY.md "Niche suggestions").
- **Tests:** `npm run check` passes; `npm test` 386 tests, 383 passed, 0 failed, 3 skipped (Windows only); new tests
  of the Mix finish (direction, frames, the contract per frame, the planner guide, the style) and of niche suggestions
  (sub-niches from a channel's competitors and a Reddit scan, YouTube left out without the approval and used with it,
  an invented ref and copied wording refused, a withdrawn approval makes the job stale before anything is sent, the
  30-day purge, tokens counted against the Niche Factory limit); a Playwright check on a throwaway workspace passed 14
  checks (the suggestions card and window, a finished suggestion with its evidence, the prefilled idea form with the
  channel's competitors, Editing Engines naming Motion Graphics, the three finishes in the channel window, no sideways
  scroll at 390 px, no page errors). Not tested: a live Claude suggestion and a live Mix video (they need the owner's
  Claude connection and go-ahead).

### 2026-10-29 - Editing Engines, competitors on their page, the ChatGPT sign-in (0.69.0)

- **Owner review (2026-10-29, eleven points with screenshots).** This release answers points 1, 2, 4-9 and 11;
  point 3 (the Atelier name, an HTML render finish and a mix) and point 10 (niche suggestions) follow.
- **Built:** Room 03 renamed Editing Engines and showing the engines only (channel copies folded inside their engine;
  no channels, history or invalidations in the room); the channel page shows the channel's style per language, the
  language override ("Give a language its own style"), fallback, removal and a folded history that explains decisions
  and what a change made out of date; the channel style window lists each engine once with the current style apart.
  Fixed: the assign, override and fallback windows did not open since 0.66.1 (a removed helper). Competitors: links are
  added and deleted on the page, steps jump to their cards, the channel page's competitor step opens the Competitors
  tab. Connectors: "OpenAI API key" and "ChatGPT subscription (sign in ...)"; saving the subscription opens ChatGPT's
  sign-in through Codex and tests the connection by itself.
- **Tests:** `npm run check` passes; `npm test` 384 tests, 381 passed, 0 failed, 3 skipped (Windows only); new test of
  the ChatGPT sign-in with a fake Codex (signed in then tested; a cancelled sign-in says why; only ChatGPT signs in);
  a Playwright walk-through on a throwaway workspace passed 21 checks (window, channel page, override window, the
  competitor step, add/refuse/delete links, step jumps, Editing Engines, connector names and the sign-in start). Not
  tested: a real `codex login` on the owner's PC.

### 2026-10-29 - The Atelier anime finish and the colour-dip cut (0.68.0)

- **Owner request (2026-10-29):** deeply analyse blixvip/html-anime (anime made with HTML code) and add its features
  and skills to the Atelier engine wherever the engine is missing something or not delivering, with some finishes.
- **Read:** the whole repository at `6c7edaf` (research/html-anime.md): the shot sheet, the closed colour scripts, the
  cel, timing, camera and render skills and the example film's colour-dip cut. What Atelier lacked: no people, smooth
  tweens instead of drawings, no shot roles, budgets or closed palette, no cut of its own.
- **Built** (DRAWN-SCENES.md section 33): the Atelier anime finish (style choice with a colour script; anime direction,
  shots with drawing budgets and one sakuga shot per scene; the anime frame-worker contract; checks for drawing swaps
  and colours outside the script; people drawn in anime shots), and the `dip-colour` transition for every engine
  (through the colour script's accent). 10 draft skills (skills/anime-craft.json, 453 builtin skills); MIT notice in
  vendor/html-anime.
- **Tests:** `npm run check` passes; `npm test` 383 tests, 380 passed, 0 failed, 3 skipped (Windows only). New:
  tests/atelier.test.js (2), tests/scene.test.js ("anime atelier", end to end with a fake Claude),
  tests/render.test.js (the colour dip renders through the accent), tests/editing.test.js (owner dip colour and its
  guard); the channel window, the library and the editor clicked through in a real browser; a hand-written test shot
  rendered in the browser to prove drawings on twos, a rain layer and the push work. Not tested: a live Claude frame
  worker drawing an anime shot (no Claude key here).

### 2026-10-29 - Painted pictures drawn by the whiteboard hand (0.67.0)

- **Owner request (2026-10-29):** deeply analyse letuandat131/whiteboard-animation-vi ("more accurate and more stable
  and more advanced" hand sketch animation) and upgrade our hand-drawn engine with its skills and brain.
- **Read:** the whole repository at `c689bf7` (research/whiteboard-animation-vi.md): its line map, line order on a
  grid, colour regions, colour route and contact timing; what it had that we lacked (a painted picture only wiped in
  as a card on our whiteboard).
- **Built** (DRAWN-SCENES.md section 32): `drawn-reveal.js`, a JavaScript port of that brain (subject found by a
  border rule instead of its segmentation model; white paper left clear), used by the drawing engine on the whiteboard
  and under the drawing hand: lines first in a sensible order, then the colours brushed in lane by lane, the hand
  lifting between strokes and carrying the colour; a held painted place is not drawn again; the planner is told.
  7 draft skills (skills/whiteboard-craft.json, 443 builtin skills); licence notice in vendor/whiteboard-animation.
- **Tests:** tests/reveal.test.js (2 tests, one in the real drawing browser). Contact sheets of a whiteboard card, a
  whiteboard backdrop and a Stickman card looked at frame by frame. A 1024x768 picture plans in about 1.7 s in the
  drawing browser (once per picture); a frame costs about 2 ms.

### 2026-10-29 - Tidier family cards, Style Library and Competitors page (0.66.1)

- **Owner review (2026-10-29, with screenshots):** the Delete button sat outside the family card; the Style Library
  should show the engines side by side with Approved / Not approved tabs, each engine's settings listed, and its
  description and abilities only on hover; the Competitors page looked messy for new users. Screen only, no feature
  removed.
- **Built:** family card buttons, languages and figures wrap inside the card. Style Library: tabs Approved (a style
  with an approved revision) and Not approved (it opens there while nothing is approved), style tiles in a row, the
  chosen tile's settings one per row (engine, looks, hand, picture type, film, grade, AI design, canvas, pacing,
  transitions, captions, fonts, visuals, audio) with the visual rules folded, and the summary, best-fit and engine
  abilities in a hover box. Competitors: a four-step road (channels, read, blueprint, approve), each channel as its
  own card with a folded "Learn from this channel" chooser (picked subjects shown in its summary, the 14 subjects
  grouped in Voice, Script, Editing, Visuals and Packaging inside), a short blend (what is learned from whom, then
  one "100% your own" line), and the approved guidance, watch and data budget in the side column.
- **Tests:** `npm run check` passes; `npm test` 378 tests, 375 passed, 0 failed, 3 skipped (Windows only). A Playwright
  check on a throwaway workspace passed 16 checks (every card button inside the card, tabs, tiles in a row, settings
  per row, hover box, chooser grouped and kept open while ticking, blend lines, the save button) with no page errors.

### 2026-10-29 - The program on other Windows PCs; the Gemini question (0.66.0)

- **Owner questions (2026-10-29):** can the Gemini subscription make the pictures, or is the Gemini API needed; and
  make the program work on other PCs (answers: Windows PCs only, each starting fresh).
- **Gemini, researched:** the Gemini API lists no free tier for any image model (Google's pricing page, checked
  2026-10-29); paid images cost about $0.034 (Nano Banana 2 Lite), $0.067 (Nano Banana 2) or $0.134 (Nano Banana Pro)
  each at 1K. The Gemini app subscription has no supported route for a program: Gemini CLI's Google sign-in for Pro and
  Ultra was retired in June 2026 in favour of the Antigravity CLI, whose built-in image tool in headless use is not
  confirmed as allowed by Google, and Google banned accounts that connected third-party agents in February 2026.
  Nothing was built for Gemini; ChatGPT stays the painter.
- **Built** (docs/INSTALL.md): `Install Control Room.cmd` (Node 24 and FFmpeg 9.0.2 essentials into `runtime\`, each
  checked by SHA-256; Git through winget when missing; the folder linked to GitHub; packages; a desktop shortcut;
  the start), `Update Control Room.cmd` (fast-forward only, never over local changes), and the launcher using the
  installer's Node and FFmpeg. Checked here: nodejs.org's Node 24 list (node-v24.22.2-win-x64.zip), the FFmpeg package
  and its published checksum (they match), its features (libass, libx264, fontconfig, freetype), and the git linking
  sequence on a copy (untracked data and runtime folders kept).
- **Tests:** `npm run check` passes; `npm test` 378 tests, 352 passed, 0 failed, 26 skipped (browser or Windows only);
  new tests/install.test.js. Running PowerShell here was refused by the environment's safety check, so the scripts
  themselves have not run: their first run is on the owner's Windows PC.

### 2026-10-29 - Competitors read in one go, finer subjects to keep (0.65.0)

- **Owner request (2026-10-28):** "analyzing and reading the competitors as the links will be added and then for each
  competitor the desired subject will be chosen like what user liked from each competitor and program should be able
  to read that competitor and to adopt the style".
- **What already existed:** competitor links per family, scans (NexLev, YouTube), Claude's blueprint under the 30/70
  rule, per-channel picks (5 subjects), style drafts from the Editing picks, style studies of local files, the watch.
- **Built** (COMPETITOR-INTELLIGENCE.md "Read in one go"): 14 subjects per channel (9 new) mapped onto the five areas
  and sent to Claude as what the owner wants to learn; "Read competitors" scans and then asks Claude for the
  blueprint in one click (the analysis is queued when the scan finishes, in its own reservation); the button is on
  the channel page too, as soon as links are saved; the AI design of each video weighs the approved techniques.
- **Tests:** `npm run check` passes; `npm test` with Chromium 377 tests, 374 passed, 0 failed, 3 skipped (Windows
  only); new test "0.65 read in one go ..." in tests/intelligence.test.js; the Competitors page and the channel page
  button were clicked through in a real browser (14 subjects per channel, the Claude choice in the read dialog), no
  page errors.
- **Not tested:** live NexLev, YouTube and Claude reads; the owner's Windows laptop. Videos are never downloaded from
  links: frames for a competitor's look still come from style studies of files on the PC.

### 2026-10-29 - The AI designs each video; more fonts, caption looks and animations (0.64.0)

- **Owner requests (2026-10-28):** "the engines are hardcoded with the dedicated styles, effects, transitions, speed
  ... I want the engine to adopt the style, effects, transitions and all the other things on its own intelligence ...
  limited settings make template type videos"; and "limited selections and styles for the fonts, captions and the
  captions animation - add more fonts, more caption animation styles".
- **Built** (STYLE-ROOM.md "The AI designs each video", CAPTIONS-AND-CRAFT.md "More caption looks ... (0.64)"):
  - `adaptive` styles ("Let the AI design each video", on by default in the channel window and the editor): Claude
    designs every video's palette, fonts, pace, energy and caption look in the scene plan, from the channel's usual
    look as a starting point, with every transition and camera move; `validateDesign` checks it part by part
    (readable contrast, offered fonts, pace range) and `designedSpec` carries it into Room 04, the Editing Room,
    captions and the render. Room 04 shows the chosen design.
  - 18 caption looks (11 new), 11 caption animations (whole caption or word by word on the narrator's times), an
    optional caption font, and 59 fonts offered in every font field with their look-alike when not installed.
- **Found and fixed while testing:** buttons made by the page's `action()` had no type, so "All settings" inside the
  channel's editing-style window also submitted that window (with the name and ticks filled in it would have saved
  and approved it); they are plain buttons now.
- **Tests:** `npm run check` passes; `npm test` with Chromium 376 tests, 373 passed, 0 failed, 3 skipped (Windows
  only). New: an adaptive plan end to end in tests/scene.test.js (design asked once, followed by later parts, a bad
  font refused with a warning, the render's spec in the design), tests/style.test.js, tests/captions.test.js and
  tests/fonts.test.js. Every new caption look and animation was burned with FFmpeg's subtitles filter; the window
  and the editor were clicked through in a real browser (switch on by default, 59 fonts, 18 looks, 11 animations,
  the draft keeps them) with no page errors.
- **Not tested:** a live Claude design on a real script; the owner's Windows laptop (fonts there are read from the
  Windows font folder).

### 2026-10-29 - The Cartoon / Natural / Mix picture type (0.63.0)

- **Owner request (2026-10-28):** "the type (natural, cartoonish) are the engine's type, not for each style ... there
  was no box to check for the type ... where the user selects the engine, the style and the film this option must be
  there so the user can set up all the things in one go." Point 5 of the earlier list, with the owner's answers:
  natural = realistic, made by ChatGPT, "the more realistic version of cartoon", never real photos; ChatGPT paints all
  of it; Mix = the AI decides per scene.
- **Built** (DRAWN-SCENES.md section 31, STYLE-ROOM.md "Picture type"):
  - `drawing.pictureType` (natural or mix; absent = cartoon) for every look of the Stickman, Hand-drawn, Documentary
    and Story Mix engines; Cinematic and Atelier refuse it. The channel window has Cartoon and Natural tick boxes
    (both = Mix), the style editor a "Picture type" menu, the style card names it and shows the natural rules.
  - Natural shots: one painted scene with the motion layer over it; drawn figures, props, crowds and bubbles are left
    out (named warning) or refused (owner edits); the cast in a painting is named (`who`).
  - Natural visual rules with each look's mood; the planner's PICTURE TYPE and NATURAL PAINTINGS lines; a new visual
    setting "Natural paintings per minute" (default 8); a natural or mixed plan is refused without ChatGPT pictures.
  - Painting: own budget, one painting shared by the shots of one place, a natural style key, character portraits
    attached to later paintings, and a fallback that shares the scene's painting or draws a cartoon shot (never a
    traced line drawing). The budget now also counts each scene once when it spreads pictures (it could fall short).
- **Found and fixed while testing:** the painting step saw Claude's plan before the drawing check repaired it, so a
  natural shot whose only picture lacked `backdrop` was painted as a card; it now applies the same repair first. A
  shared painting that failed was asked for again by the scene's next shot; it is asked once.
- **Tests:** `npm run check` passes; `npm test` 372 tests, 346 passed, 0 failed, 26 skipped (browser or Windows only);
  the browser files (atelier, drawn, editing, QC review, world, scene) 77 of 77 with Chromium; the channel window
  clicked through in a real browser (ticks saved as Mix and Natural, reopened with its ticks, not offered for
  Cinematic, the style card) with no page errors.
- **Not tested:** a real ChatGPT painting of a natural scene and a rendered natural video (no live connection in the
  build environment); the owner's Windows laptop. The owner's reference image of the natural look has not arrived;
  the natural rules can be tuned to it.

### 2026-10-28 - Channel pages, the editing style from the channel page, mixes of ticked looks (0.62.0)

- **Owner requests (live test on the laptop):** (1) the main menu could not scroll; (2) clicking a family should open
  that channel's whole setup instead of walking through every tab; (3) inside one engine, mix only the looks the
  owner ticks; (4) choose the engine, looks, film looks and settings while setting up the family, saved for this
  channel or for every channel, with a road that leads through the tabs and back; (5) Cartoon / Natural / Mix
  (planned: natural = realistic pictures painted by ChatGPT, never real photos; Mix chosen by the AI per scene);
  (6) a question about learned skills.
- **Built:**
  - the menu scrolls (0.61.1 follow-up, merged first);
  - the channel page (`#family`): the setup road with the state of each step, a button to the tab built for it
    on this family and a "Back to <channel> setup" bar there; the channel's videos with their next step;
  - mixes of ticked looks (STYLE-ROOM.md "Mix of ticked looks"): `drawing.looks`/`boards`/`designs`/`films`,
    the planner, the story director, the visual rules and the drawing check use only them; a shot that names no
    look draws the first ticked one;
  - the channel's editing-style window (STYLE-ROOM.md "A channel's editing style from its page"), also opened
    right after a family is created;
  - engine cards say "built and tested, not yet proven on a real video" instead of the stale "not built".
- **Found and fixed while testing:** a family name with HTML characters was not escaped on the back bar; the
  channel page and the new window read `styleRevisionById` as a revision (it returns `{profile, revision}`), which
  would have broken the page of any channel with an assigned style.
- **Tested:**
  - tests/engines.test.js (new): the style keeps ticks in the engine's order, refuses them unless mixing, needs two,
    rejects unknown or repeated looks; the scope carries them; the planner lists only them (stickman, documentary,
    film looks); a planned shot outside them is repaired to the first ticked look with a warning, an owner edit is
    refused; without ticks nothing changes;
  - tests/style.test.js: renderers are `built`;
  - browser (Chromium, throwaway data): the menu scrolls at 1912 x 651; the channel page (12 checks: card click,
    sidebar, escaped names, competitors tab on the same family and back, Production Room 03 on the family, Edit
    still opens the form); the style editor ticks (7 checks: hidden until Mix, saved, shown on the card); the
    editing-style window (15 checks: opens after creating a family, the engine's own looks, the channel's own copy
    approved and assigned, a second save revises the same copy, a library revision for every channel, the road
    shows it); no page errors;
  - npm run check; npm test 370 tests, 344 passed, 0 failed, 26 skipped (23 need a browser, 1 Windows fonts, 2 Windows DPAPI); the five browser test files with Chromium 72 of 72.
- **Not tested:** on the owner's Windows PC; a live Claude plan with ticked looks (the planner text and the checks are
  tested, not a paid plan).
- **Answer to (6):** see the reply of 2026-10-28; learned lessons stay drafts until approved, and the rule-based
  editing brain does not change when an editing skill is approved (provenance only).

### 2026-10-28 - The laptop program joins GitHub main, with review fixes (0.61.1)

- **Owner request:** the program built on the laptop (0.6.0 to 0.61.0, 79 commits never pushed) becomes the GitHub program without mixing or overriding code wrongly; review it, fix the issues found, merge it into `main` and delete the import branch. From now on GitHub `main` is the source of truth (AGENTS.md).
- **Checked:** the history was pushed to `laptop-import`; its first commit follows `main`'s newest commit (02d0794), so the merge only moves `main` forward. Every commit was searched for keys, databases, logs and large files (none). The review and its nine findings are in CONTINUATION-REVIEW.md.
- **Fixed:** Codex tool use discards the answer (ai.js); media redirects checked per hop (visual-sources.js); restore refuses manifest paths outside the data folder (backup.js); replacing a channel waits for its upload and drops the old token (publishing-room.js); real YouTube and translation status and a correct start message (server.js); line breaks in caption text (captions.js); the launcher installs the locked packages on a fresh download or a changed lockfile (Start-ControlRoom.ps1); documents updated to GitHub `main`, 0.61.1 and the current README; the Windows user name removed from the docs.
- **Tested** (Linux review machine, Node 24.22.1, FFmpeg 6.1.1): `npm run check` passed; `npm test` 369 tests, 343 passed, 0 failed, 26 skipped (23 need Edge or Chrome, 1 the Windows fonts, 2 the Windows DPAPI account); the five browser test files (atelier, drawn, world, scene, editing) run again with a local Chromium: 72 of 72 passed, so the 23 browser skips pass too. New checks: tests/ai-team.test.js (four kinds of Codex tool use refused), tests/scene.test.js (a redirect to a local address is never requested; a redirect on the media host is followed), tests/backup.test.js (three tampered manifest paths refused, nothing written, database untouched), tests/publishing.test.js (a channel replacement refused while its upload is queued).
- **Not tested:** the launcher change (no PowerShell on the review machine: the first double-click on the owner's PC is its test); the DPAPI and fonts tests (owner's PC); live Pexels and Pixabay video downloads through the per-hop redirect check; every live provider, as before.
- **Owner decision still open:** the repository is public, including the skill packs restated from the paid course documents; making it private is done in GitHub Settings.

### 2026-10-23 - Freesound and Jamendo in the sound library (0.61.0)

- **Owner request:** use the Freesound and Jamendo APIs; both offer free, licensed music and sounds.
- **Checked:** the sounds' licences are fine where they are CC0 or CC BY, but both platforms' API terms reserve
  commercial use:
  - Jamendo: "may be used freely for non-commercial uses", otherwise licensing@jamendo.com;
  - Freesound: "negotiated on a case by case basis".

  The connections therefore record the owner's confirmation.
- **Built** (AUDIO-ROOM.md "Freesound and Jamendo", CONNECTORS.md):
  - `sound-online.js`, and the `freesound` and `jamendo` connections with their tests;
  - "Find free sounds online" on the Sound library page: search, preview, add with credits;
  - "Fill empty slots from Freesound" in Room 07;
  - hourly allowances;
  - CC0 and CC BY only;
  - `SoundLibrary.storeFile` shared by imports and online adds, and each sound's page.
- **Found and fixed:** the connection form required keys of 16 characters, so a real Jamendo client ID (8 characters)
  would have been refused, and refused again when read back.
- **Tested:**
  - tests/sound-online.test.js: licences; the owner's confirmation; a search inside the allowance with NonCommercial
    left out; previews only for searched results; adds with licence, page and credit; a redirect off the platform
    refused; every empty slot filled; Jamendo CC BY only, downloads only where allowed; a connection without
    confirmation refused; the Freesound key never in the URL;
  - tests/connectors.test.js including the real Windows encryption test;
  - browser check: the online panel, the Room 07 fill button and the connection form with its confirmation box (a
    placeholder connection, removed afterwards; no request to Freesound or Jamendo);
  - npm run check passed; npm test 368 of 368.
- **Not tested live:** Freesound and Jamendo themselves (the owner's key and client ID are needed). Freesound's newer
  search endpoint `/apiv2/search/` is taken from its current documentation.

### 2026-10-23 - The sound library: free music and sound effects (0.60.0)

- **Owner decision:** music, sound effects and sounds from Pexels and Pixabay instead of ElevenLabs, which charges for
  every track and effect. Then Fish Audio for the voice and a real test video.
- **Found:**
  - neither the Pexels API nor the Pixabay API offers audio (their documentation lists photos and videos only);
  - Pixabay forbids systematic mass downloads;
  - Freesound's API terms negotiate commercial use case by case.

  So the owner downloads by hand and the program imports.
- **Built** (AUDIO-ROOM.md "The sound library"):
  - the Sound library page and `sound-library.js` (import a folder; measured, tagged, stored once by checksum, licence
    recorded; edit, switch off; continue after a restart);
  - the family source (library by default, ElevenLabs only when chosen);
  - scores whose cues carry library tracks, matched by mood, energy and length; Claude chooses from a short catalogue;
    "Change track" per cue;
  - effect slots filled by the sounds' names, with "Change" per slot;
  - the render loops a short track and starts at its in-point;
  - credit lines in the package description;
  - the Overview checklist step "Fill the sound library".
- **Tested:**
  - tests/editing.test.js "0.60: music and effects come from the owner's sound library ..." (a real import of
    generated files; licence and folder checks; duplicates and a silent file; free and Claude scores with tracks; an
    unknown ref; effect slots and the owner's pick; a real render where the 12 s track loops under a 20 s cue, the
    audio checks passing; a switched-off track refused with a reason);
  - tests/soundtrack.test.js (matching, catalogue, effect picks, in-point in the mix);
  - tests/packaging.test.js (Music credit block);
  - the older ElevenLabs tests now switch their family to ElevenLabs first;
  - browser check on the end-to-end workspace: 10 sample files imported through the page, a free score with a track
    per cue (the short one marked "loops under this part"), "Change track" saving score r2, an effect slot changed,
    no console errors;
  - npm run check passed; npm test 365 of 365.
- **Not done:**
  - real Pixabay downloads (the owner fills the library);
  - Content ID claims on some Pixabay tracks are handled by the owner showing the licence.

### 2026-10-23 - The operations report (A03, 0.59.0)

- **Plan step:** Phase 06 A03, "measure 14-day reliability, quota, render capacity, cost and language review load;
  validate each channel over its own 90-100 day period". A01 (analytics) waits for published videos.
- **Built:** `operations.js` and the Operations page (OPERATIONS.md). It is read-only and covers:
  - reliability per kind of work, and the latest problems;
  - render capacity on this PC;
  - tokens, paid cents and data units, also per family;
  - today's limits;
  - language review load;
  - each channel's days since its first public video.
- **Measured on the 0.57 documentary workspace:**
  - 19 jobs finished well and none failed, but 3 ChatGPT paintings never came back (charge unknown, up to 90,000 tokens
    reserved);
  - the 720p preview rendered at about 12.5 minutes of video per hour of rendering (334 s for 69 s);
  - 124,240 tokens and $0.31 of narration.
- **Tested:**
  - tests/operations.test.js (window, outcomes, problems, capacity, usage, unknown charges, languages, channel
    validation; the program serving the report on its real tables);
  - browser check of the Operations page on the end-to-end workspace;
  - npm run check passed; npm test 362 of 362.
- **Not done:**
  - real 14-day numbers need the program in daily use;
  - channel validation starts with the first public video.

### 2026-10-23 - Fixes from the documentary test (0.58.0)

- **Owner request:** "proceed to the next process in progress build". The next step was the weak spots found in the
  0.57 documentary test, then the plan's Phase 06.
- **Fixed** (DRAWN-SCENES.md section 30, `drawn-scene/27`):
  - words measured as drawn (capitals), and boxes that hold tags, labels and stamps, so the camera never crops them;
  - a chart keeps its size beside a big number; pie and donut charts show shares; labels cut at a word;
  - the headband round the forehead, curls above the ears;
  - name chips move beside the head when a word covers them or the frame cuts them;
  - a word that must move avoids earlier words.
- **Proof:** the test's own plan redrawn before and after (scratch workspace).
- **Tested:**
  - tests/drawn.test.js "0.58 words fit as drawn ...";
  - the drawing tests: 40 of 40 (one older test showed that a word placed on another word's spot is meant to replace it,
    and the new rule keeps that);
  - npm run check passed; npm test 360 of 360.
- **Not done:** the painted-story scene of the test is still drawn. Painting it again needs a new plan with ChatGPT's
  image generation answering, and spends ChatGPT usage.

### 2026-10-22 - Licensed web images, Reddit, competitor watch and a documentary test of every look (0.57.0)

- **Owner requests:** use the same platforms other channels use for real images (licensed), set up Reddit, rescan competitors on a schedule with their keywords into Trending topics, keep physics and nature real, and a 60-70 s documentary at 720p showing every documentary look with ChatGPT pictures.
- **Built:**
  - Wikimedia Commons as the archive source: public domain, CC0 and CC BY only, with credits (SCENE-ROOM.md);
  - Reddit scans and topic ideas through the owner's Reddit app (TRENDING-TOPICS.md);
  - the competitor watch with hit-video keywords on Trending topics (COMPETITOR-INTELLIGENCE.md);
  - the footage look painted by ChatGPT for documentaries without stock keys, the REAL WORLD rule, 720p previews (DRAWN-SCENES.md 29b).
- **Found on this PC:**
  - commons.wikimedia.org is reset by the network, so the program uses api.wikimedia.org; live searches found public-domain maps and paintings (for example the port of Mocha in 1737);
  - Reddit refuses anonymous reading, so the owner's app is needed;
  - Openverse's search did not answer.
- **Documentary test** (scratch workspace; Windows voice standing in for ElevenLabs; 69.3 s):
  - Claude planned 9 scenes in the requested order of looks (51,461 tokens);
  - ChatGPT painted 4 pictures (vector, collage, footage); the art director rejected the first vector painting as semi-realistic and the repaint passed;
  - then ChatGPT's image generation stopped answering (8-minute limit each), so the cartoon and painted scenes were drawn by the program;
  - 16 drawn shots, an edit with 0 critical findings, a 720p render with every check passing.
- **Weak spots seen in the frames (to fix next):**
  - the painted-story scene without its painting;
  - a poster word cut off at the frame edge ("STAY AWAKE");
  - the data-desk chart far too small, with wrong labels;
  - the cartoon goat herder's headwear reads as headphones.
- **Tested:**
  - tests/wikimedia.test.js, tests/reddit.test.js, tests/competitor-watch.test.js;
  - npm test 358 of 359 at first: the old connector test still expected Reddit to be unbuilt; updated, so 359 of 359.
- **Not tested live:** Reddit (needs the owner's app), the competitor watch (needs a YouTube or NexLev connection), a Wikimedia download inside a real plan.

### 2026-10-22 - Pictures that belong to their look, and five owner requests (0.56.0)

- **Owner review:** the painted camp behind a stick figure looked real; every picture, place, background and object must be made in the engine's and style's own look (photos belong to footage documentaries, not to stickman cartoons).
- **Built** (DRAWN-SCENES.md section 29):
  - visual rules for every look, used by the planner, the painter and Claude's illustrator, and shown in the Style Library;
  - one style key per video attached to every later painting;
  - an art director's check of each painting with one repaint.
- **Also built:**
  - deleting a family after typing its name, only while nothing was made for it (otherwise archive);
  - Fish Audio as a narration provider (CONNECTORS.md);
  - a Claude model per kind of job in the AI team card;
  - languages, country tiers, ages and the chance to spread in the niche go/no-go (estimates).
- **Tested:** tests for the visual rules, painting with the style key and the art director (one rejected painting repainted, one twice rejected and drawn by Claude), Fish Audio (client and key test), family delete, model per job, niche version 3. Live: one stickman-style painting (about 15,000 ChatGPT tokens) passed the art director (about 3,300 Claude tokens) and was drawn with a figure on top. Browser check of the visual rules, model choices, Fish Audio in Connections and a refused delete. Found while testing: a control character had broken one painted-picture check in a test since 0.53.
- **Owner questions** (not built yet):
  - images from websites, social media or YouTube need licences; licensed sources (Wikimedia Commons, Openverse, public-domain archives) are proposed instead;
  - Reddit topic search needs a free Reddit app from the owner;
  - competitor channels rescanned on a schedule, with their keywords feeding Trending topics, comes next.

### 2026-10-22 - Phase 06 begins: backups and restore (A02, 0.55.0)

- **Why now:** the plan's next phase is 06. A01 (analytics) needs published videos, and nothing is published yet; A02 protects the owner's work before real production starts.
- **Built** (docs/BACKUPS.md):
  - backups of the database (a consistent SQLite snapshot) and every work file, stored once by SHA-256;
  - automatic backups (every 24 h when no render runs, the newest 14 kept), a backup folder of the owner's choice;
  - a check of any backup, and a restore that happens at the next start with everything it replaces set aside;
  - free-space guards: renders refused below 2 GB, an Overview warning below 5 GB or with no backup for two days;
  - the Backups page.
- **Tested:** tests/backup.test.js (4 tests: dedup and changed-only copies, damage found by the check, restore at start with files set aside and newer files kept, a changed backup refused at start, a full drive, automatic backups and pruning, settings, the full program over HTTP, the render guard). Browser check on a scratch workspace: a backup of 58 files, its check, the restore confirmation.
- **Not tested:** a backup to an external drive on the owner's PC; a restore of the owner's real data (it has not been needed).

### 2026-10-22 - The timeline editor (0.54.0)

- **Owner request:** the Editing Room under full control like an editing program: every effect, transition and text animation shown and editable, by hand or by typed commands.
- **Built** (docs/EDITING-ROOM.md "The timeline editor"):
  - a multi-track timeline with zoom, playhead and the newest render playing in step;
  - an inspector for every clip and every field of a drawn shot, with unsaved drafts, frame previews and one revision per save;
  - the edit's own drawings (`set-drawing`), used by the render, sound effects and language editions;
  - typed commands: Claude proposes, each step is checked and shown, the owner applies.
- **Tested:** tests/editing.test.js "full control (0.54)"; a browser check on a scratch workspace (tracks, beats, inspector, an unsaved change previewed and saved, a proposal with Apply). Found while checking: the drawings route was not reachable by GET; a clicked beat put the playhead in the clip before; the old timeline strip and its styles were removed.
- **Not tested:** a live typed command to Claude (it uses the owner's plan); the full render of an edit with a changed drawing on the owner's PC (the render path is the same as the board's drawing).

### 2026-10-22 - The AI team: ChatGPT beside Claude (0.53.0)

- **Owner request:** use the ChatGPT subscription for pictures and scene drawing; with Claude and ChatGPT both connected, the one best at pictures paints and the two write scripts together; one alone does everything; editing by Claude Opus 5.5.
- **Built** (docs/AI-TEAM.md):
  - the keyless `chatgpt` connection through the Codex app's own program (`CodexCli`), isolated like Claude Code;
  - the AI team card on Connections (who paints, scripts together or alone, who drafts) and ChatGPT in the first-run setup;
  - scripts written together: draft, the partner's review, the writer's revision, shown on the candidate;
  - painted pictures and painted backdrops inside drawn shots, kept by checksum and checked at every draw.
- **Tested:**
  - live on the owner's PC: one text answer and one painted picture from ChatGPT; a drawn shot rendered on the painted backdrop;
  - tests/ai-team.test.js (fake Codex) and the painted-plan test in tests/scene.test.js;
  - a browser check of the setup dialog and the AI team card on a scratch workspace.
- **Found and fixed while testing:** a plan with pictures crashed at the end (a stray `this` in `buildPayload`); a backdrop and a picture of one shot shared a reservation key; the painted file's settled usage could be overwritten; the AI team card's Save button did nothing; unexpected planning errors are now logged with their cause.
- **Not tested:** a live script written together and a live painted plan on a real family (they use the owner's plans).

### 2026-10-21 - The owner's line-by-line review of a test video (0.52.0)

- **Owner review:** 16 points on a 63-second test video:
  - plain scenes and stock symbols (globe, calendar, lock, clock, lightbulb, question marks);
  - no animated key words; pictures held too long;
  - a smile on anger and mystery; figures that never turn;
  - no night for "tonight"; no river, no uniforms;
  - the mouth not on the voice; captions and scenes lagging;
  - and "was the stickman the narrator or Marcus?".
- **Cause:** the video came from the free rules planner (used only to test the machinery), plus engine and check bugs. Details in DRAWN-SCENES.md section 28.
- **Fixed:**
  - the owner's standard for Claude's planner and review;
  - lip sync on spoken words;
  - the `nightfall` effect;
  - viewer lines kept out of the era check and continuity;
  - the kit place carried by `Sk.mend`;
  - captions safe from word times past the narration;
  - the free draft labelled test-only and improved.
- **Found while proving it:**
  - a master whose edit has a dissolve transition could never be approved, because FFmpeg's dissolve draws new random noise at every size, so the frames never match the preview there; `R.previewMatch` now skips those frames (`exempt`) and still checks everything else;
  - an unexpected render error now names its cause and goes to the error log, instead of only "The render failed.".
- **Checked:** Claude planned the same script twice (before and after). In the second plan every point the owner raised was addressed except rivers on maps. The 1080p master was rendered, and after an interruption it resumed. Tests were added for the free draft and the captions.
- npm test (337 tests, 337 passing) passed.
- **Not tested:** a real ElevenLabs narration (lip sync and captions on its measured words).

### 2026-10-21 - All rooms together: one video from script to approved master, and a first-video checklist (0.51.1)

- **Owner question:** is the program ready for real video creation, is anything missing or blocking, and can we start?
- **The owner's workspace** (read from a copy, never the original):
  - last opened with 0.38; no families yet;
  - only the Claude subscription is connected and tested;
  - no ElevenLabs, stock-footage, NexLev or YouTube keys;
  - no style approved, no render build pinned, 0 of 436 skills approved.
  - Today's version opens a copy of it without errors, in about half a second.
- **All rooms together** (throwaway workspace; the owner's decision of 2026-10-04: test all rooms together once built):
  - one 63-second video went from an approved script all the way to an approved 1080p master in about 6 minutes;
  - the narration was Windows' built-in voice, standing in for ElevenLabs;
  - the free Stickman plan had 9 scenes and 19 shots, drawn by Edge in 127 s;
  - the preview took 45 s to render, Room 08 approved it, the package came from the script, and the master took 3 minutes;
  - the master is 1920x1080 H.264 with AAC sound, and every master check passed.
  - Nothing blocked. The only flag was the preview's audio true peak at 0.05 dBTP, because the narration had not been levelled in Room 07 (on purpose, edits keep the original sound until the owner chooses settings).
- **Fixed:** the Overview's "Your first production loop" still showed the four steps of version 0.1, and a note said voice, rendering and publishing were upcoming.
  - It is now **"Make your first video"**, read from the workspace:
    - setup once: connect Claude and ElevenLabs, check and pin the render tools, create a family, approve and assign a style, approve skills;
    - then the most advanced video's own steps: script, narration, visuals, edit and sound (Room 07), preview verdict, package, master.
  - Each step has a "Go there" link to its room.
  - The note now says what is true: every call starts from a click, inside limits, with named approvals.
- **Checked:** browser check of the card on a workspace like the owner's (next step: Connect ElevenLabs; the link opened Connections) and on the finished workspace (every video step ticked; a room link opened Room 08; no overflow at 469 px); tests/control-room.test.js 29/29; npm run check. The full suite last ran at 0.51.0 (335/335); only public/app.js changed since.
- **Not tested:** live ElevenLabs narration and music (needs the owner's key; the first real narration is its first live run).

### 2026-10-21 - Retention writing: skills from the owner's screenshots and a "Will viewers stay?" check (0.51.0)

- **Owner request:** use the attached screenshots to make hooks and scripts stronger, understand what viewers love to watch and keep them watching.
- **Built** (docs/RETENTION-WRITING.md):
  - `skills/retention-craft.json`: 16 draft skills restated from the screenshots (Kallaway's structure, HOOK/VALUE/SOLUTION/CTA, Paul Hilse's prompts 1-5) plus a viewer model; approve them in Skills → Packs.
  - `retention.js`: an advice-only check on every draft (no intro in the first 15 seconds, a promise in the first minute, specifics, sections that pull forward, a re-hook, an ending that answers the hook, one call to action at the end).
  - Creating a family from an approved niche carries the viewers' reasons to stay and leave, and how we win, into the family form.
- **Checked:** tests/retention.test.js (3 tests) and tests/skills.test.js (436 skills; the new pack validates and passes the quality advice); browser check on a throwaway workspace (the viewer study in the family form; a weak draft 1 of 7 with each problem named, the rewritten draft 7 of 7).
- npm test (335 tests, 335 passing) passed.
- **Not tested:** the effect of the approved skills on real Claude scripts.

### 2026-10-21 - Niche intake by link and screenshot, rising competitors and the go/no-go (0.50.0)

- **Owner request:** niches from pasted links and attached screenshots; about 10 competitors per niche that did well in the last 2-3 months; decide whether to go ahead and how to be different (what competitors miss); viewer analysis.
- **Built** (docs/NICHE-FACTORY.md "R08"):
  - Video links in the idea form: their channels are found with one YouTube call and join the seeds.
  - "Read a screenshot": Claude reads the image (visible facts only) and drafts a niche; the owner checks and saves it.
  - Rising competitors: the top candidates' videos of the last 90 days are measured (NexLev), and up to 10 channels that grew are listed.
  - The go/no-go: the viewers (who, wants, pains, what keeps them, what makes them leave), what competitors miss and how we fill it, how we win, competitor notes, ways to earn beyond AdSense; shown as Go / Go with a small test / No-go for now / Do not produce.
  - Approving fills the family form with the recommended rising competitors.
- **Checked:** tests/niche-intake.test.js (5 tests) and the updated niche tests in tests/intelligence.test.js; browser check on a throwaway workspace (read, idea prefill, video link, discovery, rising table, go/no-go, family prefill, no overflow at 469 px).
- npm test (334 tests, 334 passing) passed.
- **Not tested:** live NexLev, YouTube and Claude runs.

### 2026-10-21 - Trending topics: the owner's keyword scanner built in (0.49.0)

- **Owner request:** bring the trending-topics scanner (`mindstory.py`) into the program, with competitor analysis, niche intake by link or screenshot, and hook and script skills from the attached screenshots. This entry covers the scanner; the rest follows.
- **Built** (docs/TRENDING-TOPICS.md):
  - 1-30 keywords, the most-viewed videos of the last 1-30 days per keyword, with video and channel numbers matched by ID (mindstory paired them by position).
  - Units reserved before the first call (100 per keyword); the first refused search stops the scan; YouTube data deleted after 30 days.
  - Filters: keyword, small channels (under 3,000 subscribers, mindstory's filter), length.
  - Views a day, views per subscriber and Claude's topic ideas only after the owner records YouTube's approval for derived use.
  - Topic ideas: title under 60 characters, hook, promise, why viewers click, what we add, cited trend videos; copied wording blocked; "Start a draft" prefills the draft form.
  - The key written in `mindstory.py` is never used; scans use the owner's YouTube connector.
- **Checked:** tests/trends.test.js (4 tests, stand-in YouTube and Claude); browser check on a throwaway workspace (scan, filter, lock, approval, topic ideas, draft prefill; the results table moved to full width).
- npm test (326 tests, 326 passing after updating one state-keys assertion) passed.
- **Not tested:** a live scan with the owner's key.

### 2026-10-21 - Room 11: rules-based unattended publishing behind the pilot gate (0.48.0)

- **Owner request:** proceed to Y03.
- **Built** (docs/PUBLISHING.md "Y03"):
  - **Publishing rules per family:** publication windows in a time zone, the lead time, daily and weekly caps, the made-for-kids answer and the category, saved as named revisions.
  - **The gate**, measured from the family's own records:
    - 10 consecutive published videos with today's niche, voice and style and no reported error;
    - one upload recovered after a stop;
    - no paid request with an unknown outcome;
    - no account or access problem.
  - **Unattended publishing:** it can be switched on, by name, only while the gate passes.
    - It uploads approved videos, attaches their thumbnail and captions, and schedules them into the next free window.
    - It goes back to review by itself when the gate stops passing.
    - It never retries, waives an attachment or pays for anything.
  - **Pauses:** a portfolio pause and a family pause hold everything new.
  - **Alerts:** every exception becomes an alert in Room 11.
  - **Problem reports:** a factual, rights, language or destination error reported on a video sends the family back to review.
- **Checked:**
  - tests/publishing.test.js (stand-in YouTube):
    - locked with no evidence;
    - a pilot record passes the gate except while a charge is unknown;
    - switching on needs the confirmations;
    - the autopilot queued, uploaded, attached and scheduled the master on a Tue or Thu 18:00 New York time;
    - a pause held a hand-queued upload;
    - a reported error returned the family to review with alerts;
    - a new voice reset the count.
  - Browser check on a throwaway workspace:
    - the locked gate with real numbers;
    - rules saved after clear refusals;
    - portfolio and family pauses;
    - a reported error with its alert.
  - Fixed: a paused review-level family showed "Review"; short gate rows were pushed to the right.
  - npm test 322/322 passed.
- **Not tested:** a real pilot on a real channel; the gate cannot pass until one exists.

### 2026-10-20 - Room 11: thumbnail, captions and the schedule (0.47.0)

- **Owner request:** proceed to Y02.
- **Built** (docs/PUBLISHING.md "Y02"):
  - **Attachments:** after YouTube processes a private upload, the approved thumbnail and the edit's captions are attached by themselves, once each.
    - A failed one is retried alone, never by uploading the video again.
    - A caption upload whose answer was lost is looked up on the video first, so the track is never added twice.
  - **The schedule:** the owner schedules the time the video goes public, in a time zone they choose (daylight saving and clock-change gaps handled). It requires:
    - every attachment done or waived by name;
    - the audience settings confirmed;
    - the owner's confirmation that YouTube has audited the Google project.
    - The update sends every other video setting back unchanged. A schedule can be cancelled before its time.
  - **After the time:** the program checks whether YouTube really made the video public, or kept it private, and why.
- **Checked:**
  - tests/publishing.test.js gained a test with a stand-in YouTube:
    - the thumbnail refused, then retried;
    - the captions' answer lost, then found without a duplicate;
    - scheduling refused in the past and without confirmations;
    - 20:00 Karachi = 15:00 UTC;
    - settings preserved;
    - cancel and schedule again;
    - published and kept-private observations;
    - quota counted.
  - Browser check on a throwaway workspace:
    - the earlier upload got its attachments by itself;
    - the schedule was refused without the audit confirmation, then set;
    - it was shown in the chosen zone and UTC;
    - it was cancelled.
  - Fixed: a refused YouTube request is now counted against the daily units (YouTube charges it); the page footer no longer says publishing is locked.
  - npm test 319/321; the 2 failures were footer-text checks, fixed and rerun (control-room.test.js 29/29) passed.
- **Not tested:** a real channel (needs the owner's OAuth client, phone verification for thumbnails, YouTube's audit for going public, and the owner's go-ahead).

### 2026-10-20 - Room 11 Publishing: private upload and reconciliation (0.46.0)

- **Owner request:** proceed to the next plan. After phase 04 that is phase 05, controlled publishing, starting with Y01.
- **Built** (docs/PUBLISHING.md):
  - **Channel connection:**
    - Each family language is connected to its YouTube channel through Google's own sign-in, using a Desktop-app OAuth client the owner adds in Connections.
    - The returned channel waits until the owner confirms it by name.
    - Access is kept encrypted; a replaced connection is revoked.
    - When Google refuses the saved access, that channel pauses with "Connect again".
  - **The upload:**
    - The approved master (main language) or the released edition is uploaded privately, with the owner's made-for-kids answer, the AI disclosure and the chosen category.
    - It goes in 8 MiB chunks through YouTube's resumable upload, with the session saved before the first byte.
  - **Recovery:**
    - A stop resumes the same session from where Google says it stopped.
    - A forgotten session is reconciled against the channel before anything is sent again.
    - One open record per language: never a blind second copy.
  - **After the upload:** processing is checked until YouTube reports the video ready. Uploads and units count against YouTube's daily quota.
- **Checked:**
  - tests/publishing.test.js (3 tests, stand-in Google):
    - sign-in safety (forged or reused state, nothing bound before confirmation, no secret in what the page receives, replacement revokes);
    - upload with a lost chunk answer (exact bytes), private metadata, duplicate refusal, processing, quota;
    - a refused renewal pauses the channel;
    - stop and resume on the same session;
    - a forgotten session reconciled with two candidates (the owner chooses), and with none (then discard and upload again).
  - Browser check on a throwaway workspace (stand-in Google, nothing sent to Google):
    - Room 11 lists languages, quota and what is ready;
    - the sign-in return page;
    - confirmation and made-for-kids refusals, then recorded;
    - a 44-MB master uploaded privately with live progress and processed.
  - Fixed: the connector form showed the Claude model fields for every connection type (the `hidden` attribute was overridden by the form style); the program now enforces `[hidden]`.
  - npm test 320/320 passed.
- **Not tested:** the real Google sign-in and a real upload (needs the owner's OAuth client and go-ahead); Y02 and Y03 are not built.

### 2026-10-20 - Language editions: render, thumbnail and release (0.45.0)

- **Owner request:** proceed to L03.
- **Built** (docs/LOCALIZATION.md "L03"):
  - **The render.** Each language renders its own video from the approved master's own recipe, with four things changed:
    - its approved narration;
    - every scene stretched or squeezed onto its new length;
    - its words in the drawings and graphics;
    - captions on its voice.
    - Music and effects keep their place in their scenes. A footage clip that would run out starts earlier, then slows down, never below half speed.
  - **The thumbnail.** The approved package's thumbnail is drawn again with the language's words.
  - **Rendering.** The render worker treats an edition like the final master: upload format, checks and recovery from verified parts. Editions stay out of the preview and master lists.
  - **The release.** A named release decision per language. It goes stale with new words, a new narration or another master.
- **Checked:**
  - A pure test of the retiming:
    - clip spans;
    - graphics and marks moved;
    - adapted words;
    - a footage clip slowed to 79%;
    - drawn-shot words at their pointers;
    - music and effects moved.
  - A real-FFmpeg test from a real master:
    - Spanish words and a stand-in voice;
    - the edition scope and the thumbnail drawn with the Spanish words;
    - the 1080x1920 edition passes upload format and duration;
    - the release rules;
    - staleness.
  - Browser check on a throwaway 55-s master:
    - a 61.7-s Spanish edition with all 10 checks passed in 5:22;
    - Spanish captions with accents on the frame;
    - the video plays;
    - the release was refused with a confirmation missing, then recorded.
  - npm test 316/316 (the pure L03 retiming test, added after that run, passed on its own) passed.
- **Not tested:** a real video with live Claude and ElevenLabs; a long video; a drawn-engine style edition; publishing (not built).

### 2026-10-20 - Edition narration and timing in Room 06 (0.44.0)

- **Owner request:** proceed to L02.
- **Built** (docs/LOCALIZATION.md "L02"):
  - **The narrator.** Each extra language has its own narrator. It uses the main narrator's connection and rights, with this language's voice ID and model. Saving it records the owner's name and the confirmation that the voice may narrate in this language.
  - **The narration:**
    - made from the approved words on a click;
    - through the same speaking and audio-check code as the main narration (taken out of the Voice Room runtime, so both use it);
    - counted in the family's monthly voice limit together with the main narration;
    - at most 3 paid attempts, never retried by itself; an attempt stopped after the request needs a confirmed retry.
  - **Timing.** Every scene of the approved edit is timed to the new voice from its measured word times:
    - scene changes land on their words (the limit is 0.25 s);
    - each scene is rated the same, retimed, much longer or much shorter;
    - for scenes out of range, the warning names the sentences whose shorter or fuller wording keeps the original rhythm;
    - the voice is never sped up.
  - **Approval.** It is named, with confirmations: listened by a speaker, pronunciation, timing reviewed, and out-of-range scenes accepted. It goes stale with new words, a new voice, a changed file or another master.
- **Checked:**
  - tests/localization.test.js gained 2 tests that use a stand-in ElevenLabs returning real FFmpeg audio with character timing. They cover:
    - narrator rules;
    - immutability;
    - the request with timestamps;
    - the audio checks;
    - measured timing within 0.25 s;
    - the long scene named;
    - the shared voice limit;
    - the approval rules;
    - staleness;
    - an interrupted attempt and its confirmed retry;
    - a restart.
  - The Voice Room tests still pass after the shared-code change.
  - Browser check on a throwaway 55-s master:
    - narrator refused without the language confirmation, then saved;
    - narration 61.7 s, all checks passed;
    - 6 scenes: 1 the same, 4 retimed, 1 much longer (the deliberately padded sentence);
    - scene changes within 0.01 s;
    - approval refused until the long scene was accepted;
    - audio plays with seeking;
    - the page refreshes itself.
  - Fixed during the check: the page did not refresh while narrating; the character count was 2 short; the scene table was cut off on narrow windows.
  - npm test 315/315 passed.
- **Not tested:** live ElevenLabs in Spanish or Italian; a native speaker's listening; the edition render (L03, not built).

### 2026-10-20 - Language editions in Room 06 (0.43.0)

- **Owner request:** follow the progress plan to the next step. After P11 that is phase 04, optional language editions, starting with L01.
- **Built** (docs/LOCALIZATION.md):
  - **Start:** an edition starts only from an approved, current final master.
  - **What is adapted:** the narration sentences, every word on screen (drawn shots and graphics) and the package words, per extra language of the family.
  - **Claude:** adapts on a click inside a token reservation, in parts of 150 sentences. Finished parts are kept, so a retry never pays twice.
  - **Owner:** can edit every line; the edit is checked strictly.
  - **Checks:** missing items, lost figures, and sentences that take much longer to say.
  - **Revisions and approval:** immutable revisions; a named approval with four confirmations that goes stale when the main video's words change.
  - **Changes upstream:** unchanged sentences keep their wording and only changes are asked again.
  - **Independence:** each language is independent.
- **Checked:**
  - tests/localization.test.js (3 tests):
    - collection and checks;
    - refusal before Room 10;
    - reservation, immutability, approval rules, stale on a package change, carry-forward;
    - independence of languages;
    - an interrupted two-part adaptation resumes with the second part only.
  - Browser check on a throwaway workspace: a Spanish edition of a 20-s master (fixture answer) shown side by side, the long-sentence suggestion flagged, approved by name.
  - npm test 313/313 passed.
- **Not tested:** live Claude adaptation of a real video; narration, timing and render of editions (L02/L03, not built).

### 2026-10-20 - Room 10 Render & Recovery: the final master (0.42.0)

- **Owner request:** keep scripts and competitors aside for now and proceed to the next building step: P11, final render, recovery and the primary master approval.
- **Built** (docs/RENDER-RECOVERY.md):
  - **Master preset:** 1080p, H.264 High, closed GOP of half the frame rate, AAC 384 kb/s stereo, fast start.
  - **Exact inputs only:** a master renders only from the newest preview approved in Room 08, with the same pinned FFmpeg and renderer.
  - **Checks:** the preview's checks, plus the upload format and a frame-by-frame match with the approved preview.
  - **Recovery:** a ledger of finished parts with checksums, so an interrupted or failed master continues only from verified parts.
  - **Approval:** an immutable named approval that goes stale with the preview, the package or a newer master.
  - **The room:** Room 10 is live. Room 05 and Room 08 list previews only.
- **Checked:**
  - Real-FFmpeg test: refused before Room 08; delivery and match pass; approval rules; stale on a package change; failure keeps 2 parts; restart marks interrupted with work kept; a corrupted part is redone; the resumed master is byte-identical; a newer master supersedes the older.
  - Browser check on a throwaway workspace:
    - a 20-s 1080p master passed all 11 checks (similarity 0.978 over 601 frames);
    - approval was refused without confirmations, then recorded;
    - it was shown out of date after a package change.
  - The demo data folder hit the Windows 260-character path limit when nested deep in the scratch folder. A short folder fixed it; the owner's data folder is short.
  - Masters render stereo even from a mono narration (found by the test).
  - npm test 310/310 passed.
- **Not tested:** a long real video with drawn engines at full size; real owner material; publishing, which is not built.

### 2026-10-19 - word colour, natural media, motion blur, fonts, caption looks and eight repositories (0.41.0)

- **Owner request:**
  - A poster word was drawn pale white over a crowd. Why white, when appealing colours were available? Make the scene-building sense better.
  - Study eight repositories deeply (p5.brush, video-use, Remotion, Remotion skills, watch-video, caption-ai, claude-code-video-toolkit, skill-creator) and bring their brains and skills into the program.
- **Root cause of the white word:** the drawing vocabulary gave a word no colour of its own, so Claude could not choose gold. A poster fell back to the ink at 90% (cream on the documentary palette).
- **Built:**
  - Word colour: text `color`, a WORD COLOUR planner line, a review check, posters default to the accent, and edges that follow the word's own colour.
  - Natural media (stamped pencil, crayon and coloured pencil; watercolour washes on places).
  - Perceptual zoom.
  - Motion blur on fast moments: Documentary designed shots by default; hand-made looks only if the style turns it on.
  - Cadence on twos or threes.
  - `fonts.js`: Inter and Source Serif 4 were never installed, so text had been drawn in other faces. Look-alikes are now used at every boundary, the Style Library warns, and launch library v12 uses Windows fonts.
  - Typed notes no longer slide.
  - Seven caption looks.
  - Effects start early by their measured attack.
  - Narration pace in words per minute.
  - Cinematic shot matching.
  - Studio-craft skill pack (20 drafts) and skill advice in the Skills room.
  - `drawn-scene/24`.
- **Research:** `docs/research/eight-repos-2026-10-19.md`; pinned revisions and licences in REPOSITORIES.md. No script of any repository was run and no code was copied.
- **Checked:** every change was rendered and reviewed:
  - the live plan's poster now reads in gold;
  - natural media at full size: painted characters were see-through at first, so only places are washed; pencil was too faint at first;
  - motion blur showed ghost copies with too few samples, now adaptive, and is off for hand-made looks;
  - all seven caption looks were burned with FFmpeg (glow lost its key word at first; fixed).
  - New tests: drawn, sketch, fonts, captions, soundtrack, voice, skills; npm test 309/309 passed.
- **Not tested:**
  - a live Claude plan using the new WORD COLOUR guidance;
  - a full edit render with a caption look, effect attacks and shot matching together;
  - the owner's own review in the running program (restart needed).
- **Next (documented, not built):**
  - light-leak overlays at hard cuts;
  - running p5.brush's own WebGL build;
  - a cut-boundary filmstrip check;
  - Shorts cut-downs;
  - a paid A/B test of a skill pack;
  - competitor video analysis (needs a decision on downloads).

### 2026-10-19 - engine audit and the Cinematic engine (0.40.0)

- **Owner request:** check the completed engines (bugs, the brain that builds scenes, animation, originality), then build the remaining editing engine; after the engines come scripts, competitor finding, trending topics and competitor top-video analysis.
- **Audit:**
  - Planner prompts dumped for every launch style and read: six contradictions fixed (DRAWN-SCENES.md section 26).
  - Free planner rendered for stickman, whiteboard and three documentary looks: years, amounts, crowds, ships at sea, turn words, place choice and prop rotation fixed.
  - One live Claude plan (documentary-montage, 12-sentence script, throwaway workspace, fake narration): 13,668 read + 5,937 answer + 14,728 thinking = 34,333 tokens, 3.6 minutes. The plan was varied and story-led; its frames showed readability bugs (mood over words, edgeless keywords on dark palettes, blurred back-layer words, an over-dim focus effect, a keyword over a name chip), all fixed in the engine and re-rendered.
- **Built - the Cinematic engine** (docs/CINEMATIC-ENGINE.md): engine `cinema` for the style `cinematic-hybrid`; footage only; its own planner guide; 8 grades or Claude chooses (kept as the plan's `grade`); per-segment grade, seeded grain and 2.39:1 bars with the pinned FFmpeg; Style editor section; launch library v11 (stock video first, Bahnschrift titles, `cinema: {grade: 'choose', grain: 30, letterbox: true}`); a plan without a tested footage connection is refused. `drawn-scene/23`.
- **Checked:** all 8 grades rendered on a still and a clip (bars, BT.709/TV tags, identical bytes twice, black and white without colour, 120 frames after concat) and reviewed on a photo; two grades strengthened after review (cold, teal and orange). Tests added in render, engines, scene, sketch and style; npm test 301/301 passed.
- **Not tested:** a live Cinematic plan with real stock footage (needs the owner's free Pexels or Pixabay key); a full edit render with titles over a graded film; the owner's own review of the grades and the audit fixes in the running program (restart needed).

### 2026-10-18 - film looks, evidence tools, measured motion, and skills that reach the video (0.39.0)

- **Owner request:** deeply analyse motionmaxxing (motion graphics skills) and lemo-opuscar (50+ film styles), and twelve named channels (Vox, Johnny Harris, MagnatesMedia, Iman Gadzhi, Ali Abdaal, IMPERIAL, maximise, Metro Media House, LEMMiNO, kold, Arsacre, Gawx Art); make skills that are actually used while a video is made.
- **Research:**
  - motionmaxxing (Apache-2.0, `8c8ec0f`) and lemo-opuscar (MIT, `508848a`) were read in full as untrusted reference data, no scripts run: research/lemo-opuscar-and-motionmaxxing.md.
  - The channels were studied from their pages, durations and storyboard contact sheets: research/channel-study-2026-10-18.md. Transcripts could not be read.
- **Found:** all 349 skills in the owner's library were still drafts, with no use recorded, so no skill had reached a video. Skills only reached script candidates, research briefs and packaging, and only when approved.
- **Built:**
  - Skills -> Packs: approve a whole pack in one named review of the exact drafts shown.
  - Approved skills now go to the scene planner and the story director (9,000 bytes), and to voice direction (3,000 bytes). Each job records which skills it used.
  - Three new packs, all drafts until approved: motion-craft (14), film-craft (14) and channel-grammar (11 general skills plus 12 pin-only channel profiles). 400 skills in all.
  - Measured motion curves (`K.ease`) for pops, slides, growth, rises, exits and counters, plus the new `land` entrance.
  - 14 film looks for the drawn shots of every engine, chosen in the Style Library or by Claude. The hero keeps the accent colour, and words print solid over halftone.
  - Evidence tools for every engine: `quote`, `document`, `gauge`, `loupe`, `ruler`, unit charts and `redact`.
  - Planner lines SCRIPT CUES, EVIDENCE and RHYTHM. `drawn-scene/22`.
- **Checked:**
  - Every tool and every film look was rendered to stills and reviewed. The review led to these fixes:
    - words print solid over halftone;
    - skin is no longer kept as the hero colour;
    - art deco gets a dark ground on light palettes;
    - the dial's reading no longer collides with its label;
    - key words now work in every word animation.
  - In a throwaway workspace (port 3483): Skills -> Packs approved a pack, and the Style Library saved a film look.
  - `npm run check` passed; `npm test` 297/297 passed.
- **Not done:** film looks for footage clips; an owner review of the new skills and looks; a live Claude plan using the approved skills.

  No GitHub push.

### 2026-10-18 - motion layer upgrade (0.38.0)

- **Owner request:** upgrade the motion graphics animation (typography, background and layering animations like Vox, MagnatesMedia and Dhruv Rathee); motion graphics are a layer of every engine (0.37).
- **Research:** Vox and Dhruv Rathee storyboards in the browser, plus tutorial titles naming the techniques (research/motion-graphics-references.md "Motion layer animation").
- **Built:**
  - 9 word animations, 7 textures, back and front depth layers with parallax and soft focus, 4 new entrances;
  - map styles, the map camera flying to a place, travellers on routes, pulsing pins, dimming;
  - the planner brief for all of these.
- **Checked:**
  - Every animation mid-move and settled, every texture, the layers, the entrances and the map moves were rendered and checked.
  - A labelled showcase reel was rendered at 720p (scratchpad motion3, 37 s, 12 shots). Its review fixed starred key-word spans and made the words on accent bars crisp.
  - `npm run check` passed; `npm test` 291/291 passed.
- **Not done:** footage cards and 3D globes (they need footage or 3D); an owner review of the reel.

  No GitHub push.

### 2026-10-18 - one engine per style, motion graphics as a layer, the Documentary engine (0.37.0)

- **Owner review:**
  - Mix must stay inside the chosen engine (Story Mix stays as the mix of all engines), and the owner must see where each mix is chosen.
  - The pepper background repeated; the king belongs on a throne or in a castle, built like a film; maps were too short.
  - Motion graphics are a layer of every engine, not a style; the documentaries belong in a Documentary engine, including StickOrbit.
- **Research:** StickOrbit storyboard frames read in the browser (research/motion-graphics-references.md "Painted history").
- **Built:**
  - `engineScope`, so a style on one engine uses only that engine.
  - Motion graphics as a layer in every planner brief; the Motion Graphics launch style retired (launch library v10).
  - The Documentary engine with the looks footage, cartoon, painted, vector, infographic, kinetic, collage and data, or a mix of them; the history cartoon moved there.
  - Style Library wording and editors that say where each kind of mix is chosen.
  - Seven places of the past and a sailing ship; places of today replaced in stories of the past; abstract backdrops with six patterns.
  - Scene-building and map guidance, a short-map warning, and maps that fly in.
- **Checked:**
  - The new places, looks, backdrops and map fly-in were rendered and checked.
  - The Style Library cards and the Documentary editor were checked in the browser (no console errors).
  - `npm run check` passed; `npm test` results are recorded in the commit message.
- **Not done:**
  - AI-painted scenes (need an image key); footage with motion graphics (needs a stock or image key).
  - More motion-layer animation (typography, backgrounds, layering), which the owner wants next.
  - No new demo video: the owner asked for the fixes only.

  No GitHub push.

### 2026-10-17 - History cartoon, maps and crowds; demo fixes (0.36.0)

- **Owner request:** why 84,000 tokens for two paid pictures; research more OverSimplified-like channels and build the style; add maps (approved); a 40-50 s demo of all styles at 720p focused on the hook and picture quality.
- **Research:** History Matters, Sam O'Nella Academy and Extra History storyboards read in the browser (nothing downloaded); research/motion-graphics-references.md "History cartoons".
- **Built:** Stickman look History cartoon (`chronicle`); `maps.js` with the pinned `world-atlas` 2.0.2 data (Natural Earth, public domain); `map` and `crowd` elements for every engine; free plans draw maps; period headwear, outfits and moustaches; readability and layout fixes from the motion demo; hook guidance for the planner; paid pictures at medium effort.
- **Checked:** the motion demo rendered (47.4 s, 720p, every QC check passed) and was reviewed frame by frame; its problem shots were drawn again after the fixes; the history look, maps (four finishes, the date line) and crowds rendered and checked; effort experiment on one picture (high 26,108 / medium 13,149 / low 3,962 tokens). All-styles demo (scratchpad demo8, 42.9 s, 720p): a live Claude plan used every engine and look it chose (history cartoon with maps and crowds, whiteboard pencil, doodle, collage, kinetic, infographic, data desk), 31,773 plan tokens plus 25,084 for two pictures at medium effort; every render QC check passed. The first draw found that a stored map and network links changed when checked again; fixed and covered by a test of every element kind. `npm run check` passed; `npm test` 288/288 passed.
- **Not done:** historical borders; motion overlays on footage (needs keys); the room and home sets still hold modern things (a TV, a lamp) in stories set in the past.

  No GitHub push.

### 2026-10-17 - motion engine v2 (0.35.0)

- **Owner request:** build the motion-graphics engine to full depth; it works best with the other engines; research more motion-graphics channels (owner links MagnatesMedia and OverSimplified).
- **Research:** research/motion-graphics-references.md (Kurzgesagt, The Infographics Show, Business Casual, Wendover, RealLifeLore, MagnatesMedia, Johnny Harris, OverSimplified; storyboard frames in the browser, nothing downloaded).
- **Built:** five motion designs or Mix; flat-design people; chart, timeline, network, statement and poster tools for every engine; collage sticker pictures; style editor and cards; launch library v9; plan answers up to 64,000 tokens and a default planner limit of 100,000, with a clear message when Claude runs out of room.
- **Checked:** all five designs and every tool rendered and checked frame by frame (final and mid-build). A live Claude plan of a 47-second demo first failed (thinking used the whole 32,000-token answer); with the new room it completed (36,078 plan tokens, 2 pictures, 47,938 tokens): Claude chose vector, kinetic, infographic, data and collage designs per scene, with reasons. `npm test` 284/284 passed, plus the new out-of-room test.
- **Not done:** the demo was planned but not yet drawn and rendered; maps need a public-domain country-shapes package and the owner's go-ahead; the OverSimplified-inspired stickman look is proposed, not built.

  No GitHub push.

### 2026-10-17 - Mix of an engine's looks; paid pictures in every engine (0.34.0)

- **Owner request:** the paid/free picture judgement in every editing engine, without making videos boring; and for each engine with several styles, a choice between one specific style and Mix (all of the engine's styles in one video).
- **Built:** `mix` for the stickman look and the whiteboard look (style), `sketch.look` per stickman shot, the mix brief for Claude (MIX_RULE), engine fallbacks; the picture budget for every style with drawn shots; engine- and look-aware illustrator messages; per-look picture rendering and the motion-design build (`buildPicture`); Style Library cards list Mix and paid pictures; editor hints explain Mix.
- **Checked:** one picture rendered in all five stickman looks and in motion graphics (traced and coloured per look; motion builds in shape by shape). Tests: engines (mix briefs only where they apply), sketch (shot look, guide fields, illustrator per engine, outlines rule), style (mix validates, cards list Mix and paid pictures), drawn (a shot's own look, mix fallbacks, motion picture builds without a pen). `npm run check` passed; `npm test` 280/280 passed.
- **Not tested:** a full Claude-planned video in Mix (next demo); the owner's verdict.

  No GitHub push.

### 2026-10-16 - paid pictures inside drawn shots; a 40-second showcase of every whiteboard look (0.33.0)

- **Owner request:** a 40-second video showing every hand-drawn style, made for quality (render at 720p), showing the difference between free and paid pictures; the program must know where a paid picture is worth it. The owner has a ChatGPT subscription, not an OpenAI API key, and asked whether Claude can draw the pictures. The program cannot use a ChatGPT subscription, so the paid picture is drawn by Claude on the connected Claude subscription (paid in tokens).
- **Built:** `illustrate.js` (a picture is data only: SVG path data and #hex colours, checked in Node; the illustrator's messages); the sketch element `picture` and a shot's own `board`; planner guidance and a picture budget (visual settings: pictures per minute, picture token limit); `scene-room.illustrate` (one reserved answer per picture, one retry with findings, failed or over-budget pictures leave the free drawing); the engine's `drawPicture` (the hand traces the outlines in order, colour right behind the pen, at most 45% of the picture's screen time, per whiteboard look; a background shape is laid as colour without an outline; an effect on a picture keeps its size); Room 04 "Paid picture" for one shot (`pictureForShot`) with its job in the history.
- **Found by the demo and fixed:** a stopped session lost four finished pictures (about 65,000 tokens) - a plan job now keeps its finished review and pictures (`reviewed`, `plan_pictures`) and recovery marks a picture's or frame's own reservation unknown; a plan 9,503 tokens over its 130,000-token reservation was thrown away (139,503 tokens) - it is now kept with a warning and the real use settled; pictures first finished just before their cut and one read as a white card - pacing and backdrop rules above.
- **Demo:** the journey of a coffee bean (our own script, free Windows demo voice, 39.5 s, 720p). Claude planned it and chose three pictures itself (farm, cargo ship, roasting machine); two free shots were upgraded with Room 04 "Paid picture" (the cut-open cherry, the barista at the espresso machine), so every whiteboard look shows one paid and one free shot; the looks were set per shot as an owner edit. Render QC passed (decode, alignment, duration, frame, audio, clipping, black frames: only the planned dip to black, frozen picture, unplanned cuts). Demo labels (look; free or paid) were burned into a copy for the owner. Tokens recorded in the demo workspace: 171,932 for plans and reviews, 330,352 for 16 picture answers (including the lost and the discarded runs).
- **Checked in the browser:** Room 04 lists each shot's picture, every drawn shot has "Paid picture", its dialog opens with description, size, replace and connector, the job history shows each picture's tokens, the visual settings have pictures per minute and the picture token limit; no console errors.
- **Tests:** illustrate checks (path data only, colours, limits, outlines), sketch (picture element, one per shot, board per shot), drawn (the pen is on the picture while it is traced, more lines then colour, finished well before the shot ends, each look different), scene (budget, illustrator once per picture with a retry, free fallback past the budget, kept pictures reused on retry, recovery of picture reservations, Room 04 paid picture for one shot and a failing one that changes nothing). `npm run check` passed; `npm test` 276/276 passed.
- **Not tested:** OpenAI images inside drawn shots (needs an API key); an ElevenLabs narration with pictures; the owner's verdict.

  No GitHub push.

### 2026-10-16 - whiteboard animation, the illustrated stickman look, every transition for every engine (0.32.0)

- **Owner review:** the program's taste must not be hard-coded (the colourful city was better than the forced plain paper); the illustrated food-truck video looked like coloured stick figures, so that look belongs to Stickman; the hand-drawn engine must make whiteboard animation like his four tutorial links, with the After Skool style as one more look; transitions, effects and cuts were too limited and too basic, and every engine should be able to use any of them.
- **Research:** the four whiteboard tutorials and After Skool sampled frame by frame in the browser (research sections 6-7). All four tutorials make their pictures with AI image/video models.
- **No hard-coded taste:** the 0.31 faint-set/faint-mood rule is removed; every planner brief carries the TASTE line (references are ideas; Claude chooses what makes each scene appealing and says why).
- **Stickman look `illustrated`** (finish `ink`) is the former illustrated hand-drawn drawing, with its own preset and brief.
- **Hand-drawn = whiteboard animation** (finish `wb`): people drawn as people (`drawPerson`), handwritten words, the drawing hand as an option, five whiteboard looks in `drawing.board` (cartoon, marker, pencil, framed, dry-erase). Launch library v8 ("Hand-drawn Whiteboard").
- **Transitions:** `transitions.js`, 43 transitions on 39 FFmpeg xfade drawings, for every renderer and every launch style. Claude chooses a scene's `transition` in the plan; the editing brain uses it first, keeps its own choice as the fallback and no longer turns transitions into cuts by itself. Style studies give the reference's transitions as a hint in the brief, never a limit. The Style Library summarises a style that allows them all in one line.
- **Drawing vocabulary** (`drawn-scene/13`): 19 expressions, 7 moods, 6 camera moves, 10 shot openings, 8 effects; near-miss names point at the new real ones.
- **Demo (found and fixed):** a 36-second whiteboard video of our food-truck script (free Windows demo voice). Claude planned it in 58,340 tokens and chose by itself scene transitions (zoom-cut, push-left, push-down, crossfade), new moods (warm, calm), the handheld camera, new faces (awkward, focused) and the crack effect. The render showed the street fading in from white at a cut between two shots on the same street; fixed (`holdSet`) and rendered again. QC: decode, alignment, duration, frame, black frames, frozen picture and unplanned cuts passed; audio clipping failed at +0.16 dBTP because the demo Windows voice has no narration finish (not a program change).
- **Checked in the browser:** the Hand-drawn Whiteboard card (features, whiteboard look, hand, "All 43 transitions and cuts"); its editor has the Whiteboard look select (five looks), the hand, no stickman look, and all transitions ticked; no console errors.
- **Tests:** transitions (Claude's choice, aliases, xfade mapping, every xfade drawn by the installed FFmpeg), drawn (every camera, opening, effect and mood changes the picture; whiteboard looks differ; hand in the hand-drawn engine; same place kept across a cut), scene (transition offered, kept, unknown names dropped), style (every launch style allows all; board validation), engines (boards, TASTE), study. `npm run check` passed; `npm test` 272/272 passed (final run, with the same-place test).
- **Not tested:** a live ElevenLabs narration and music on this video; the owner's verdict on the new engine; AI pictures revealed by the hand (needs an image key and the owner's decision).

  No GitHub push.

### 2026-10-16 - one card per engine; the hand-drawn engine grows (0.31.0)

- **Owner review:** the stand-alone hand-drawn engine (illustrated objects, the Mr. Finance family) and the stick figure drawn by a hand (a Stickman feature) are different things; the Style Library looked messy with every stickman look shown as an engine - show the main editing engines only and list each engine's features in its own card; look for more hand-drawn styles; make a 30-second hand-drawn video.
- **Style Library:** launch library v7 drops the three separate stickman-look styles; untouched copies are retired automatically (an approved, assigned or revised one stays). Each card lists its engine's features; stick-figure styles show their look and the hand; the editor's Stickman engine features section picks the look and the hand, and a look fills in its recommended colours, shot lengths, transitions and motion.
- **Research:** Mr. Finance's older keyword look, Sprouts (MinuteVideos ink whiteboard), MinuteEarth and Primate Economics, sampled frame by frame (research section 5).
- **Hand-drawn engine:** `keyword` (a big hand-lettered word in a top corner), `versus` (a comparison divider with its word in a circle), prop `head` (a head in profile to think inside); brief: colour for meaning, corner chapter labels, one metaphor world per video. `drawn-scene/11`.
- **Video:** a 36-second hand-drawn demo (our own food-truck script, free Windows demo voice): Claude planned it in the hand-drawn engine (58,477 tokens: designed truck, fryer and fuel pump, keywords, price tag, sticky note, callouts, VS comparisons, cartoon people), the program drew, edited and rendered it at 1080p; every render check passed except audio clipping (the raw demo voice, 0.16 dBTP, no narration finish). The first render found a bug: a drawing browser restarted after a stall failed with 'MOTION is not defined' (fixed in motion.js start(), with a test); the review of the first render made places faint line art, moods light and keywords keep off the edge on the hand-drawn engine.
- **Checked in the browser:** seven cards with their features (the old look styles retired in a workspace that had them); choosing Storybook and Whiteboard in the Stickman editor filled in their settings and the hand; the Hand-drawn editor has no stickman section; no console errors.
- **Tests:** drawn (keyword, versus, head), style (look presets valid on the stickman spec; retiring the old look styles unless used; seven launch styles), engines. `npm run check` passed; `npm test` 265/265 passed.

  No GitHub push.

### 2026-10-15 - style studies: the program learns a look by itself (0.30.0)

- **Owner review (2026-10-15):** "the program should learn by itself ... the self learning, the self thinking is still too weak"; earlier: "analyze and adopt the competitors' style on every niche ... the style will be different, but it should follow the physics".
- **Built (R05c):** on the Competitors page, Style studies → Study a reference. The owner names a video file, a screenshot or a folder of screenshots on this PC; the pinned FFmpeg makes two contact sheets of 18 frames and measures the cut rhythm and the main colours; Claude studies the sheets once (family token reservation, never retried by itself) and maps the look onto our engines and looks; strict checks (vocabulary, hex palette, 30/70, copy guard, no channel name, measured rhythm wins); named approval with three confirmations; a style draft from the matching launch style with the palette, shot lengths, transitions, look and a planning brief that reaches the planner, review and director as LEARNED LOOK. Links are kept for the record only; nothing is downloaded.
- **Live check:** one study of our own 0.29 preview video in the demo workspace: 37 s, 7,757 tokens (13,400 reserved); Claude named the drawing hand, storybook street, doodle gag and illustrated price tags and sticky notes, mapped it to Stickman · Whiteboard, and returned 5 techniques, 12 of our own and 6 things never to copy, plus a brief in our own words. The cut detection found 4 of the 7 shots (white boards cut to white boards score below the 0.3 scene threshold).
- **Checked in the browser:** the Style studies card and the Study a reference dialog on a throwaway workspace.
- **Tests:** study (answer checks, the 30/70 rule, copy guard, channel name, measured rhythm; style draft with skipped changes; measurements; end to end with real FFmpeg: a video measured and studied once, approval gate, style draft, screenshots folder, a failed check kept with its reasons, the family token limit). `npm run check` passed; `npm test` 263/263 passed.
- **Not tested:** a study of a real competitor video (needs a file the owner has); approving a learned style draft and planning a video with its brief.

  No GitHub push.

### 2026-10-15 - stickman looks and the drawing hand; hand-drawn as an illustrated explainer (0.29.0)

- **Owner review of 0.28:** the hand was added to the hand-drawn engine but it belongs to the stickman engine, as an option; it looked broken and basic and needs better drawing and movement; two reference videos are new stickman styles; the hand-drawn engine must have its own style (a third reference) and its own editing; the program's self-learning is too weak.
- **Research:** the three references were studied frame by frame in the browser (no downloads) and written up in docs/research/stickman-and-handdrawn-references.md (The Life Outline, Zenn, Mr. Finance and its channel's two looks).
- **Built:** the drawing hand as a stickman style option, redrawn from smooth outlines, with physics (enters, travels on lifted arcs, rests on long pauses, leaves; one pen draws one thing at a time; letters written with the pen moving through them); stickman looks whiteboard, storybook (bean bodies, warm paper, chapter cards) and doodle (big eyes, thick marker, bold ground), each with a launch style (launch library v6) and a planning brief; the hand-drawn engine as an illustrated explainer (clean ink, coloured-pencil shading, sticky notes, price tags, callouts, handwritten labels with arrows, dashed connectors, faces on objects, cartoon people; no hand); the Style Library edits the look, the hand and an optional planning brief (groundwork for style studies). `drawn-scene/10`.
- **Checked:** a 28.7 s preview of all looks drawn by the program (no Claude); the hand's positions over a shot (on the house while drawing it, writing the title left to right, lifting and leaving, gone after); the Style Library editor in the browser on a throwaway workspace (the new fields show and keep their values; no console errors).
- **Tests:** drawn (the hand option, the looks and the chapter card, the illustrated hand-drawn vocabulary), style (the drawing setting, the brief, launch library v6), engines (look briefs, hand-drawn brief, learned brief). `npm run check` passed; `npm test` 258/258 passed before the brief, then the style, engine, director and scene tests (41) passed after it.
- **Not tested:** a full video with a Claude plan in any new look; the planner's use of the look briefs (prompt text only); looks inside a Story Mix render.

  No GitHub push.

### 2026-10-15 - hand-drawn engine v2 and the HyperFrames editing tools (0.28.0)

- **Owner request (2026-10-11):** the stickman engine is almost done; proceed to the next editing engine, and check HyperFrames again and build its most advanced tools into the editing engine. Next engine in his order: hand-drawn ("I loved how it was drawing the scenes").
- **Hand-drawn v2 (`drawn-scene/9`):** a hand holding a marker draws every ink stroke (its tip on the stroke being drawn, a small working wobble, gone when nothing is drawing, never in other engines); titles, labels and highlights are handwritten left to right; fills wash in after their outline. Checked on a 12 s preview (beach, office, number card): the hand draws the ship, then writes "Sailing west, 1492".
- **Transition brain (HyperFrames `db845d9`, restated):** the style's motion intensity sets the energy; one primary transition between related scenes, an accent for a change of topic or the turn, a gentle wind-down and the slowest outro; a drawing that opens with its own move gets a cut; at most about one transition every 20 s. Push, slide, zoom, whip-pan and wipe now render (FFmpeg xfade `slideleft`, `coverleft`, `zoomin`, `hblur`, `wipeleft`; each checked on the installed FFmpeg).
- **Active-word captions:** for styles with `activeWordHighlight` (stickman, motion graphics, Story Mix, atelier) the words light up as they are said, the hero word in the accent with a short pop. Checked visually in an FFmpeg burn-in.
- **Voice-over carve:** the music is split at 300 Hz and 4 kHz and only the speech band is ducked under the voice; bass and top stay. Measured (medium): speech band -8.4 dB, bass -3.1 dB under the voice; before, everything dropped equally. Closes the open P08 carve item.
- **Tests:** transition brain (energies, accents, drawn moves, xfade in the render plan), active-word captions (beats follow the word times, hero pop, corrected captions), the carve measured with real FFmpeg, the hand and handwriting in the browser. `npm run check` passed; `npm test` 254/254 passed.
- **Not tested:** a full hand-drawn video with a Claude plan, narration and render (only the engine preview without voice); the new transitions inside a full edit render (the xfade filters were checked on their own and in the render plan); the carve on real ElevenLabs music and narration (synthetic signals only); the owner's listening check.

  No GitHub push.

### 2026-10-11 — voice sync on long videos, and a world for every story (0.27.0)

- **Owner review of the 8-minute Story Mix video:** "pretty best; we can lock this engine", but (1) from 2:03 the pictures came 4-5 s before the voice; (2) the sailors were under water; (3) "stepping out of a train" showed a house door; (4) characters and scenes must be built for each story (stone-age people for a stone-age script), by reasoning, following physics, adapting to each niche and its competitors.
- **Sync, found and fixed:** measured against the narration's own sentence-end pauses (0.9 s, against 0.45 s at commas), the edit's sentence starts drifted from sentence 28 (2:08) on, up to 6.2 s early: each start was snapped to the nearest pause of any kind around a word-count estimate. `alignSentences` now places all sentences in one pass (spoken weight, sentence-end pauses preferred, each sentence measured from the real start of the one before). Same narration: before, 79 of 104 sentences off by more than 1 s; after, none; all 61 scene cuts within 0.1 s of the voice (a fresh edit, no new render; the owner asked for confirmation only).
- **World kit (P06j):** `kit.js` (shapes checked into points, never run as code), `kit:<id>` references in drawings for props, held props, sets, settings and cast outfits, drawings that carry their kit, every engine drawing kit items in its finish; the director's map adds the world (era, place, rules), a cast dressed for it and the kit, and reads the niche's competitor guidance; parts read the world, the cast and the kit names only.
- **Physics and era:** `Sk.worldNotes` names people on the sea floor (ocean set) unless the words are about diving and modern things in a prehistoric, ancient or medieval story unless the line is about today; the review gets them as notes and a WORLD check; `Sk.worldMend` moves people left under water to the beach. The plan prompt says what the words name is what is shown (a train is a train).
- **Live check (real Claude, one answer, 17,740 tokens):** the director built a stone-age world for a 19-sentence hunt script - era prehistoric, an ice-age valley, eight rules, a cast of four in a fur tunic, a kit of a spear, a flint point, a woolly mammoth, a campfire, a cave interior, a snowy valley and a gully; all drawn correctly in the stickman, hand-drawn and motion engines.
- **Tests:** world (kit checks, references, carried kits, physics and era, kit drawing in three engines), director (world, cast, kit, niche guidance), scene (the story director end to end with world, cast, kit and the sea-floor mend), editing (a long narration stays on the voice; fails on the old code). `npm run check` passed; `npm test` 250/250 passed.
- **Not tested:** a full plan, draw and render with a designed world (only the director's answer and the engines' drawing of its kit were checked live); kit items inside atelier frames (the atelier engine designs its own shapes); held kit props are drawn at the hand's prop size.

  No GitHub push.

### 2026-10-10 — the story director: every engine in one long video (0.26.0)

- **Owner request:** "combine all of them, so in a long video all editing styles are used with scene building: where the stickman, where hand-drawn, where atelier, where motion graphics, with a well structured and hooked video; videos of 8 to 10 minutes in one style bore the viewer." Motion graphics stay in (the owner's feedback was not a request to remove them).
- **Built:** `director.js` (map, repair, slice, mix measure), the Story Mix launch style, map-first plan jobs, parts that follow their slice, the mix strip and chapters in Room 04, settings for the story director and designed shots per minute, "Draw them with Claude" for undesigned shots, shot-length slack for animated shots. DRAWN-SCENES.md section 13.
- **Live test (demo workspace 3, real Claude on the owner's subscription):** a new original 1,319-word script, "How your phone knows exactly where you are" (GPS), narrated with the free Windows voice at normal speed: 8 min 26 s, 105 sentences, 7 plan parts.
  - Story director: 18,138 tokens. 12 chapters with a home engine and a re-hook each (atelier cold open, stickman "Lost in a strange city", hand-drawn "From stars to Sputnik", motion "Why four satellites", hand-drawn "Einstein's ten kilometre problem", stickman "Lost in the mirror maze", motion "The world's hidden clock"...), 50 beats, 16 of them atelier (budget 17).
  - Plan parts and continuity reviews: 423,128 tokens for the job (the map, 7 parts of about 27,000-37,000 tokens, 7 reviews of about 22,000-27,000). 17 designed shots: 254,843 tokens, all passed their checks first time.
  - Found and fixed: the parts made every shot of an atelier beat a designed shot (41 for 17 beats), so 24 fell back to drawings from their words; Claude then drew those 24 in one redraw job (50,621 tokens). One 6.3 s drawn shot against a 6 s limit blocked approval (now a warning for animated shots). An 8-minute narration crashed the audio check (fractional tool time limit, fixed in voice.js).
  - Final mix: hand-drawn 32%, stickman 30%, motion graphics 26%, atelier 12%; longest stretch in one engine 39 s; about 5.7 engine changes a minute; no mix warnings. 151 shots.
  - Drawing review found a target pin over the hero's face (faces are now kept clear, `drawn-scene/8`) and sailors standing on the sea floor (the guide now says `ocean` is under water; this plan keeps it). One Room 04 drawing and the first 1080p render failed on a stalled browser while the laptop throttled on a low battery (6-15%, charging slower than it drained): the render ran 3.6 hours before failing. Both now try a stalled browser again.
  - Render: 720p render (demo setting) in 19 minutes, 8 min 26 s, 77 MB, all 9 checks passed (71 measured cuts, all planned).
- **Tests:** director (map repair, slice, prompts, mix), scene (story director end to end with a retry that does not pay the map twice, redraw of undesigned shots, shot slack, guide off, a stalled drawing tried again), drawn (faces clear), editing (a stalled browser during a render), voice (two-minute-plus narration), style and engines lists. `npm run check` passed; `npm test` 244/244 passed.
- **Not tested:** the story director on a single-style long video other than Story Mix (the code path is the same); Shorts; ElevenLabs narration live; music on a long mixed video; a 1080p render of the long video (720p was used for the demo because of the laptop's power state).

  No GitHub push.

### 2026-10-10 — the atelier engine and four engines tested live with Claude (0.25.0, 0.25.1)

- **Owner request (2026-10-09):** fix the storm staging, the slow map, the room that shows before Sam, and the scenes running late behind the voice; analyse OpenMontage, HyperFrames and youtube-agent-skill in depth and run their brains through Claude; test hand-drawn and motion graphics with a real Claude plan; never waste Claude's tokens; make the program able to edit in any style.
- **Research:** research/openmontage-and-hyperframes-brains.md. youtube-agent-skill has no newer commit than the 0.14 port (`a2feb21`).
- **0.25.0, atelier engine (P06h):** art direction in the plan, one Claude frame worker per designed shot, HyperFrames-style compositions checked for safety and layout, rendered frame by frame in the local browser with GSAP 3.15 and warped onto the narrator's words; HyperFrames recipes vendored (Apache-2.0); new launch style "Atelier · designed per video". DRAWN-SCENES.md section 11.
- **Live tests (demo workspace, real Claude on the owner's subscription; tokens as reported by Claude):**
  - Stickman plan: 49,017 tokens (plan 27,807; continuity review 21,210, which fixed one place jump and one misquoted stamp). Claude chose two atelier shots for the big numbers; their frames cost 41,396 tokens at high effort. 17 shots drawn; 1080p render, all 9 checks passed. Frame review: the last scene showed the room before Sam (fixed: characters arrive with their shot); the expression "curious" was unknown (now mapped).
  - Atelier plan: 19,006 tokens for the plan; 9 designed shots in 11 frame answers, 167,486 tokens. One retry was a false alarm of our own audit (a counter's masked digits; fixed), one was real (text off the frame; Claude fixed it). The plan picked stock footage for the hook on a PC without a stock key (new plans now only offer sources with a tested connection; the demo hook became a drawn shot by owner edit). The first render failed the black-frame check twice (near-black openings); the two shots were redesigned on their own for 14,124 and 14,255 tokens, and the re-render passed all 9 checks.
  - Hand-drawn plan: the first attempt was lost (16,770 tokens) because Claude repeated a scene's sentence range on one shot; extra fields are now dropped. Second attempt: 35,723 tokens (the review rebuilt one shot that jumped from the home to a field and kept one real move with a reason). 13 shots drawn; render passed all 9 checks. Open: the opening shot holds 3.3 s (style limit 2.5 s); the critic lists it.
  - Motion graphics plan: 45,147 tokens with frame design off (the review moved six arrows and one heart onto their words and kept one storm layout). 18 shots drawn; render passed all 9 checks. Frame review: faces on the dark palette were dark, and a burst stayed behind while its counter moved to the top edge; fixed (light faces, effects follow what they were placed on, big words keep headroom); the re-render passed all 9 checks.
- **0.25.1 repairs (DRAWN-SCENES.md section 12):** frame workers at medium effort; the audit counts only visible text; the first-frame rule and a black-frame probe before the render; "Redesign" for one atelier shot (Room 04) and "Drop the atelier design" in the shot edit; owner edits keep frames, the art direction and the compose report (they were silently dropped); only fetchable sources offered; extra plan fields dropped; characters on the first frame (`drawn-scene/7`); near-miss expressions; the atelier guide is not sent when frame design is off; an interrupted drawing says it is local and free.
- **Tests:** atelier (masked counters, black probe), scene (fetchable sources, frames survive edits, redesign success/failure/brief/tokens, drop design, extra fields, guide off), sketch (near-miss faces), drawn (characters on the first frame), ai (frame effort). `npm run check` passed; `npm test` 238/238 passed.
- **Not tested:** ElevenLabs word timestamps live (no key on this PC yet); fish.audio is not a supported narration provider; Shorts (vertical) atelier shots; the Room 04 "Redesign" button in the browser (the API is covered by tests); other rooms still reject Claude answers with extra fields (flagged as a separate task).

  No GitHub push.

### 2026-10-10 — live test and stickman engine v3 (0.24.0)

- **Owner request:** test a brand-new Claude plan with the new rules and a fresh edit of the demo, then continue to the next build (the stickman engine, per the owner's order).
- **Live test (demo workspace, real Claude on the owner's subscription):**
  - First attempt: Claude's plan was rejected because its summary had 663 characters (limit 600), 16,958 tokens lost. Fixed: descriptive text (summary, directions, notes, queries, image prompts) is trimmed at a word; on-screen text stays strict.
  - Second attempt: 37,537 tokens (read 22,341; answer about 6,400; thinking about 8,800). The continuity review answered every note: 2 place jumps fixed, 3 real moves kept with reasons in the shot notes, 1 on-screen text corrected to match the words. 0 continuity warnings; nothing left for the program to mend. One effect name ("highlight") was not in the vocabulary; near-miss names now map to real ones.
  - Fresh edit: 17 clips, 0 critical, 0 suggestions; no automatic fixes were needed on drawn shots (the brain's fixes apply to stock and still edits, covered by tests); the caption-speed note follows the fast demo voice.
  - 17 shots drawn in 215 s; 1080p render with all 9 checks passing.
- **Frame review → engine v3:** "45 every second" ran off the frame under a focus zoom; lone icons on plain backdrops; still props; small characters; danger mood tinted faces pink; shots could open empty; a character popped in again after a cut inside a scene. All fixed (see DRAWN-SCENES.md section 9). The camera fix was found by drawing the shot alone with the style's real font (Patrick Hand): the zoom now never goes closer than the words and the faces fit together.
- **Code:** `drawn-engine.js`, `drawn-kit.js` (`K.pill`), `drawn-figures.js` (sizes), `drawn-sets.js` (danger mood), `sketch.js` (VERSION drawn-scene/6, `FX_NEAR`, carry in `Sk.mend`), `scene-room.js` (trimmed descriptive text).
- **Tests:** `tests/sketch.test.js` (near-miss effects, carry), `tests/scene.test.js` (trim), `tests/drawn.test.js` (browser). `npm run check` passed; `npm test` **230/230 passed, 0 skipped** (370 s).
- **Not tested:** the hand-drawn and motion-graphics engines with a real Claude plan (next in the owner's order); a fresh Claude plan with the carry fix (the demo plan predates it).

  No GitHub push.

### 2026-10-09 — the program fixes what it can, and says so (0.23.1)

- **Owner review (screenshots):** (1) do Claude's plans waste tokens on explaining itself; (2) what are the six scene-plan warnings, does the program fix them; (3, 5) "Failed to fetch" when saving settings; (4) Room 08 listed 13 suggestions without changing the video.
- **Findings:**
  - (1) Claude's answers are compact JSON (the 16-shot plan answer is about 4,700 tokens). Most output is Claude's thinking before it answers: about 9,600 of 14,297 output tokens in the plan and 5,500 of 6,885 in the review (effort high). The real waste was in two of the four test runs (71,839 and 17,734 tokens): the review answer was cut off at the 16,000-token ceiling and thrown away.
  - (2) The warnings were saved with the plan by an older rule; with today's rules only one remained (nature to beach), and the words say "sand into glass".
  - (3, 5) The demo program had been stopped (by me at the end of the previous turn) while its page stayed open; the page showed the browser's bare "Failed to fetch".
  - (4) All 13 were one cause: the demo narrator speaks up to 30 characters a second, and captions must show exactly what is said.
- **Code:** `editing-brain.js` (autoFix, new fix operations, caption advice), `editing-room.js` (fixes applied on drafting, listed), `sketch.js` (word-aware continuity, mend), `scene-room.js` (mend on Claude/free plans, review keeps moves with reasons, live continuity notes, 32,000-token answer room, review out of room keeps the plan, token split), `review.js` and `render-room.js` (one item for fast captions, the brain's fixes in Room 08), `server.js` (stray errors logged, program keeps running), pages `public/app.js` (banner, plain message), `public/scene-room.js`, `public/editing-room.js`, `public/review-room.js`, `public/index.html`, `public/style.css`; tests `tests/fake-claude.js` and `tests/scene.test.js` (streamed answers like the real API).
- **Tests:** new assertions in `tests/sketch.test.js`, `tests/editing.test.js`, `tests/qc-review.test.js`, `tests/scene.test.js`. `npm run check` passed; `npm test` **229/229 passed, 0 skipped** (278 s).
- **Browser check (demo workspace):** the plan shows 0 warnings and "4 fixed before you saw it"; job lines show read/wrote; Room 08 shows one caption-speed item with 13 moment buttons; stopping the program shows the banner and the plain message, and the page reconnects when it is back.
- **Not tested:** a fresh Claude plan with the new continuity mending and token split (it uses tokens); a fresh edit of the demo with the automatic fixes on drawn shots (drawn edits rarely have fixable findings).

  No GitHub push.

### 2026-10-09 — music and sound effects (0.23.0)

- **Owner request:** "add music and sfx build this room now all the related settings into the audio room like music, sfx or all the things". Read [AUDIO-ROOM.md](AUDIO-ROOM.md).
- **Code:**
  - `music.js` and `soundtrack.js` (new).
  - `audio.js`: music and sfx blocks in the edit's audio settings, the mix filters in readiness.
  - `editing-room.js`: the render scope carries the music cues and effects with files, times and levels.
  - `render-room.js`: the mix stage (checksums, one filter graph, measure, normalize the whole mix).
  - `server.js`: routes, workers and state.
  - Page: `public/audio-room.js` (score, settings, library, players, mix settings), `public/editing-room.js` (the set-audio op), `public/render-room.js` (forms), `public/app.js`, `public/style.css`.
- **Tests:**
  - `tests/soundtrack.test.js` (3): score rules and repair, effect placement by density, a real FFmpeg mix for every ducking choice.
  - `tests/editing.test.js`: a Claude score generated through a fake ElevenLabs (real MP3s), the commercial-use gate, cost confirmation, the monthly limit and a deliberate retry, then a render with the music under the voice at -16 LUFS; the drawn-cutaway render now also places and mixes effects on its drawn moments.
  - Two bugs found and fixed: generated files were checksummed wrongly (the render and the players would have refused them), and the free score saw back-to-back scenes as overlapping after rounding (found in the browser on the demo plan; the test now uses those exact times).
  - `npm run check` passed; `npm test` **229/229 passed, 0 skipped** (367 s).
- **Browser check (demo workspace, not the owner's data):** the room shows the score, settings and library; the free score made two cues; settings saved with the commercial-use confirmation; Generate refuses without a tested ElevenLabs connection; music cannot be switched on before the score is generated.
- **Not tested:**
  - live ElevenLabs music and sound effects (they need the owner's key and spend money);
  - a real Claude score;
  - listening to a real mix.

  No GitHub push.

### 2026-10-09 — voice direction (0.22.0)

- **Owner request:** the narrator's voice should change with the script (plain, happy, sad, energetic, quiet), guided by the script, the style and competitor techniques. Read [VOICE-DIRECTION.md](VOICE-DIRECTION.md).
- **Code:**
  - `delivery.js` and `voice-direction.js` (new), and the page script `public/voice-direction.js`.
  - `store.js`: `directionId` on auditions, direction checks in the scope, `voiceDirectionLines`, direction in handoffs.
  - `voice.js`: performs the segments.
  - `ai.js`: task `voice`.
  - `server.js`: routes, worker and state.
  - `scene-room.js` and `sketch.js`: sentences carry their delivery to Claude.
  - `app.js`: the panel in the Voice Room.
- **Tests:** `tests/delivery.test.js` (4: validation and repair, provider segments, the Claude job and owner edits, an audition performing tags with varied speed). `npm run check` passed; `npm test` **225/225 passed, 0 skipped**.
- **Not tested:**
  - live ElevenLabs v3/v4 performance (it needs the owner's key);
  - the Voice Room panel in the browser;
  - the scene planner prompt with real deliveries.

  No GitHub push.

### 2026-10-09 — engine reasoning, unlimited cast and the continuity review (0.21.0)

- **Owner review of the 0.20 demo:**
  - The engine pairing rules must not be hard-coded and must not be called the owner's rule: the owner gave a hint and wants Claude to reason about what fits where.
  - Quality comes first, so render speed should not cost quality.
  - Characters as many as the script needs.
  - Scenes must match the script and keep continuity.
  - Voice expression and an Audio Room with music and SFX are next.
  - The order is the stickman engine first, then the other engines step by step.
- **Code:**
  - `engines.js` rewritten as strengths, risks and usual mixes. `sketch.js` allows any drawing engine, a cast of up to 40, settings, continuity notes and new guide rules (script match, continuity).
  - `scene-room.js`:
    - scene settings;
    - a warning when a shot leaves the main look without a reason;
    - continuity warnings;
    - the continuity review (`reviewPlan`, its own token limit, tolerant JSON reading);
    - settings `continuityReview` and `reviewTokenLimit`.
  - `style.js`: launch library v3.
  - `motion.js`, `render-room.js`, `scene-room.js`: lossless PNG frames again; drawn intermediates at CRF 12 with the slow preset.
- **Real Claude test** on the demo workspace:
  - The first two runs exposed a review answer budget that was too small; it is now a separate limit.
  - The third run: the plan plus the review used 43,222 tokens, and the review changed 4 of 18 shots with plain-language reasons.
- **Tests:** engines rewritten (2); sketch tests extended (7); the planner test covers the review (redraw applied, reasons kept, unknown labels ignored); the documentary test expects a reason warning instead of a refusal.
  - `npm run check` passed; `npm test` **221/221 passed, 0 skipped**.
- **Not tested:**
  - a full render of the reviewed plan;
  - hand-drawn and motion styles end to end.

  No GitHub push.

### 2026-10-09 — engines that work together: the stickman engine, hand-drawn and motion partners (0.20.0)

- **Owner review of the 0.19 demo:**
  - The scenes were plain; props looked like still images.
  - There was no scene building, no motion graphics, no gestures, and the pace was slow.
  - The owner wants stick characters like their reference (big heads, looks, expressions) and Claude reasoning about characters.
  - Styles should update automatically.
  - Engines should work together, with sensible pairings (never stickman inside hand-drawn).
  - Budget is not a concern; quality is. Built P06d; read [DRAWN-SCENES.md](DRAWN-SCENES.md).
- **Code:**
  - `engines.js` (new): the matrix of primary engines, partners and refusals; planner sources; Claude's guide.
  - `sketch.js`: the cast; the vocabulary (poses, expressions, emotes, props, sets, moods, camera, transitions, effects, text styles); cues; lenient and strict checks; the fallback; the guide.
  - `drawn-kit.js`, `drawn-props.js`, `drawn-things.js`, `drawn-figures.js`, `drawn-sets.js`, `drawn-engine.js` (new): the browser engine. `motion-templates.js` delegates drawn shots to it, and `motion.js` loads it and captures opaque frames as JPEG.
  - `scene-room.js`:
    - partner sources;
    - cast across plan parts (16 sentences per part when drawing is primary);
    - cue timing;
    - repaired drawings with plan warnings, strict owner edits;
    - 720p previews timed on words.
  - `editing-brain.js`: cuts on cue words; drawn clips never trimmed; no plan overlays on drawn scenes.
  - `editing-room.js`: drawings in the render scope; no cut measurement for drawn clips.
  - `render-room.js`: redraws drawn shots on the captions' word times (up to three browsers), records frame hashes and the engine version, and treats drawn shots' own flashes as planned changes.
  - `style.js`: launch library v2 (Stickman drawn-only, faster pacing; Hand-drawn drawn-only; Documentary gains drawn cutaways); new launch specs added as drafts to unrevised launch profiles.
  - Scene Room: the cast and each shot's cue.
- **Demo** (separate demo workspace on this PC, never the owner's data):
  - The same lightning script as the 0.19 demo, so the two can be compared. The free Windows voice now runs at rate +2 with long pauses shortened outside the program (39.5 s instead of 62 s).
  - Claude planned 18 shots, all cued, with a cast of two: Sam (blue hoodie) and Dr. Volt (white curly hair, glasses, moustache, lab coat). It used motion shots for 45 per second, 4 million a day and 30,000 degrees. This took 105 s and 14,569 tokens, with no warnings.
  - Previews took 276 s. The edit had 18 clips, 15 of them cut on their cue words, and the critic found nothing.
  - The 1080p render went from 489 s to 150 s after switching to JPEG frames and three browsers. Every check passed.
  - The frame review found these issues, all fixed:
    - a counter hidden behind its own burst (backdrop effects now draw first);
    - a title card covering a drawn shot (no plan overlays on drawn scenes);
    - false hidden-cut flags on drawn flashes;
    - a character and a stamp cropped during zooms (the camera now keeps characters and words in frame);
    - a slow ink reveal.
- **Tests:**
  - new `tests/engines.test.js` (2) and `tests/drawn.test.js` (every vocabulary word draws, frames are identical on redraw, shots never sit still);
  - `tests/sketch.test.js` rewritten (6);
  - the drawn-scene planner test (cast, cues, repairs, strict owner edits, 720p preview);
  - editing tests for cue cuts and a documentary with hand-drawn and motion cutaways rendered on words;
  - a style test for launch-library upgrades.
  - `npm run check` passed; `npm test` **220/220 passed, 0 skipped (263 s)**.
- **Not tested:**
  - ElevenLabs narration with drawn shots;
  - Shorts drawn shots end to end;
  - hand-drawn and motion styles end to end with real Claude plans (only in automatic tests and contact sheets).

  No GitHub push.

### 2026-10-08 — drawn scenes for stick-figure, hand-drawn and motion-graphics videos (0.19.0)

- Owner request: see a real editing draft, "i want stick animation or motion graphic or handdrawn video ... the editing brains i added i want to test those". The styles and skills existed, but no engine drew their shots. Built P06c; read [DRAWN-SCENES.md](DRAWN-SCENES.md).
- **Code**:
  - `sketch.js` (new): the vocabulary, validation, fallback from the narration, Claude guide and engine version.
  - `motion-templates.js`: the `sketch-scene` template.
  - `visual-sources.js`: the `drawn-scene` capability makes `generated-graphics` executable.
  - `scene-room.js`: sketches in plans (Claude, rules, edits), `queueDrawAll`/`runDraw`, browser option.
  - `render-room.js`: drawn adapters assemble like a montage.
  - `editing-brain.js`: no overlays on drawn scenes; a stat label stops at its clause.
  - `captions.js`: light-palette captions in the style ink.
  - `style.js`: Stickman's primary source is generated-graphics; renderer notes.
  - UI: "Draw all scenes" and the drawing summary per shot.
- **Demo** (separate demo workspace, never the owner's data; free Windows voice, Microsoft David):
  - a 62-second lightning explainer in the Stickman style;
  - Claude's scene plan (17 drawn shots; one hook shot switched from a paid AI image to a drawing);
  - Draw all, the edit and a 1080p render (demo-only preset), all file checks passing.
  - Reviewing the frames found five issues, all fixed and redrawn:
    - captions unreadable on white;
    - a grey scene-text box duplicating drawn words;
    - text off the frame edge;
    - slow draw-on;
    - an unclear globe and sand; then a chalkboard shot breaking caption contrast, text over props, a duplicated stat with a bad label, and labels on arrows.
  - The video was sent to the owner.
- **Tests**:
  - `tests/sketch.test.js` (3);
  - a drawn-scene test in `tests/scene.test.js`: rules sketches, a Claude bad prop named, owner redraw, a real drawing by the program, no redraw of an unchanged shot, renderer not blocking;
  - caption contrast and the no-overlay/stat-label checks in `tests/captions.test.js`.
  - `npm run check` passed; `npm test` **211/211 passed, 0 skipped** (210 s; one earlier run took 42 min only because the demo was drawing and rendering at the same time).
- **Not tested**: ElevenLabs narration with drawn scenes, Shorts (vertical) drawn scenes beyond layout scaling, Hand-drawn Canvas and Motion Graphics end to end (same engine, different finish). No GitHub push.

### 2026-10-08 — Room 09 Packaging (0.18.0)

- P10 built; read [PACKAGING-ROOM.md](PACKAGING-ROOM.md).
  - `packaging.js` (pure) covers:
    - validation;
    - checks: honest figures (digits or English number words), YouTube limits, title/thumbnail craft, writing voice, disclosure, chapters;
    - the composed description (text, chapters, AI note, visual credits);
    - the thumbnail ASS layer;
    - Claude's prompt and answer.
  - `packaging-room.js`:
    - immutable revisions;
    - content-addressed 1280x720 thumbnails from the approved visuals with the pinned FFmpeg (`eq` and `vignette` added to readiness);
    - Claude drafts inside a token reservation;
    - a named approval only for a Room 08-approved render, going stale on change;
    - export text for YouTube Studio.
  - `public/packaging-room.js`: Room 09 live, with full-size and phone-size thumbnails and a download link.
- Tests: `tests/packaging.test.js` (4) and an end-to-end Room 09 test with real FFmpeg (free start, owner edit, unsupported figure, Room 08 gate, approval, Claude draft via a stand-in, stale approval, tampered thumbnail). The last full run was 206/206 before the final small fixes (spelled-out figures, forgiving accent words); afterwards `npm run check` passed and `tests/packaging.test.js` passed 4/4. The full suite was not re-run after those fixes.
- Browser check: free start drew 3 thumbnails; the edit dialog saved r2; Room 08 approval by flagged moments; package approval refused until the phone-size box was ticked, then approved.
  - The check also found the false "unsupported 5,000" (the script says "five thousand"), which was fixed.
  - One real Claude draft (7,196 tokens) was rejected because an accent word was not among its overlay words. The parser now drops such an accent, but the real draft was not repeated.
- Not tested: a successful real Claude package draft, real owner material. No GitHub push.

### 2026-10-08 — Claude frame scan and videos of any length (0.17.0)

- Owner requests (2026-10-08):
  - "make claude to check for the frames": the owner only checks errors, not the whole video.
  - "do not want the program to be hardcoded or packed too small": 5-, 10-, 20-, 30-minute videos or longer, at the owner's choice.
- **Frame scan (P09b, [REVIEW-QC.md](REVIEW-QC.md) §4).**
  - `frame-scan.js` samples a frame at every clip and graphic, the hook at 0.5 s steps, and fill-ins at ≤4 s.
  - Contact sheets are cut from the real render with the pinned FFmpeg (16 frames each). Six sheets go to Claude per answer, with notes on what the narration, caption, shot and graphic are at each frame.
  - Each answer is parsed strictly (frame, severity, kind, what, fix) and its findings are kept.
  - Tokens are reserved per answer (23,200); nothing retries by itself. Failed answers are retried deliberately and alone.
  - Optional per-family automatic scan, switched on by name.
  - Findings join the Room 08 list with their frame and repair link. After a completed scan the verdict may confirm "checked every flagged moment" instead of a full watch.
  - `ai.js` sends image prompts to Claude Code as a stream-json user message, still with no tools. One tiny live call ("red" square) verified that path first.
- **Any length ([VIDEO-LENGTH.md](VIDEO-LENGTH.md)).**
  - Drafts carry `targetMinutes` (1-180). The script word range, paragraphs, answer room and job token limit scale with it.
  - API answers above 16,000 tokens are streamed; Claude Code timeouts scale with the answer size.
  - Scene plans of long scripts run in parts of 60 sentences, keeping finished parts and settling usage per attempt. Sanity bounds are now 2,000 scenes / 6,000 shots.
  - Narration: per-narration characters up to 2,000,000; 5-minute requests; analysis and join timeouts scale.
  - Pause analysis timeout scales; FFmpeg output capture is 4 MiB; the overview contact sheet holds up to 300 frames.
  - The family form's token fields now match the server (the old UI capped the script job at 8,000 tokens).
- **Tests**:
  - `tests/frame-scan.test.js` (3): sampling, sheets, prompt notes, strict answer checks, image path to Claude Code.
  - The Editing Room render test now scans the real render with a stand-in Claude: sheets, answers, settled usage, findings in the review, and a verdict passed by flagged moments.
  - A 30-minute script test: policy, store, job limit, streamed answer, quality gate.
  - A 3-part scene plan with a bad part retried alone and usage settled once per call.
  - Streaming fake added.
  - `npm run check` passed; `npm test` **201/201 passed, 0 skipped** (136 s).
- **Measured, scratch workspace with synthetic media**:
  - A 25.5-minute edit: 276 clips, 562 captions, 42 graphics, 7 valid chapters.
  - It rendered at 360p in 393 s (198.5 MB) with all nine file checks passing (273 cuts, all planned).
  - Its Review & QC report took 1.1 s; page state was 517 KB.
- **Real scan, scratch 4:15 render, on the owner's subscription**:
  - 93 frames in one Opus 5.5 answer, 46 s, 18,800 tokens (15,856 in / 2,944 out) inside a 23,200 reservation.
  - 14 findings, 7 of them critical. On the synthetic test footage Claude flagged:
    - the test patterns as unrelated to the narration;
    - TV static as a broken signal;
    - captions lost on the white colour bars;
    - a corner label on a clip;
    - a static-looking opening.
  - Every finding showed its frame; no CSP violations.
  - The browser check found the thumbnail overlapping the text column (fixed) and the acceptance wording omitting Claude (fixed).
- **Not tested**: real narration and stock media at 20-30 minutes, a 60-minute-plus render, final 1080p masters (P11), the API-key streaming path against the live API (tested against a streaming fake). No GitHub push.

### 2026-10-08 — Room 08 Review & QC (0.16.0)

- P09 (CONTINUATION-REVIEW step 3), built around existing evidence with no second approval chain. See [REVIEW-QC.md](REVIEW-QC.md).
- Render worker: full decode (`-v error`, any error line or non-zero exit fails), audio/video alignment from ffprobe (start and end within one frame; end within one frame + 50 ms), audio clipping when the edit has no narration finish, a dense hook contact sheet (1 s steps over 15 s; 0.5 s over a Short's first 5 s), tile geometry for both sheets from their real size, and time spans on black-frame, frozen-picture and unplanned-cut checks. New file kind `hook`.
- `review.js` (pure): blockers (out of date, missing/changed files, failed or missing decode proof); one issue list in time order from failed render checks (one entry per span, naming the clip), the critic (with its fix ops), and captions caption by caption (the critic's caption summaries are replaced; coverage against the narration sentences is added); repair links (clip editor, caption correction, graphic editor, critic fix, Audio Room); a sentence-by-sentence aligned read (captions, clips, cuts, graphics, thumbnail tile, issue count); status blocked / awaiting verdict / approved / changes requested; a "not checked" list.
- `RenderRoom.qcReport` + `GET /api/renders/:id/qc`. The verdict now refuses any blocker and requires acceptance of every critical editor/caption finding from the review (coverage included); it records the review counts. Duplicate file checks in the verdict were replaced by the review's integrity check.
- UI: `public/review-room.js` (Room 08 live). Timecodes, contact-sheet tiles and sentence rows jump the player. Repair buttons open the right dialog in the Editing or Audio Room. The verdict form moved here; the Editing and Audio Rooms link to it. The page CSP forbids inline style attributes, so tile and thumbnail geometry is applied through the CSSOM (`qcApplyLayout`). The first browser pass caught this (CSP violations); after the fix, 0 violations were seen and tiles sit within 1 px of their frames.
- Tests: `tests/qc-review.test.js` (4). Covers decode and alignment rules, real FFmpeg failing fixtures (truncated MP4, damaged bytes, 0.5 s shifted audio), blockers and the status ladder, timecoded findings, repairs, caption entries, coverage, and the aligned read. The Editing Room render test now asserts the new checks, the hook sheet, the report, the integrity blocker on a tampered file, the approved status and invalidation by a newer edit. `npm run check` passed; `npm test` **196/196 passed, 0 skipped** (136 s) on Node 24.18.1, FFmpeg 8.1.2, Edge.
- Browser check on a disposable scratch workspace (port 3472, never data/control-room.sqlite), real local renders of a 4:15 synthetic edit:
  - all 9 file checks passed (full decode; alignment +0/−15 ms; clipping −30.9 dBTP);
  - Room 08 showed "Ready for your verdict", 4 editor issues, 42 aligned sentence rows with thumbnails and 66 labelled tiles;
  - time chips and tiles moved the player; "Change S01A" opened the clip dialog in the Editing Room;
  - the verdict form refused missing confirmations, then recorded a pass ("Approved");
  - a caption correction afterwards turned the page to "Blocked" with "The earlier approval no longer applies".
- Not tested: real owner material, a long-form render longer than 4:15, the review of a final master (P11). No live provider call was made; no GitHub push.

### 2026-10-08 — caption corrections and WebVTT (0.15.1)

- P07 gap closing (CONTINUATION-REVIEW step 2). `captions.editCaption` and the editing-brain op `set-caption {groupId, text}` / `{groupId, reset: true}` change one caption's wording in a new immutable edit revision. Timing never moves; the group keeps the narration's timed words, so the coverage check still compares the narration and a reset restores them. `*word*` sets the single emphasised word (punctuation may sit outside). Text is validated: at most two lines' worth of characters, no control characters, braces, backslashes or `-->` (ASS/SRT/VTT safety). The critic adds a `captions-edited` nitpick naming the corrected captions.
- `captions.vtt` and `GET /api/edit-revisions/:id/captions.vtt` (`text/vtt`, escaped `&<>`); `EditingRoom.captionsSrt` became `captionsFile(revisionId, kind)`.
- Editing Room: **Read and correct the captions** lists a **Correct** button per caption (hidden on stale edits); the dialog shows the narration's words, the timing and a reset checkbox once a caption was corrected; **Download WebVTT** sits beside the SRT button.
- Tests: 2 new caption tests (WebVTT cues equal the SRT cues, escaping; correction, validation, reset), op/critic coverage in the captions test, and an Editing Room revision test (correction gives r4 with unchanged timing, SRT and WebVTT carry the corrected words, filename `-r4.vtt`, undo restores the hash) plus 404 checks for both sidecar routes. `npm run check` passed; `npm test` **192/192 passed, 0 skipped** on Node 24.18.1 with FFmpeg 8.1.2 and Edge.
- Browser check on a disposable scratch workspace (port 3472, never data/control-room.sqlite): the dialog opened with the emphasis marked; a correction saved as r4 with the timing unchanged; the WebVTT download returned `text/vtt` with the corrected words and an `-r4.vtt` filename; the critic note appeared; the reset checkbox saved r5 with the narration's words and the original emphasis; no console errors. A doubled full stop in the dialog hint and the reset checkbox layout were fixed during the check.
- Not tested: a real ElevenLabs narration, a real render of a corrected caption (the render reads the same `lines` already covered by the ASS tests). Measured word alignment is still not built. No live provider call was made; no GitHub push.

### 2026-10-07 — narration-only Audio Room and continuation review (0.15.0)

- Owner decisions: keep the current Claude direction; build narration-only first and choose music later. The pre-existing provider migration was preserved. Current architecture, confirmed findings, remaining stages and the continuation's file inventory are in [CONTINUATION-REVIEW.md](CONTINUATION-REVIEW.md).
- P08a: added pure `audio.js` helpers and Room 07 UI. Audio settings are immutable edit operations, reused by the pinned render worker. Normalization measures the stereo narration, applies a second pass, saves a 48 kHz stereo 24-bit WAV and checks the actual encoded AAC for duration, layout, loudness, true peak and silence. Original-level mode is available. Source timing and source files stay intact. Passing audio QC plus a named listening confirmation are required for approval. Full P08 remains `testing` because music, SFX and real-narration acceptance are outstanding. See [AUDIO-ROOM.md](AUDIO-ROOM.md).
- Integrity fixes: hash-check media downloads and files used for approval (including same-size corruption); reject superseded queued edits before rendering; isolate `:memory:` application's media/protected-key roots in OS temporary directories. New HTTP coverage verifies temporary roots, range streaming, invalid ranges, guarded writes and same-size tampering.
- Restored the regression baseline after the incomplete Claude fixture migration: updated provider payloads, writer dependencies, token-limit assertions and UI names; concurrency coverage now measures overlap rather than wall-clock thresholds.
- Browser checks found and fixed a misplaced listening checkbox and mobile action-row overflow. The final review form rejects missing listening confirmation and stores a completed synthetic-fixture verdict; a subsequent settings revision requires a fresh preview and does not inherit the old proof.
- Verification on Windows Node 24.18.1 with installed FFmpeg/ffprobe 8.1.2: `npm run tracker` passed; `npm run check` passed; final `npm test` **190/190 passed, 0 failed, 0 skipped**, 305.1 seconds. Real Windows DPAPI tests ran under the normal user account. The earlier focused audio/editing/scene run passed 26/26 with no skips. `git diff --check` passed. The default npm wrapper on this PC points at a missing roaming installation, so these npm scripts were run through `C:/Program Files/nodejs/node_modules/npm/bin/npm-cli.js` with Node; the system installation was not changed.
- Browser verification used a disposable loopback workspace, synthetic narration/media and blocked provider calls: empty-family isolation; invalid loudness rejected; settings create r2; real 36-second audio/video preview; native playback (ready state 4, time advanced without error); encoded result −16.02 LUFS; missing-listening rejection; named test verdict; original-level change creates r3 with a new preview requirement. At desktop width 1280 and mobile 390 × 844, final document scroll width matched client width (1265 and 375 respectively). Mobile settings were visually inspected. No browser error logs remained. Screenshots are local ignored artifacts in `test-results/audio-desktop.jpg` and `test-results/audio-mobile.jpg`.
- No live Claude, YouTube, NexLev, ElevenLabs, stock or AI-image call was made. Synthetic tests do not verify natural speech, actual rights or professional creative quality. Long-form throughput, live-provider migration, backup restore, final masters, localization and publishing remain unverified. P07 caption editing/WebVTT/alignment gaps remain recorded; no dependent release stage was enabled.
- Delivered in place to `%USERPROFILE%\Desktop\YT\youtube`. The owner's database was not used for tests. No GitHub push or separate project folder was created.

### 2026-09-08 - source review and structure

- Created a separate `outputs/youtube-control-room` project folder beside the PDF.
- Reviewed the blueprint, upstream main entry point, credential behavior, scheduler, metadata validation and FFmpeg helper.
- Recorded a selective-reuse decision. Downloaded full automation source for inspection, but did not run its entry point, install its dependencies, import secrets or start its scheduler.
- Copied unmodified metadata and FFmpeg helpers with their MIT license. Retained the other two repositories' selected reference files and licenses.
- Selected Node 24 standard-library HTTP, SQLite and test runner. No npm dependencies are required by this release.

### 2026-09-08 - local application

- Implemented family settings: name, audience tier, explicit countries, audience description, niche hypothesis, format, EN/ES locales, planning time zone, weekly cadence and monthly budget in integer cents.
- Every family gets EN, ES and IT slots marked not connected. Fifteen active families is the pilot product limit; archiving preserves drafts.
- Implemented original drafts, optional sources, source permission notes, factual/fiction distinction and creator review attestation.
- Added draft -> in_review -> approved transitions. Missing required evidence/rights/script fields block review. Edits increment content revision, clear previous approval and clear derived storyboard/edition states.
- Added saved storyboard jobs keyed by content ID and revision. Repeated requests reuse the same job. Changed drafts/archived families cancel stale jobs. The job produces only an explicitly approximate planning scaffold.
- Added export with version, family, script, sources, scenes, language statuses and limitations. User text is rendered as text or escaped HTML.
- Added loopback binding, allowed Host/Origin checks, per-process write token, JSON input limit, fixed static routes and optimistic conflict detection.
- Added Overview, Families, Studio, Connections and Build progress UI. Counts come from stored records; no demo metrics are seeded.

### 2026-10-04 - owner decisions, competitor channels and Style Library (0.7.0)

- Recorded the owner's decisions in AGENTS.md, build-status.json and this file. Delivery changed to the owner's local folder; GitHub pushes only on request.
- Housekeeping: test fixtures that hard-coded September 2026 expiry dates now compute dates relative to today (one test had started failing after 30 Sep 2026). The app version is read from package.json and shown in the sidebar and health endpoint instead of a stale "Version 0.5" label.
- F07: families store 0-10 validated competitor channel references (@handle, UC… ID, /channel/ and /user/ links). Duplicates, video, playlist, /c/ and non-YouTube links are rejected. Competitor edits do not revoke approved scripts. The family card shows the list and asks for 3-10.
- P03: new `style.js` module and `public/style-room.js` UI. Five launch profiles are seeded as drafts. Revisions are immutable (SQLite triggers block spec updates and deletes), carry SHA-256 hashes and field-level diffs, and need named human approval with three confirmations. Custom and derived styles are supported. Assignments: family default, acknowledged channel overrides, manual-only approved fallbacks, revoke and retire, all with a supersede history and dependency-ledger entries. Renderer support matrices block impossible format/fps/transition/camera combinations. Text/background contrast must reach 4.5:1 and the reference share is capped at 30%.
- Documentary Montage (FFmpeg montage) is chosen as the first executable style for P05.
- NexLev integration research for R06: the REST API uses base `https://prod.dashboard.nexlev.io/api` with an `x-api-key` header (endpoints under `/external/...` for niche overview, similar channels, outliers, channel videos, analytics and transcripts); the MCP server uses OAuth. Recorded in REPOSITORIES.md; nothing is connected yet.
- Verification: `npm run check` passed; full suite 112 tests, 110 passed, 2 skipped (Windows-only DPAPI) on Node 22 in the build sandbox; new files `tests/style.test.js` (9) and `tests/competitors.test.js` (3). Chromium drove approve → assign → override → fallback → new revision → spec viewer at 1440 × 1400 and the Style Room at 390 × 844 with no horizontal overflow and no console/CSP errors. Not yet run: the suite on the owner's Node 24 Windows machine and the Windows DPAPI checks.

### 2026-10-04 - Competitor Intelligence and Niche Factory (0.8.0)

- New modules: `intel-sources.js` (bounded JSON reads, tolerant normalisation of NexLev/YouTube payloads, copy-guard shingles, `NexLevClient`, `YouTubePublicClient`, `QuotaLedger` with per-job reserve/settle/unknown/release for NexLev requests per UTC month and YouTube units per Pacific day), `competitor-intel.js` (R05) and `niche-factory.js` (R06). UI in `public/intelligence.js` with two new pages (Competitors, Niche Factory) and one shared dialog. NexLev added as a connector provider with a 1-request metadata test.
- R05: per-family scan settings, revisioned owner observations per competitor, explicit scans (NexLev profile/videos/outliers/transcripts; YouTube public data display-only unless the owner records YouTube derived-metrics approval; purged after 30 days), Hermes blueprints with evidence refs, prompt compaction to the analysis token limit, 30/70 rule and 8-word copy guard, named review with three confirmations, supersede/revoke, outdated detection when the competitor list changes. Effects: Hermes script guidance (script job type carries the guidance analysis id), narrator-form prefill, and a new style draft with validated adjustments (invalid ones skipped and listed; reference share capped at 30%).
- R06: revisioned owner niche ideas (keywords, seed channels), NexLev discovery (niche overview, similar channels, keyword search, analytics estimates), Hermes evaluation with exactly 20 distinct episode ideas and evidence refs, rubric score 25/25/20/15/15 computed in code, hard filters (rights, evidence, suitability, cost, originality) forcing "do not produce", 6-word title copy guard, separate monthly token budget, shortlist/reject/approve review, and family creation from an approved niche (prefilled form, then linked and locked).
- Interrupted jobs are marked on restart; deliberate retries (3 attempts at most) require confirmation when provider usage is unknown.
- Verification: `npm run check` passed; full suite 123 tests, 121 passed, 2 skipped (Windows-only DPAPI) on Node 22 in the build sandbox; `tests/intelligence.test.js` adds 11 checks with a fake NexLev/YouTube/Hermes network. Chromium (desktop 1440 px and 390 x 844) drove observations → scan → blueprint → refused approval without confirmations → approval → style draft → narrator prefill, and niche idea → discovery → evaluation (81, strong) → approval → family created and linked; blocked, interrupted and do-not-produce states were rendered. No page errors, no CSP violations, no horizontal overflow. These are fixture checks; no live NexLev, YouTube or Hermes call was made.

### 2026-10-04 - Blend picks and Scene & Visual Room (0.9.0)

- R05 blend picks (owner request): every competitor link on the Competitors page gets five toggles (voice-over, narration, editing, thumbnails, visuals); picks are revisioned per family (`competitor_picks`). The analysis sends Hermes the picked channels per area, and validation enforces that adopted patterns only use picked areas and cite picked channels, with at most 30% reference per area as well as overall. A blend recipe shows each area's sources or "100% your own". New picks make an approved blueprint outdated. Outputs: voice → narrator draft, narration → script guidance, editing → style draft, thumbnails → packaging brief (new), visuals → scene planner guidance.
- P04 foundations: `visual-sources.js` with a versioned capability registry (Pexels photo/video, Pixabay photo/video, OpenAI images), Pexels/Pixabay search clients (fixed origins, header key for Pexels, query key for Pixabay never logged), an OpenAI image client (b64 decode, PNG/JPEG sniffing), downloads restricted to provider media hosts with size caps, magic-byte checks and streaming SHA-256, ffprobe evidence and ffmpeg thumbnails. Pexels and Pixabay connector slots with one-request tests. QuotaLedger now also caps Pexels and Pixabay requests per UTC hour.
- P04 room: `scene-room.js` and `public/scene-room.js`. Sentence splitting (Latin, Urdu/Hindi/CJK punctuation; abbreviations merged), word-share timing from the approved narration, free rule-based plans and Hermes scene plans (token-budgeted, structural failures blocked, quality issues kept as draft issues), style-bound checks, competitor-name and "in the style of" guards, immutable trigger-protected revisions with stable scene/shot IDs, scene and shot edits, split/merge/add/remove, refresh for a new narration or style, plan review with two confirmations; stock search jobs with 24-hour cache and local previews, licensed imports, AI generation with per-family monthly budget and owner-entered prices, batch search/top-pick/generate with up-front cap and budget checks, deliberate retries (3 attempts, confirmation after interruption), restart recovery, selections with an audit log, board summary, visual approval with rights, sequence, warning and AI-disclosure confirmations, snapshot handoff and invalidation ledger entries.
- Verification: `npm run check` passed; full suite 133 tests, 131 passed, 2 skipped (Windows-only DPAPI) on Node 22 in the build sandbox; new `tests/scene.test.js` (9) uses real FFmpeg/ffprobe on generated media and a fake Pexels/Pixabay/OpenAI/Hermes network; `tests/intelligence.test.js` adds a blend-picks test. Chromium (1440 px and 390 × 844) drove a Hermes plan of 24 scenes / 48 shots → shot edit → plan approval → 40 stock searches → 40 licensed downloads → 8 AI images → shot change in the sourcing dialog → visual approval → handoff ready; and blend picks → scan → blend-constrained blueprint → approval → pick change → outdated. No page errors, no CSP violations, no horizontal overflow. These are fixture checks; no live Pexels, Pixabay, OpenAI or Hermes call was made.

### 2026-10-04 - FFmpeg readiness and assembly proxy (0.10.0)

- `render.js`: PATH resolution without a shell, SHA-256 of the FFmpeg/ffprobe binaries, filter and encoder inventory, a byte-identical fixture render, the proxy planner (frame-snapped shot boundaries, zoompan Ken Burns cycle scaled by the style's motion intensity, held or trimmed clips, lossless concat for cuts, frame-exact xfade chains for crossfade/dip-to-black with extended outgoing segments), bit-exact libx264/AAC settings, and blackdetect/freezedetect parsing.
- `render-room.js`: readiness history, owner pin of the exact binaries (re-checked before every render), render jobs from the Room 04 handoff (Documentary Montage / ffmpeg-montage only), input checksum verification, per-shot segment rendering with progress, narration mux, QC (duration, frame, audio, black, frozen with shot labels), contact sheet, immutable result and render manifest (commands with local paths removed, bounded logs), cancellation of queued or running renders, three deliberate attempts, restart recovery, out-of-date detection and the human style-proof verdict. Video is streamed with HTTP ranges.
- UI: Room 05 is active with the assembly preview (readiness card, pin, inputs gate, progress, player, QC findings, contact sheet, manifest link, verdict, history).
- Verification: `npm run check` passed; full suite 138 tests, 136 passed, 2 skipped (Windows-only DPAPI) on Node 22 with FFmpeg 6.1.1 in the build sandbox; new `tests/render.test.js` (5) renders real proxies and proves a byte-identical re-render, frame-exact cut/crossfade/dip-to-black assemblies, pin mismatch, cancellation and restart recovery. Chromium (1440 px and 390 × 844) ran readiness → pin → a 5-minute, 48-shot proxy (rendered in about 62 s) → QC (the flat AI fixture images were correctly flagged as frozen) → verdict. No page errors or horizontal overflow. Not yet verified: the owner's Windows FFmpeg build and real stock/AI visuals.

### 2026-10-05 - Skills Engine research and move to Claude Code

- Owner request: a Skills Engine holding every skill from his two "main brain" documents, owner-added skills, learning from the program's own work, real-time use in every room; an Editing Room that thinks like a professional editor and motion designer; his motion-designer title-card prompt as an Editing Room skill.
- Done: both documents read in full (Precision AI Operating System, 36 sections; YT Empire Builders Prompt Library, 60 pages / 44 prompts). The editing repositories were re-cloned at their pinned revisions and analysed in depth; results in `docs/research/editing-brain/` (4 reports, 160 skill drafts in our own words, FFmpeg recipes tested on 6.1.1). `docs/SKILLS-ENGINE-PLAN.md` holds the engine design and a coverage map from every document section and prompt to a skill ID.
- Not done: no Skills Engine or Editing Room code yet; no tests changed. The owner then moved the project to Claude Code; `docs/HANDOFF.md` and `CLAUDE.md` describe how to continue.

## Validation record

### Current release 0.14.1 - Hidden cuts in stock clips (from claude-video)

- Owner request (2026-10-06): deeply analyse bradautomates/claude-video and take its brain into the rooms without adding mess. Read in full at `03ceb42` (MIT); notes in `research/claude-video.md`. It is a video-perception tool (/watch), not an editor, so its brain is the evidence method.
- `render.js`: `sceneCuts` measures hard cuts in a video (scene score above 0.3; fast camera moves do not count). Readiness requires `select` and `showinfo`.
- Editing Room: every approved stock video clip is measured once (cache `media_analyses`, keyed by SHA-256). The brain's `cleanWindow` keeps each window inside one continuous shot and says why in the trim reason; the critic's `hidden-cut` finding offers the clean in-point as a one-click fix.
- Render QC: edit renders gain **unplanned cuts**, which measures the finished video and fails on any cut the edit did not plan.
- Skills: 5 draft skills (`skills/claude-video.json`); 349 builtin skills in total.
- Left out: video downloading and cookies (YouTube terms; other channels stay display-only), the Gemini engine, Whisper transcription, near-duplicate detection between different assets (needs calibration on real footage).
- Verification on the owner's PC: `npm run check` passed; full suite **183/183**. New: the hidden-cut room test (cut measured once, windows avoid it, forced window flagged, the render check fails on it and passes after the fix) and a pure `cleanWindow` test; the main edit render passes the new check. The detector found the cut at 2.50 s in a two-shot clip and none in a moving pan.
- Not verified: real stock footage from Pexels or Pixabay (only synthetic clips).

### Release 0.14.0 - Captions (P07) and the YouTube craft engine (S02)

- Owner request (2026-10-06): deeply analyse heygen-com/hyperframes and Jakeschincariol/youtube-agent-skill, build their most useful features into the program, and continue with what was not done yet. Research, pinned revisions and decisions: `research/hyperframes-and-youtube-agent-skill.md`, `REPOSITORIES.md`.
- Added `craft.js` (port of youtube-agent-skill, MIT; `hooks.json` vendored unchanged with its licence):
  - hook scorer (five properties, 0.6 x mean + 0.4 x weakest, 21 formulas) and title/thumbnail pairing linter, both returning the Python originals' numbers on the same inputs;
  - chapter drafts (pauses, vocabulary shift, scene starts and the script's paragraph breaks; 0:00, 3+, 10 s rules);
  - outlier multiples over the channel median (recent uploads only) with each title's formula;
  - a Shorts finder (20-55 s, a complete opening, a turn or a proof, ends on a line);
  - a retention-CSV reader (hook leak, cliffs with what the narration said, slide, one fix);
  - never-used words of the family writing voice.
- Families gain an optional **writing voice** (audience person, never-used words, own phrases, refused claims, format notes). Hermes receives it (script prompt version 3); never-used words block a candidate; the hook score is added to candidate quality as advice.
- Added `captions.js` (P07): words timed inside the measured sentence windows with clause pauses anchored at commas; phrases split into the fewest even captions, never ending on a weak word; long-form 2 lines x 42 characters, Shorts sized by speaking rate; scarce inline emphasis on figures and negations; the top ASS layer, bottom band on 16:9 and above the Shorts buttons on 9:16, clearing for full-screen graphics; SRT per revision; `set-captions` owner operation; caption checks in the critic.
- HyperFrames doctrine applied in code: smooth long-tail easing instead of overshoot in the canvas templates; graphics kept above the caption band (line chart and list build moved up; the Shorts scene label moved to the upper third).
- Skills: 31 new drafts (`skills/youtube-agent.json` 14, `skills/hyperframes.json` 17); 344 builtin skills in total.
- UI: a Craft check on every draft (hook bars with the weakest property and its fix, title check, thumbnail pairing); Writing voice in the family form; Captions, YouTube chapters, Shorts candidates and the retention reader in the Editing Room; × median and title formula columns in competitor scans; Room 06 marked active.
- Found while testing:
  - First captions grouping ended captions on weak words ("60% of the", "who did / not trust") and emphasised "Every"; it now splits phrases evenly with weak-word costs and lifts only figures and negations.
  - Chapter drafts clustered in the first 30 seconds (upstream scoring sees "new" vocabulary near the start); boundaries now skip the first and last three sentences and use paragraph breaks.
  - The Shorts finder opened a candidate on "Since then, …"; such openings now count as leaning on the sentence before.
  - On Shorts the hook's scene label hid the captions during the opening; the label moved up and no longer clears them.
  - **Headless Edge stopped starting** during the final suite: Edge relaunched itself, the launcher exited silently and 26 headless browsers from test runs were left running. The launcher now reads the DevTools port from the profile's `DevToolsActivePort` file and closes the browser itself with `Browser.close`; a regression check asserts the browser and its profile are gone after closing. Only those headless test processes were stopped.
- Verification on the owner's PC, Node 24.18.1, FFmpeg 8.1.2, Microsoft Edge 154: `npm run check` passed and the full suite passed **181/181** with zero failures, skips or cancellations, leaving no browser processes or profiles behind. New: `tests/craft.test.js` (9), `tests/captions.test.js` (7), plus caption, SRT, retention and craft assertions in the Editing Room render test and outlier assertions in the competitor scan test.
- Renders: long-form and Shorts edits rendered with real FFmpeg; frames checked by eye (bottom band on 16:9 with the figure in the accent colour; lower-middle rail on Shorts, clearing for the quote and title card).
- Browser (scratch database, desktop and 375 px): craft check and pairing on drafts; captions panel, switching captions off, the critic's one-click fix back on (r3), SRT download (200, attachment); chapters on the script's section breaks; five Shorts candidates; the retention reader naming a cliff at 1:52 with its narration; no horizontal overflow at 375 px.
- Not verified: a real ElevenLabs narration (word times inside phrases are estimated, not measured); live NexLev data in the new competitor columns; Google Chrome.

### Release 0.13.0 - Animated graphics (P06b)

- Added `motion-templates.js`: six canvas templates (bar chart, line chart, timeline, list build, comparison, process diagram) built from the `motion.*` research.
  - Eased builds, count-ups, arc-length line draws, proportional timelines, family palette and fonts.
  - A clean or a hand-drawn finish (seeded double strokes, handwriting font, paper grain).
  - Every frame is a pure function of time: no randomness, clocks or timers.
- Added `motion.js`: drives the locally installed Microsoft Edge or Google Chrome over the DevTools Protocol with Node's built-in WebSocket (no npm packages).
  - Headless, a throwaway profile, networking blocked, our own script injected into about:blank, pixels taken from the canvas.
  - A readiness probe checks that the browser is found, records its version and SHA-256, and confirms the same frame draws identically twice.
- Editing brain: proposes animated graphics only from the script's own data:
  - three or more same-unit numbers become a bar chart (labels from the words before each number), or a line chart when each number has a year;
  - three or more years become a timeline, which replaces that scene's date stamps;
  - "three reasons: …" or First/Second/Third become a list;
  - "X versus Y" becomes a comparison;
  - "A leads to B, which turns into C" becomes a process diagram.
- Repeated labels never become a chart. Every proposal tells the owner to check the data. The finish follows the style (sketch styles are hand-drawn).
- Data is kept as editable lines and validated (`canvasData`): one unit per chart, real years, exactly two comparison sides. New owner operation `add-graphic` adds any text or animated graphic, accepted at once and never overlapping another.
- Rendering: accepted animated graphics are drawn in the browser during the edit render, packed into lossless RGBA clips and overlaid at their start time under the text layer.
  - Their dark panel counts as planned in the black-frame QC.
  - The manifest records the browser and a hash of each graphic's frames.
  - Cancelling a render also stops the browser.
  - Readiness now requires the `overlay` filter and the `png` encoder.
- UI: friendly names, a data editor per template (title plus one entry per line with a format hint), **+ Add a graphic**, and an "animated graphics" chip on the readiness card.
- Found while testing:
  - A timeline's dark panel failed the black-frame QC; animated-graphic windows are now planned dark moments.
  - Bar labels crossed commas and year-number pairs became a junk timeline; labels now stop at punctuation, and a line chart wins over a timeline.
  - The readiness report named headless Edge as "Chrome"; it now names the browser from its path.
- Verification on the owner's PC, Node 24.18.1, FFmpeg 8.1.2 and Microsoft Edge 154: `npm run check` passed and the full suite passed **165/165** with zero failures, skips or cancellations. Three new tests:
  - data parsing, each detector, finish, add and edit validation, and the overlay plan;
  - the browser renderer drawing identical frames at the requested size;
  - a full room render with an animated timeline: QC passed, the panel verified on screen, byte-identical twice.
- Browser (scratch database): the readiness chip showed animated graphics passing. A bar chart added through the new dialog rendered with every QC check passing, and the frames showed bars growing while values counted up, then a hold and the fade-out.
- Not verified: maps and stick-figure animation (not built), fonts the styles name but that are not installed on this PC (a fallback font draws them), Google Chrome (only Edge was tested).

### Release 0.12.0 - Editing Room (P06)

- Owner mandate (2026-10-05): the Editing Room must think like a professional editor and motion designer, built from a deep analysis of the editing repositories. The analysis lives in `docs/research/editing-brain/` (OpenMontage's editor and reviewer brain, the palmier/capcut/lossless-cut timeline rules, flick and hand-drawn motion design, 160 skills). This release turns it into code.
- Added `editing-brain.js`, pure and deterministic:
  - measured sentence timing (FFmpeg `silencedetect` pauses);
  - sentence-snapped cuts;
  - breathing holds with hero weighting and the hook limit, no three equal holds;
  - long stills split into a wide hold and a detail punch-in;
  - eased camera moves chosen by role and never repeated on neighbours;
  - clip trims and safe slow-downs;
  - structural transitions within a budget;
  - a fade-out ending and retention markers;
  - proposed motion graphics (stat reveal, quote card, date stamp, plan text, and the owner's title card at turn scenes with one accent word).
- Every decision carries a reason and the skill ID it restates. The critic files critical, suggestion and polish findings with fixes (some one-click) and a six-dimension slideshow-risk score.
- Added `editing-room.js`:
  - immutable edit revisions (SQLite triggers) tied to the exact board, narration, script and style;
  - optimistic concurrency and full validation before anything is saved;
  - undo as a new revision and single-scene repair that keeps every other decision;
  - a cached pause analysis;
  - approved editing skills recorded with each edit in the Skills usage log;
  - a lesson candidate when the owner makes the same correction in two different edits of a family (a proposal only).
- Rendering: `render.planTimeline` renders an edit revision.
  - One segment per clip, lossless joins for runs of hard cuts, `xfade` for soft transitions, one ASS graphics layer through libass (eased entrances, accent colour) and the fade-out.
  - Title cards and the fade-out count as planned dark moments in QC. The manifest records the edit revision and the graphics SHA-256. The verdict asks the owner to accept any remaining critical findings.
  - `REQUIRED_FILTERS` now include `settb`, `setparams`, `fade`, `ass` and `silencedetect`, so run the readiness check again.
- Fixed while browser-testing: every render segment is now converted to one colour profile (BT.709, TV range, explicit tags).
  - Mixed full-range JPEG stills and TV-range clips changed format mid-stream; FFmpeg rebuilt the filter graph and a crossfade dropped a 16.8 s chunk. A 40 s edit rendered as 23.9 s, and the duration QC caught it.
  - A regression test fails without the fix and passes with it.
  - The plain assembly proxy benefits too: stills and clips no longer carry different brightness ranges.
- Fixed in the page: the clip dialog showed holds rounded to 0.1 s and submitted them as changes. Only fields the owner actually changes become operations now.
- UI: Room 05 shows an **Edit decisions** card:
  - an SVG timeline strip (stills, clips, heroes, soft transitions, graphics, markers; click to change);
  - facts, the critique with one-click fixes, and motion graphics to accept, reject or edit;
  - every cut and its reason, plus per-scene **Redo** buttons;
  - undo, history, **Render this edit** and **Draft a fresh edit**.
  - The plain assembly render remains available.
- Verification on the owner's PC, Node 24.18.1 and FFmpeg 8.1.2: `npm run check` passed and the full suite passed **162/162** with zero failures, skips or cancellations. That includes 8 new editing tests:
  - pause alignment;
  - a frame-exact, deterministic auto edit;
  - the critic;
  - owner operations and scene repair;
  - the ASS layer and render plan;
  - the full room with a real FFmpeg render (pause-aligned, graphics, byte-identical re-render, verdict with accepted criticals, out-of-date handling);
  - the override lesson;
  - HTTP routes.
- Browser (scratch database, real FFmpeg): Room 05 at 1440 px and at an exact 390 x 844 showed no page overflow. Only the existing room rail and the decisions table scroll inside themselves.
- Clicked through in the in-app browser:
  - Apply this fix (r2);
  - accept a graphic (r3);
  - the clip dialog (r4, one change);
  - undo (r5);
  - a graphic saved unchanged ("Nothing changed");
  - Render this edit: 40.00 s for 40.00 s of narration, every QC check passed, the title card was recognised as planned.
- Not verified: no real stock or AI media, no human narration (test tones with pauses), no Hermes call (the brain does not use one). Canvas motion templates (charts, maps, hand-drawn, stick figure) are P06b. Music, SFX and ducking are P08, captions P07. Fonts not installed on the PC fall back to a system font.

### Release 0.11.1 - CB YT AI Mastery bundle and pin-only skills

- Read the owner's CB YT AI Mastery Prompts Bundle in full (475 pages, private, outside the repository) and restated it as `skills/mastery-bundle.json`: 64 skills in our own words covering exact-length outlining and section-by-section expansion, contrast framing, invisible hooks, owner-angle questions, audience reports, niche signals and niche blending, competitor growth forensics and editing-pattern decoding, image and keyword craft, screenplay breakdowns, the zero-decision assembly package, format rotation, an authenticity guardrail, stall response, metadata, music briefs and 16 niche profiles. Notes, coverage changes and every excluded tactic are in `docs/research/mastery-bundle-analysis.md`.
- Excluded on purpose: invented authority, ethnicity- or immigration-based title formulas, religion outrage titles, AI video of real people, realistic fake CCTV, film clips and downloads as visuals, franchise retellings, delete-and-re-upload, and device/IP/account/AdSense-identity tactics for getting around YouTube enforcement. Where a prompt depended on one of these, the skill keeps the technique and states the replacement.
- Added `pinOnly` skills: a pin-only skill is never selected by default even when approved, and reaches a brief only where the owner pins it. All niche profiles and format-specific templates (30 of the 64) are pin-only, so one family's niche rules cannot leak into another's prompts. The flag is optional and absent on older payloads, so existing revision hashes are unchanged. The Skills page shows "pin to a family" on such cards and the owner form has the checkbox, so proposing a change keeps the flag.
- Added five deterministic rules: `wordsForMinutes`, `wordAllocationIssues` (sections to chapter to target, exactly), `paragraphImageCount` (per-style tier tables), `imageIntervalSeconds` and `titleVariationIssues`. They are tested and ready for the outline step and the Editing Room; no room calls them yet.
- The owner's title-card prompt is kept verbatim in the private handoff folder (`source-documents/title-card-prompt.original.txt`); its rules are the existing `motion.title-cards-canvas` skill.
- Fixed a 0.11.0 layout defect found in this check: below 740 px the stacked Skills filters each took 170 px of height because their flex-basis became a height. Copy on the Skills page now names the three source documents.
- Verification on the owner's PC, Node 24.18.1: `npm run check` passed and the full suite passed **154/154** with zero failures, skips or cancellations (16 Skills tests, one new: pin-only isolation across two families; rule tests extended). Headless Edge over the DevTools Protocol at exact 360 x 780, 390 x 844 and 1440 x 1400 on a scratch database: 313 cards, no page overflow, no element past the viewport, filters 59-61 px tall; the pin-only label, the "only where pinned" note and the form checkbox render.
- Not verified: no Hermes or provider call. The real `data/control-room.sqlite` receives the 64 new drafts the next time the program starts (seeding is additive and skips existing IDs).

### Release 0.11.0 - Skills Engine

- Added `skills.js`: a reviewed, revisioned skill library with its own tables, SQLite immutability triggers for revisions, named three-point approval, retirement, owner skills, JSON import/export, per-family pins and blocks, a usage log, a lessons queue and per-family project state.
- Seeded 249 builtin skills as **drafts**: 38 from the Precision AI Operating System (36 sections plus the pipeline and setup notes), 51 from the YT Empire Builders Prompt Library (library rules plus all 44 prompts) and the 160 editing-brain research drafts. Every skill is written in our own words and carries the section it restates. The owner's two source documents stay outside the repository. A coverage test asserts that every skill ID mapped in SKILLS-ENGINE-PLAN section 8 exists, so nothing from the documents was dropped. Seeding is idempotent and never replaces an existing skill.
- Nothing is injected until a human approves that exact revision. Approving a newer revision supersedes the older one, and exactly one revision of a skill serves runtime at a time. A draft revision never changes what the rooms are already using.
- Runtime: selection honours pins, blocks and the owner > learned > builtin order; the compiled brief carries only `when`, `do`, `avoid`, `numbers` and `checks` plus the source-of-truth order and the family's open project state; it is capped at 1800 bytes of the family job token limit and drops whole skills rather than trimming a rule in half. Over-budget jobs are refused with a message naming the cause instead of overspending.
- Wired into the Hermes script-candidate and daily-research prompts, including both deliberate-retry paths. The approved skill set is part of the job deduplication key, so a changed library produces a new job rather than reusing an old result. Every use records the exact revision IDs injected, the byte size and the number dropped.
- Added deterministic rule helpers applied in code rather than by a model: image count per word count, beat math, on-screen text dwell, caption limits, title length, banned phrases, raw-placeholder detection, 25-word sentence cap and loudness targets. Each is unit tested on both the passing and the failing side.
- Added the learning loop. The script quality gate, scene-plan rejections and style-proof "needs changes" verdicts raise lesson candidates from the program's own reviews. A lesson is a proposal: approving one writes a new **draft** revision that still needs its own approval, and rejecting one records the finding under the family's REJECTED project state so it is not proposed again. Duplicate captures for the same source reference are ignored, and a capture failure can never roll back the review that produced it.
- Added the Skills page: library with search and six filters, full skill detail with revisions, the lessons queue, the usage log, per-family project state, the built-in numbers, owner skill form, import and export. One dialog serves every form, and no inline style attribute is used.
- Fixed a pre-existing Windows defect in four HTTP tests that predated this milestone: the temporary directory was removed before the server closed, so `rmSync` failed with EPERM and the later close hook never ran, leaving a listening socket that stopped `node --test` from ever exiting. `npm test` could not complete on the owner's PC. Removal now happens inside the server-close callback, as `control-room.test.js` already did.
- Verification on the owner's PC, Node 24.18.1 and FFmpeg 8.1.2: `npm run check` passed, `npm run tracker` reported 16/34, and the full suite passed **153/153 with zero failures, skips or cancellations** in 33 seconds (138 pre-existing plus 15 new Skills tests). The Windows DPAPI tests ran and passed under the owner's normal account rather than being skipped.
- Browser verification drove headless Edge over the DevTools Protocol at an exact 390 x 844 and at 1440 x 1400. The Skills page and all five of its tabs showed no horizontal page overflow, no element past the viewport, no internal scroller and no vertical clipping; the Production, Content studio, Channel families and Research pages were rechecked at 390 x 844 for regressions and were unchanged. Two layout defects found during that check were fixed: `.row-end` would not shrink, which pushed the page wider than a phone screen, and a card header overflowed its column on desktop.
- Not verified: no live Hermes, provider or paid call was made for this milestone. The injection path is verified against the assembled prompt and the recorded usage rows, not against a paid response. Only `script.candidate` and `research.brief` are injected so far; the other 23 task keys are selectable and tested but are wired as their rooms are built. The "convert a pasted prompt into a skill" helper is not built.

### Current release 0.5.0 - quality gate and daily evidence briefs

- Added explicit family monthly, script-job and research-job token ceilings. Admission reserves a job ceiling inside the same SQLite transaction that claims work, so concurrent claims cannot oversubscribe the family-local month. Budget rejection makes zero completion calls.
- Added separate script usage rows with reserved, settled, released, unknown and budget-violation states. Valid provider totals settle exactly; missing, inconsistent or over-limit usage blocks the result. Provider dollar cost was not reported, so no estimate was fabricated.
- Added deterministic format gates. Long-form requires 600-1,200 words, targets 800-1,000, requires four paragraphs, the exact returned hook in the opening and a complete payoff. Shorts requires 80-180 words and at least two paragraphs. The earlier 267-word live candidate now renders as quality-blocked and cannot be used.
- A fresh live script job `beb226dd-a8be-4bb3-9b0b-3774f673030d` completed on attempt 1. Immutable candidate `c8e4869c-9e5f-4525-bf39-b8bc99616094` passed at 888 words with 1,383 prompt, 1,472 completion and 2,855 total tokens. The saved draft remained unchanged.
- Added family-scoped, revisioned research evidence with title, HTTPS URL, publisher, publication/access/expiry dates, permission, analysis mode, factual notes, rights notes and archive/restore history.
- Added separate date-scoped research jobs and immutable topic briefs. Only same-family, current, unarchived, unexpired, human-permitted evidence marked for brief synthesis reaches Hermes. Duplicate submissions reuse the same evidence-hash job; exact/near-duplicate topics are retained as quality failures.
- Research output is exact, bounded JSON: an honest no-topic decision or up to three source-linked topics with audience need, why-now evidence, original angle, three hooks, outline, claims, confidence, missing evidence, uncertainties and expiry. High confidence requires two distinct selected sources.
- Live research first failed closed on an invalid empty `missingEvidence` item; no brief or content was attached and the unknown 4,000-token reservation was retained. The prompt was tightened and deliberate retry job `7a97055d-43d5-4630-bc60-8f40b9390c7a` completed on attempt 2 with 2,055 tokens. Brief `b6c06956-0b5f-4525-bf39-b8bc99616094` retained complete S1 provenance and did not create or edit content.
- The live 0.5 health endpoint returned `local-planning-research-and-reasoning`. Desktop and exact 390 x 844 CDP screenshots showed a readable evidence selector, token summary, job history and source-linked review-only brief with no draft, approval or publishing action.
- The original v0.5 release gate passed `npm run tracker`, `npm run check`, the complete 85/85 automated suite and `git diff --check`. A clean independent fail-closed review reproduced the cached-browser connector retest, stale locale/format jobs, queue and worker boundaries, cost wording, and locale-aware planning with no release blockers. The reviewer used isolated memory/temporary state and did not access live credentials or the production database.

### 2026-09-19 - Production Panel and style architecture

- Expanded production into one umbrella panel with ten rooms: Script & Brief, Voice, Style Library & Assignment, Scene & Visual, Editing, Captions & Localization, Audio, Review & QC, Packaging, and Render & Recovery. Only the Script & Brief foundation is live; Voice is next and all production-media powers remain off.
- Added five planned, versioned editing profiles: Stickman Sketch Explainer, Hand-drawn Canvas, Motion Graphics, Documentary Montage and Cinematic Hybrid. The default assignment belongs to a channel family and is inherited by locale editions; override or fallback requires a separate explicit decision.
- Statically reviewed and pinned Creatorberry/flick `4442fe355644317aafbe15c55ea3fbcd0217cd8d`, calesthio/OpenMontage `08e2151fa02de28a5d6a312b3d575692bf147ad7`, and alesha-pro/tools hand-drawn Canvas `2083cb61310da66abb891bc495ee14018dd25106`. No upstream package, runtime or generated code was installed or enabled.
- Desktop at 1440 x 1400 and exact mobile CDP at 390 x 844 rendered `#production` successfully. The page heading, architecture link, truthful statuses, ten room cards and five style cards were readable. Document width equaled viewport width at 390 pixels; only the intended horizontal navigation strip scrolls.
- Verification passed: `npm run tracker` reported 8/30, `npm run check` passed, the complete 86/86 automated suite passed, and `git diff --check` passed. The first independent review found broad provider-spending wording, a stale ledger/order and one Flick capability overstatement; all were corrected before release.

### 2026-09-20 - OpenHiggsfield static review

- Statically reviewed and pinned `wide-trace/open-higgsfield` at `b16a0efe4d7e2707b56f8ccb02387fd2a9d2eddf`. No package was installed, no upstream app was run, no credential was entered and no model or upload request was sent.
- Mapped its 38-entry image/video catalog, declarative settings, media-role caps, native/fanned-out batches, asynchronous task lifecycle and gallery reuse flow into future Scene & Visual Room requirements.
- Did not copy or activate the project. No license file exists, GitHub reports no detected license, and no automated test/spec files were present at the reviewed revision.
- Rejected its browser-cookie credential, request/response logging, unauthenticated upload-token and public-blob assumptions. Any future adapter must use encrypted server-side connectors, fixed origins, rights and cost admission, private immutable inputs, bounded polling/reconciliation and checksummed/probed result artifacts.

### 2026-09-20 - Voice Room v0.6 release gate

- Completed the bounded Voice Room: immutable profile and lexicon revisions, approved-script admission, rights and consent records, tested connector provenance, local budget reservation/settlement, explicit unknown-outcome retry confirmation, fixed OpenAI/ElevenLabs speech adapters, canonical WAV artifacts and FFmpeg/ffprobe QC.
- Added human audition comparison, intelligibility approval, revocation and downstream invalidation. Approval, playback and handoff recheck path containment, exact size and SHA-256 so a replaced or missing file cannot remain trusted.
- The independent read-only review reported eight blockers covering multi-chunk assembly, paid-attempt admission, request-start accounting, artifact integrity, FFmpeg preflight, corrupt decode handling, provider-specific preflight and playback-safe polling. All eight were fixed with regressions. A final clean rereview was attempted but the external Codex account hit its usage limit; no clean rereview result is claimed.
- Release verification passed `npm run tracker`, `npm run check`, the complete 100/100 automated suite and `git diff --check`. Desktop `1440 x 1400` and exact mobile `390 x 844` visual reviews had no release-blocking overflow or clipping. No live narration provider request was sent.

### Current release 0.4.0 - Hermes reasoning boundary

- Added a dedicated Hermes connector using only the fixed local API at `127.0.0.1:8642`. Its bearer key uses the existing Windows-DPAPI connector storage and is never returned to the browser.
- Added one bounded, stateless primary-locale script-candidate call through Hermes Chat Completions. Saved family/content/source data is treated as untrusted prompt data. Factual jobs require permitted evidence notes.
- Added exact candidate validation for title, angle, hook, script, source-linked claims and uncertainties. Factual candidates require at least one claim and every claim must cite a supplied source ID; claims and IDs appear in review. Unknown source IDs, malformed shapes, prose wrappers and oversized responses fail closed while streaming.
- Added durable, revision-scoped Hermes jobs and immutable `script_candidates`. Duplicate queue requests reuse one job. Generation never overwrites or approves the saved draft.
- Added the Content Studio actions **Ask Hermes** and **Use candidate**. Using a candidate opens the normal editor; the operator must review and save it through the existing revision/approval rules.
- Running requests are not silently replayed after restart. Failed, stale and cancelled jobs can be deliberately retried up to three total attempts; interrupted/unknown requests require a distinct confirmation. Before claim and completion, jobs recheck connector existence, Hermes provider, protected key, exact revision and latest passed test status.
- Connector testing now authenticates to both `/v1/capabilities` and `/v1/toolsets`, uses bounded streaming JSON parsing, and refuses any enabled toolset with concrete tools. The first script milestone is reasoning-only.
- Added `docs/HERMES-SETUP.md`. On 2026-09-10, created the separate `youtube-control-room` profile with no bundled skills, no MCP servers and every API-server toolset disabled. The authenticated live capability/toolset checks passed.
- Generated one live factual candidate from the official YouTube Help recommendation-system page. The job completed on its first attempt with 1,331 prompt tokens, 643 completion tokens and 1,974 total tokens. It returned four S1-linked claims and three uncertainties; the original saved draft remained unchanged.
- The live candidate was 267 words. Its structure, evidence discipline and uncertainty handling passed manual review, but its length is insufficient for the selected long-form format. The provider response exposed token usage but no dollar cost. P01 stays in testing until explicit token-budget and long-form quality gates are enforced.
- The actual Content Studio UI was read through the Hermes desktop preview: the completed job, candidate, claims, official source links, uncertainties and **Use candidate** action rendered correctly. The separate Browser Use driver timed out before opening localhost; the preview and API checks completed instead.
- `npm run check` passed. `npm test`: 46 passed with no failures, skips or cancellations under the normal Windows account before the live call; fixture tests themselves make no paid generation calls.

### Current release 0.3.0 - connector slots

- Completed the requested connector-management substep: add, edit, test and delete named slots; separate encrypted keys; duplicate-name and revision checks; key retention/removal; edit-triggered test invalidation; per-slot in-flight locks.
- YouTube, OpenAI and ElevenLabs tests call fixed read-only metadata endpoints. They do not generate content or authorize channel ownership. MCP/Reddit slots accept setup notes and report adapter not implemented; they reject keys until their adapters exist.
- Added a connectors table without changing family/content records. Existing v0.2 key storage and access are preserved. Named-slot ciphertext is kept in a BLOB column; state responses never return it or decrypted keys.
- `npm run check` passed. `npm test`: 37 passed, no failures or skips under the normal Windows account, using synthetic credentials and responses. Real DPAPI encryption/decryption was verified. No real provider keys or live provider calls were used.
- Desktop browser fixture verified slot creation, test result, edit dialog, blank password field on reopen, renamed slot with retained key and cleared test status. Store and HTTP tests verified deletion and other-slot preservation. Mobile connector-specific workflow has not yet been separately checked; the earlier foundation mobile checks remain valid for the tested draft flow.
- Phase 01 remains complete. R01/R02 remain in progress because per-channel OAuth and live provider verification are still pending. Read CONNECTORS.md for the exact boundary.
- GitHub is the delivery location. Local files are a working copy for testing only; completed changes must be pushed and linked by GitHub commit. Do not present a local edit link as evidence of a completed push.

### Attribution and runtime decision

GitHub's contributor endpoint was checked: only hamzaofficial1478-lang was listed, with the three existing commits. darkzOGx is credited in retained upstream references/license notices, not added as a project contributor or collaborator. The app uses Node.js for UI/API coordination; Python tools and FFmpeg workers remain suitable for specialized processing. Heavy rendering should run outside the request-handling process. No whole-program rewrite is planned just to change language.

### Current release 0.2.0 - 2026-09-08

- `npm run check`: passed. `npm test`: 29 passed, zero failures or skips under the normal Windows account. Restricted sandbox run passed 28 but could not access Windows DPAPI; the complete real-encryption test passed outside that sandbox with synthetic keys. No real provider credentials or Google calls were used.
- Added checks for channel-link validation, fixed Google origin, header-only credential transmission, no secret in status/results, missing/hidden metrics, large counts, provider denial, network failure, response-size limits, wrong channel identity, concurrent operations, replacement/forget, ciphertext at rest and corruption handling.
- Phone viewport 390 x 844: edited and saved the existing isolated QA draft; confirmed revision increment and removal of its previous approval/storyboard. New research fixture UI passed key save, successful lookup, literal HTML-like result title, unavailable subscribers, provider-denial recovery and forget/disable flow. Desktop layout was also inspected; no browser warning/error logs were recorded.
- Windows launchers passed start -> stop -> start -> stop under one Windows account. Fixed the vague null-reference error when Windows cannot expose process details; this now fails with an actionable message without stopping an unverifiable process.
- Initial new HTTP test cleanup ran before the server closed; corrected cleanup order and reran successfully. Initial helper execution was blocked by default PowerShell script policy; added the same process-scoped invocation option used by the existing launcher. No global policy was changed.
- Live Google key validity, project restrictions/quota and actual public data remain unverified. OAuth, per-channel bindings, private analytics and publishing are not implemented. R01/R02 are deliberately not marked done.

### Earlier foundation checks

- `npm run check`: passed on Node 24.18.1, 2026-09-08.
- `npm test`: 20 passed, zero failed, skipped or cancelled. Covers validation, three-language families, exact budgets, archive/restore, optimistic conflicts, review gates, approval invalidation, job deduplication/cancellation/recovery, export, SQLite persistence and HTTP request protection. Tests use isolated databases.
- Desktop browser: created a disposable family, saved an original fictional draft with a reviewed source, submitted and approved it, queued a storyboard, and inspected six completed scenes and truthful language states. Verified HTML-like family text renders literally. Browser test records were isolated from the real workspace.
- Windows launcher: startup and health check passed during foundation work; an initial runtime-version quoting issue was corrected. The later stop command correctly reported an already-stopped instance. Stopping a running launcher-managed instance and a full start/stop/restart cycle remain to be verified.
- Mobile editing flow remains unverified. Foundation F05/F06 remain in testing; passing automated checks is not a claim of complete browser or production validation.

The mobile and launcher gaps in this earlier record were resolved by the 0.2.0 checks above.

### 2026-09-08 - protected research setup

- Completed the foundation's remaining targeted checks; started R01/R02 with the smallest usable public-research slice.
- Added `youtube.js`, a fixed Windows DPAPI helper and Connections forms. Saving a key performs no external call. The key stays outside SQLite and is not returned to the browser. Encrypted replacement is atomic, and forget clears the local copy.
- Added a bounded, manual `channels.list` adapter for public IDs/handles. Only one request runs at a time; key replacement/removal is blocked while that request is active. Failures do not trigger automatic retries or reveal raw upstream messages.
- Kept large totals exact and missing values unavailable. Show source identity/time without claiming owner authorization or inferred ranking/tier/retention metrics. Results are not persisted.
- Added repeatable synthetic browser fixtures isolated from normal startup and real data. Preserved all three upstream revision/license records; no additional upstream module was imported.
- Updated README, setup guide, structured checklist and GitHub continuation instructions. No paid services were called. Next required input is a YouTube Data API key entered only into the actual application's Connections page.

### 2026-09-08 - GitHub handover

- User requested all existing and future project code be maintained in `hamzaofficial1478-lang/youtube` rather than additional PC folders.
- Prepared the application at repository root, alongside tests, launchers, the process ledger, all selected upstream source/license files and the PDF with its source script.
- Preserved the repository's initial commit history. Local database files, QA records, logs, credentials and upstream inspection downloads are excluded from the handover.
- Future work must fetch the current repository, complete the remaining foundation checks, and commit/push tested changes. Actual automation milestones remain planned as listed above.

## Known limitations and unresolved work

- This is a single-user local app. There is no public hosting, multi-user authentication, multi-machine worker coordination or tested unattended Windows service setup.
- Node 24 is required. Node SQLite availability was checked on the actual local runtime; deployment to other runtimes needs verification.
- A restricted local Hermes reasoning provider is connected for manually authorized text candidates and briefs. Speech, translation and video providers remain unconnected. No content is uploaded to YouTube.
- Draft and research evidence URLs remain manually entered and are not fetched by Hermes. Optional public channel lookup contacts only the fixed Google API endpoint. Permission, accuracy and rights status remain explicit creator attestations.
- The storyboard is a rough six-part scaffold, not finished direction. It may split a sentence and cannot guarantee timing. It must be refined before TTS or rendering.
- Localized scripts, voices, thumbnails and subtitles are not produced yet. User-selected language slots and pending states are real records, not translations.
- Media rendering is not implemented. FFmpeg detection must not be mistaken for a rendering test.
- The database is durable on a local disk, but this milestone has no automated backup/restore facility. Stop the app and preserve the whole data directory before moving machines. Keep it off synchronized/network folders while running.
- No dependency or runtime audit of the full upstream app was performed; only copied modules and their active callers are in the release test scope.
- API quotas, platform permission, channel authorization and source rights must be validated before the corresponding live connector is enabled.

## Decisions still needed for future stages

The exact market profiles, first niche/format, realistic operating budget, additional editing repositories, intended always-on host, Google project/channel access, permitted data sources, each family’s primary and optional additional locales, voice preferences and clone consent if relevant. The local family form captures the decisions that can be made now.

## Change discipline

For each future stage record: requirement, files changed, source modules adopted, test command, result, live services involved, cost (if any), known limitation and next action. Mark tasks done only after the relevant evidence is recorded. Tests use isolated temporary databases and must never delete real user content. A checklist count is not an estimate of engineering work completed.

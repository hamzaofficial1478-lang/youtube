# Competitor Intelligence (R05)

Version 0.8 adds the **Competitors** page. It studies each channel family's 3-10 competitor channels so the family can learn techniques (script structure, pacing, voice-over direction, editing style, visuals and packaging) while staying original: at most **30% reference patterns** and at least **70% original contribution**. Nothing it produces changes a channel until you approve it.

## The four steps

1. **Your competitors.** The list comes from the family form (Channel families → Edit). Fewer than 3 shows a warning. For each competitor you can save **observations** in your own words: editing style, voice-over, visuals, thumbnails and titles, script and structure, strengths, weaknesses. Every save is a new revision. No API watches the videos for you, so these notes are the strongest evidence about editing, voice and visual style.
2. **Collect data (scan).** A scan runs only when you start it, with the connectors you choose:
   - **NexLev research API**: channel profile, recent videos (10-50, default 30), outlier videos (optional) and up to 5 transcripts per channel (default 2). Planned use is at most `channels × (1 + outliers + transcripts)` requests.
   - **YouTube public data** (optional): channel title and statistics plus recent uploads. About 3 units per channel.
   Planned units are **reserved against your caps before anything is sent**, then settled with the real count. There are no automatic retries; a failed or interrupted scan can be retried deliberately (3 attempts at most). An interrupted attempt asks you to confirm because the provider may already have charged it.
3. **Hermes blueprint.** Hermes (tool-free profile) reads the latest scan and your observations and returns a structured blueprint: summary, positioning per competitor, script hooks/structure/pacing/call to action, voice tone/emotion/pace/energy, editing observations plus a recommended launch style and proposed setting adjustments, visual sources, packaging, opportunities, things to avoid, confidence and uncertainties. Each reference pattern must cite evidence (`C#` channel, `V#` video, `T#` transcript, `N#` your notes).
4. **Your review.** Approve or reject with your name. Approval requires three confirmations: techniques only (no wording, footage, thumbnails or channel identity copied), the 30/70 balance is acceptable, and every recommendation and its evidence was reviewed. Approving a new blueprint supersedes the previous approval; you can revoke an approval with a reason.

## Blend picks: what to keep from each channel (0.9)

Under every competitor link on the Competitors page you can tick what you like about that channel: **Voice-over**, **Narration**, **Editing**, **Thumbnails** and **Visuals** (0.65 adds nine finer subjects; see "Read in one go" below). Tick several on one link, and pick the same area on several links if you want to blend them (for example editing from A and C, voice-over and narration from B). **Save blend** stores the picks as a new revision with your name.

| Pick | Blueprint area | Where the result goes |
|---|---|---|
| Voice-over | voice | Voice Room narrator draft |
| Narration | script | Hermes script guidance |
| Editing | editing | New style draft in the Style Library |
| Thumbnails | packaging | Packaging brief (kept for the Packaging Room) |
| Visuals | visuals | Scene planner guidance (Room 04) |

The **blend recipe** under the list shows, for each area, which channels it learns from, or "100% your own" when nothing is picked. When picks exist, Hermes receives them and the program enforces them:

- an adopted pattern may only use an area that has picked channels, and every piece of evidence it cites must come from a channel picked for that area;
- areas without picks get original contributions only;
- **each area** keeps at most 30% reference (one adopted pattern needs at least three original contributions in the same area), in addition to the overall 30/70 rule.

With no picks at all, the analysis learns from every channel, as before. Saving new picks makes an approved blueprint **outdated** (guidance stops) until you analyze and approve again.

## Read in one go and finer subjects (0.65)

Owner request 2026-10-28: "analyzing and reading the competitors as the links are added, then for each competitor the
desired subject is chosen - what the user liked from each - and the program reads that competitor and adopts the
style."

- **Finer subjects.** Each channel now offers 14 things to keep: Voice-over, Narration, Hooks and openings, Story
  structure, Editing, Pacing and cuts, Transitions and effects, Captions and on-screen words, Music and sound, Visuals,
  Colours and look, Characters and animation, Thumbnails, Titles. Each still feeds one of the five blueprint areas
  (several subjects of one area name the channel once for it), and Claude receives the exact subjects as
  `ownerWantsToLearn`, so the blueprint learns what was liked and nothing else.
- **Read in one go.** "Read competitors" (Competitors page, and on the channel page as soon as links are saved) is the
  scan with an optional Claude connection: when the scan finishes, Claude's blueprint is queued by itself inside its
  own token reservation (the owner's click asked for both; nothing is retried by itself). If the analysis cannot start
  (a connection changed, the token limit), the scan says so and "Ask Claude" starts it.
- **Adopting the style.** An approved blueprint already reaches the script writer, the narrator draft, a style draft,
  the packaging brief and the scene planner. Since 0.64, a channel whose style lets the AI design each video also
  weighs the approved editing and visual techniques (pace, transitions, captions, colours) when it designs a video.
- **Honest limit.** The program never downloads or watches videos from links (YouTube's terms and the owner's rule).
  It reads the channels through NexLev and YouTube data, transcripts and the owner's notes; to learn a competitor's
  look from its frames, point a **style study** at a video file or screenshots on this PC.

## Adding and removing links on the page (0.69)

Owner review 2026-10-29: links are added in Step 1 itself ("Add a competitor channel": one or several @handle,
/channel/ or /user/ links; video links are refused with the reason) and every channel has a Delete button with a
one-line confirmation (`store.updateCompetitors`, revision-checked, `POST /api/families/:id/competitors` with `add` or
`remove`). Picks of a removed channel are dropped. The four steps at the top jump to their cards. The channel page's
competitor step opens this page ("Add competitors and choose what you like"), not the scan window.

## Checks before you can review

A blueprint is blocked (status **Blocked by checks**) when:

- it is not valid JSON in the exact expected shape, or it cites evidence that was not supplied;
- **30/70 rule:** reference patterns are more than 30% of all patterns (`adopt × 7 > original × 3`);
- **copy guard:** any 8 consecutive words of the blueprint repeat a competitor title, transcript excerpt or your notes;
- the recommended style or an adjustment setting is not one the program knows.

Token use is reserved from the family's monthly token limit before the call (analysis limit 8,000-120,000, default 40,000). If the snapshot is too large, the program shortens descriptions, transcript excerpts and video lists step by step and refuses to send if it still does not fit. Usage that Hermes does not report, or that exceeds the limit, is recorded and blocks the result.

## What an approved blueprint changes

| Output | Effect | Your remaining control |
|---|---|---|
| Hermes script guidance | New Hermes script candidates for this family receive the approved hook patterns, structure, pacing and avoid list as technique guidance, with the instruction to keep at least 70% original and never reuse competitor wording. | Revoke the approval to stop it. It turns off automatically (shown as **Outdated**) when the family's competitor list changes. |
| Narrator direction | "Use voice direction" opens the Voice Room narrator form prefilled with emotion, pace (slow 0.9, measured 1.0, brisk 1.08, fast 1.15), energy and delivery instructions. | Nothing is saved until you review the rights fields and save a new narrator profile revision. |
| Editing style | "Create style draft" copies the recommended style's latest approved revision, applies the proposed adjustments that pass the Style Library validation (invalid ones are skipped and listed) and saves a **new draft**. Its reference share is capped at 30%. | You still review, approve and assign it in Production panel → Style Library. |
| Music and sound | The music supervisor in Room 07 receives the blueprint's music and sound lessons (audio settings, observations, adopted and own patterns, avoid list) when it scores a video (0.71). | Revoke the approval; an outdated blueprint is not sent. |


**Seeing a competitor's look without downloading (0.71).** Claude reads NexLev data (titles, views, outliers, hook
transcripts, words per minute), your notes per competitor, and style studies of video files or screenshots already on
this PC (frames, cuts and colours measured by FFmpeg, contact sheets Claude sees). Videos are never downloaded from
links: yt-dlp and transcript scraping conflict with YouTube's terms and the publishing audit. The compliant way for an
AI to watch a public video is Gemini's YouTube URL input; you declined it on 2026-10-30 (it would cost extra), so
it is not built. Details in research/claude-youtube.md. Approved skills bound to `competitors.blueprint` now reach the
analysis too.

## YouTube data policy

YouTube API data about other people's channels is **display-only** by default: it is shown in the scan detail but is not scored, used for statistics or sent to Hermes. It is deleted automatically **30 days** after retrieval. If YouTube approves your API project for derived metrics, you can record that approval (date, reference, your name) in Scan settings; only then is YouTube data used for statistics and analysis. Statistics such as median length, uploads per week, Shorts share, words per minute and top outlier come from NexLev data.

## Data caps

**Edit caps** sets the NexLev monthly request cap (default 150, counted per UTC month) and the YouTube daily unit cap (default 2,000, counted per Pacific-time day). Keep the NexLev cap at or below your NexLev plan's allowance. Caps are shared by Competitor Intelligence and the Niche Factory.

## Style studies: the program learns a look (0.30)

Owner review 2026-10-15: "the program should learn by itself ... analyze and adopt the competitors' style on every niche". On the Competitors page, **Style studies** → **Study a reference** lets the program study the look and editing of any video you like (a competitor's, or one you found):

1. **Your reference.** Paste a path on this PC: a video file, one screenshot or a folder of up to 12 screenshots (in File Explorer: Shift + right-click → Copy as path). Add a title, and optionally the channel, the link (kept for your record; nothing is downloaded from it) and what you like about it.
2. **Measured on this PC (free).** The pinned FFmpeg samples 18 frames into two contact sheets and, for a video, measures every cut (median shot length and the middle half) and the main colours.
3. **Claude studies it (one answer, ~8-16k tokens reserved from the family's monthly limit; never retried by itself).** It maps the look onto our engines and looks (stickman classic/whiteboard/storybook/doodle, hand-drawn, motion, atelier, montage) and returns the palette, shot lengths, transitions, people, places, words, camera, the techniques to learn, our own contributions, what never to copy, and a planning brief in our own words.
4. **Checks.** Only our vocabulary; colours as hex; the 30/70 rule (`learn x 7 <= ours x 3`); a copy guard (no six words in a row from the title or your notes, never the channel's name); the measured rhythm replaces Claude's guess. A failed check keeps the study as **Blocked by checks** with its reasons.
5. **Your review.** Approve by name with three confirmations (techniques only, the 30/70 balance, the whole study read), or reject with a reason.
6. **Style draft.** **Create style draft** starts from the launch style the study maps onto and applies its palette, shot lengths, transitions, look and planning brief (a change that fails the Style Library checks is skipped and listed). The brief reaches Claude's planner, continuity review and story director as "LEARNED LOOK". You still approve and assign the draft in the Style Library.

Live check (2026-10-15, our own 0.29 preview as the reference): 37 s, 7,757 tokens; Claude named the drawing hand, the storybook street, the doodle gag and the illustrated price tags, mapped it to Stickman · Whiteboard, and proposed 5 techniques, 12 of our own and 6 things never to copy.

## Not included yet

- No video downloading or audio analysis. Frames are studied only from files you point to (style studies); scans still take editing and voice evidence from your observations and transcripts.
- NexLev MCP (OAuth) is not used; the REST API with a key in a Windows-protected connector slot is.
- Live verification against the real NexLev, YouTube and Hermes services still needs your keys. All automated and browser checks used fake providers.

## Competitor watch (0.57)

Owner request 2026-10-22: the saved competitor channels are scanned again on a schedule, their hit videos found and
their keywords sent to Trending topics. Per family, "Turn on the watch" (Competitors page): every day, 3 days, week,
2 weeks or month; the YouTube and/or NexLev connections to use; optionally a Claude connection that explains each new
scan (the normal competitor analysis, its own token reservation, a blueprint the owner still reviews).

- `watchTick` runs every half hour from the program's timer: one scan per family at a time, only when the newest scan
  is older than the setting, through the normal queue and data caps (`created_by` "Competitor watch"), never retried by
  itself; a failed start (a connection changed, a cap) is shown on the card and tried again after a day.
- **Hit videos** (`hitKeywords`): videos at two times or more their channel's usual views (NexLev data; YouTube data only
  with the owner's recorded derived-use approval). Their recurring words and two-word phrases become keywords, shown on
  the watch card and on Trending topics ("From your competitor watch") with a "Scan these keywords" button that fills
  a trend scan (the scan itself still waits for the owner's click: it spends 100 YouTube units per keyword).
- The owner's notes about what they like in each channel stay where they were: each competitor's observations and the
  blend picks ("Keep from this channel").

## Watching competitor videos (0.107)

Owner request 2026-11-11, after bradautomates/claude-video (research/claude-video.md): the program watches the
competitors' videos, sees their visuals, writes a document per video on each process the owner ticked for that
channel, and turns them into a roadmap that leads the models. The owner chose Gemini plus their own files.

- **Never a download from YouTube.** The program is a YouTube API client; Google's policies forbid such clients
  downloading YouTube content. Gemini watches a video from its link (picture and sound). A file the owner saved
  themselves is either uploaded to Gemini's Files API and deleted after the answer, or read by Claude or ChatGPT
  from frames FFmpeg picks on this PC plus the owner's transcript (SRT, WebVTT, timed lines or plain text).
- **The Gemini connection** (`gemini`): a free key from aistudio.google.com/apikey, kept encrypted, sent only in the
  `x-goog-api-key` header to generativelanguage.googleapis.com; the test lists the models (nothing watched). The
  model is a scan setting (`geminiModel`, default `gemini-3.7-flash`). Each watched video counts against Data caps'
  "Gemini videos watched per hour" (default 20), not the channel's AI token limit; Gemini's tokens are shown.
- **Which videos.** Step 3 on the Competitors page lists each channel's videos from the newest scan, best first (NexLev
  outliers, then views, long videos first for a long-form channel), and ticks "Videos to watch per channel" of them
  (scan setting `watchPerChannel`, 1-10, default 3). The owner can tick others or paste links. A title from YouTube's
  own data is sent only with the recorded derived-use approval; otherwise the video goes as "Video <id>" and takes
  the title Gemini reports.
- **Each video** (`video-watch.js`, rules in `watch.js`): one at a time, once per click, inside its reservation,
  never retried by itself except after a lost connection or a restart (NetRetry). It is studied by the subjects
  ticked for its channel (all 14 when none are), each with a professional's watch-guide (`WATCH_GUIDE`), plus two the
  program always adds: retention (where attention is grabbed again, where viewers would leave) and where to beat
  it. The study keeps a timecoded timeline (seen, heard, craft), per subject a verdict, ordered steps, timed
  observations and numbers, and what could not be seen or heard. Measured numbers from a file are facts. It is read
  leniently (`readBreakdown`) and fails only with no summary, under three moments or fewer than half the subjects.
  Each study opens on the page and downloads as Word.
- **The roadmap** (step 4): Claude or ChatGPT reads every watched video of the channel family and writes, per process
  (script, voice, storyboard, editing, sound, title and thumbnail), the goal, ordered steps with numbers, do, avoid,
  checks, how we beat every watched video and our own contributions (the 30/70 rule), with "V1 MM:SS" evidence; every
  ticked process is required, others only when the videos show they decide success ("added"), and "missed" lists the
  points the owner had not ticked. Instructions sharing eight words with a transcript or a quoted line are left out
  (copy guard). Reserved from the family's token limit, one answer, never retried by itself.
- **Leading the models.** Approved by name (read, techniques only and 70% own, should lead the jobs), each process
  becomes a pin-only skill (`roadmap.f<family>-<process>`, priority 95) approved and pinned to this family's jobs of
  that process (`script.candidate`, `scene.plan`, `editing.plan`, `audio.mix`, `packaging.title` and the rest), so its
  steps reach the models as the first numbered directives. A later roadmap makes new revisions of the same skills and
  unpins a process it no longer has; nothing reaches another family. The watcher itself is led by the
  `competitors.scan` skills, the roadmap by `competitors.blueprint`.

## Each channel's own directions, shared new techniques (0.112)

Owner decision 2026-11-18 ("mark this point"): what the program reads in one channel's competitors goes straight into that channel's directions, never another's; whatever is new to the program becomes a skill every channel can use.

- **Straight into the channel's jobs**: the watched-video studies of a channel (what works, where to beat them) and its approved roadmap's plan are part of that channel's brain context (`ChannelBrain.context` → `competitors`), read by its writers, planners, painter and editor as soon as a video is watched. Another channel never receives them.
- **Directions stay separate**: an approved roadmap still becomes pin-only skills pinned to its own channel (`roadmap.f<channel>-<process>`); a newer roadmap of one channel supersedes only that channel's.
- **New techniques are shared**: on approval (tick "Techniques the skills library does not have yet become skills every channel can use", on by default) `W.sharedSkills` compares every step, rule and "beat them" point with the shared library (every skill except the channels' own roadmaps and playbooks) and keeps only what no existing rule already says (`W.novelRules`: shared meaningful words below 60%). Each process with two or more new rules becomes one approved, unpinned skill `learned.<process>-<hash>` (origin `learned`, priority 70) chosen for any channel's job by fit like any skill. A second channel learning the same technique adds nothing.

## The watched videos lead every room by its own subjects (0.114)

Owner request 2026-11-20: "the competitor scan stays through the whole output: each room is taught by the subjects selected for each competitor; if a competitor's editing was selected, the Editing Room learns that editing style, and so on."

**0.117 (audit fix):** until 0.117 the line that hands these lessons to the rooms (`store.competitorLessons` in `server.js`) sat after a `return` and never ran, so no room received them in the running program (the tests set it by hand). It is set on its own line now, and tests/control-room.test.js checks it through the started app.

`W.processLessons(rows, process)` (pure) takes the watched studies of a channel (status watched) and keeps, for one process, only its subjects (`PROCESSES`: script = hooks, structure, narration, titles; voice = voice; storyboard = visuals, look, characters; editing = editing, pacing, transitions, captions; sound = music; packaging = thumbnails, titles), each with its verdict and steps, plus for editing the measured rhythm (median shot length, cuts per minute, cuts in the first 30 s), the energy it implies (brisk, calm) and the transitions the studies name (whip pan, glitch, flash, dips, crossfade...). The study only holds the subjects ticked for that competitor, so each room learns from the competitors chosen for it. `VideoWatcher.lessons(familyId, process, maxBytes)` reads them (`store.competitorLessons`), newest first, inside the prompt's share. They reach the writer (`competitorWatched`, script), the storyboard planner (storyboard), voice direction (voice), the music supervisor (sound) and the editor (editing and sound), each with `W.WATCHED_LINE` (learn the techniques, name the channel when one is followed, at most 30% reference, never copy), and the free editing brain (transitions and rhythm, EDITING-ROOM.md 0.114). Techniques only; the channel's directions stay its own (0.112).

## When Gemini is busy, and one video at a time (0.118)

Owner report 2026-12-05: every watch failed with HTTP 503 ("This model is currently experiencing high demand") on gemini-3.7-flash, and the program kept using the same model.

The program watches **one video at a time**: a second never starts while one runs. Before 0.118 each video failed straight away on Google's 503, so the whole queue failed in turn (nothing was charged). Now a busy answer (a 5xx error or a 429 limit) is asked again once after 15 seconds; then up to three lower models that your key lists take over one by one (two older models of the same kind, then the best lighter one). A refusal of the video itself (private, age-restricted, too long) is never passed on to another model. When every model is busy, the video goes back to the queue with nothing used and the queue waits five minutes, then goes on by itself (up to four times a video; your Retry attempts are not used up). The watch says which model really watched it. The style match on the channel page works the same way.

The storyboard planner now gets the storyboard and the editing lessons, the story director and packaging get theirs too.

## Watches that survive a dropped connection (0.119)

Owner report 2026-12-05: titles not chosen showed "watched", the Watch button could be pressed again while videos were queued, three watches failed with "UND_ERR_SOCKET: other side closed", nothing showed progress, and every error read the same.

**Why it failed.** The program held one request open while Gemini watched a whole video, which takes minutes for a 25-40 minute video. A connection that carries nothing for minutes is often closed on the way (by Google, a VPN, a router or a firewall), and the program then tried the whole watch again.

**How it works now.** Gemini watches in the background (Google's background execution). One short request starts the watch and returns its id; the program asks how it is going every 5 seconds. A check that drops is asked again (twelve in a row are allowed) while Gemini keeps watching. The id is saved with the video, so a Retry, or the program after a restart, collects Gemini's answer instead of watching the video twice (Google keeps it for a day on the free plan; after that it is watched afresh). A watch still going after an hour is cancelled at Google and named. Videos are watched one at a time; a failure never stops the next one.

**Real states and progress.** Each listed video shows its own state: waiting to be watched, being watched now, watched, or not watched (with the reason below). Waiting and running videos cannot be ticked, and the button reads "Watching N…" and stays off until this channel's queue has finished; the server refuses a second batch too. "Watched videos" opens with the counts, a bar, the video being watched with its live steps and the next in line.

**Real causes.** A connection failure says what happened in plain words (the other side closed it, it was reset, Google took too long, this PC could not look up Google's address, the connection was refused, the secure connection was not trusted), how long it ran and the raw code. "The Gemini connection dropped" (it was made, then lost) is told apart from "Gemini could not be reached" (never made). A watch Google itself stopped shows Google's code and message.

## A used-up allowance waits for the next hour (0.120)

Owner report 2026-12-05: many watches showed "Blocked by data cap".

**Why.** "Gemini watches an hour" under Data caps (default 20) is the program's own allowance, counted per UTC hour. Every watch Gemini started counts, also one that failed or dropped. Before 0.119 a dropped watch was run again by the automatic retry, each run a new unit, so a few drops used the hour. Once it was used up, each waiting video in turn was marked blocked and needed a Retry.

**Now.** Over the allowance the video stays waiting with a note saying how many watches started this hour and when the queue goes on. Gemini's queue waits and is checked again every minute, so it continues at the next hour, or as soon as you raise the allowance. Watches of your own files by Claude or ChatGPT are not held. Collecting the answer of a watch Gemini already started (after a drop or a restart) takes no new unit. Videos an older version blocked go back in the queue at the next start; nothing of them was sent.


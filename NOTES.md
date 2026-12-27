# SHAZAM: Project Notes

_Last updated: 2026-12-27 (sick after the business trip; v3.5 recovery window, Dec 15 to Jan 10)_

## Goal
Bill logs every workout in **Hevy** (since 2026-10-06; StrongSplit retired 2026-10-11). **SHAZAM** reads the workouts from Hevy's API and:
1. Works out the next weights and reps for each exercise using SHAZAM's rules, and sends them to the Hevy routines when Bill taps "Send to Hevy".
2. Shows a **progressive overload view**: each session compared to the last, per exercise.
Old StrongSplit exports (Jun 29 to Oct 2) get imported once, for history.

## Working on two computers
**Update 2026-11-07: Bill now works on one computer only.** Skip the second-computer steps below. Both computers have the project at `C:\Users\billv\code\shazam` (second computer set up 2026-09-27).

**Starting a session (either computer):**
1. Open PowerShell.
2. `cd C:\Users\billv\code\shazam`
3. `git pull`
4. Open the Claude app, start a session in the `shazam` folder (not "No folder"), and say: "Read NOTES.md and pick up where we left off."

**Ending a session:**
1. Claude updates NOTES.md, pushes to a branch, and opens a pull request.
2. Bill merges the pull request on GitHub.

**Rule:** pull before you start, merge before you switch computers.

**Not yet on the second computer:** the private `shazam-backup` repo. Clone it there when we start the history import work (`cd C:\Users\billv\code`, then `git clone https://github.com/billv1084-netizen/shazam-backup.git`).

**Claude preferences:** `CLAUDE.md` in this folder is a copy of Bill's personal preferences (from `C:\Users\billv\.claude\CLAUDE.md` on the first computer), so Claude follows them on either computer. It only applies to this project. If Bill changes the preferences, update both copies. 2026-10-18: added a "remind me to start a new chat" rule to this folder's copy. 2026-11-07: added "rename each session to a tiny summary of what we did." 2026-11-07: added an "always give Run buttons for commands" rule. (Copying it to the personal copy on the first computer was dropped 2026-10-31: Bill won't use that computer much for this project.) There is no personal copy on the second computer. Note: this repo is public, so the file is visible to anyone (it has nothing sensitive).

**Second computer setup (checked 2026-09-27):** Node.js v24.15.0 installed. GitHub CLI v2.101.0 installed and signed in as `billv1084-netizen`, with access to both `shazam` and `shazam-backup`. Nothing left to install.

## Where the data is
- **Hevy (the record from Oct 6 on):** read through the Hevy API. See "Hevy" below.
- **StrongSplit (history, Jun 29 to Oct 2):** export `strongsplit_sessions_2026-09-24.csv`, 24 sessions, Jun 29 to Sep 22. Newer export `strongsplit_sessions_2026-10-03.csv` (in Downloads on the second computer) has only 3 sessions: Sep 29 (Day 1), Oct 1 (Day 2), Oct 2 (Upper 2). It does not repeat the older sessions.

### What the Oct 3 StrongSplit export shows (matters for the one-time history import)
- **Unfinished sets are in the file.** `is_completed=false` rows are planned sets that weren't done. On Oct 2, only bench, shoulder press and Arsenal Lat Machine were done; pulldown, row, pec deck, face pull, triceps and curl were not. The importer must skip these, and this is a way to spot short sessions automatically.
- **Warm-ups can't be found by "lighter than the top set."** Sep 29 bench: 135x10, 185x4, 205x2, 225x1, 240x1, then a heavy single 255x1 (RPE 9.5), then 235x4 x3. The real work sets (235) are lighter than the top single. RPE 10 on the 135x10 warm-up confirms warm-up RPEs are junk.
- **Session end time can be wrong.** Oct 2 shows 20:54 to 00:37 (almost 4 hours); the last set was done at 21:44. Use set times, not end time.
- **Exercise names vary.** "Bench Press" (Day 1) vs "Bench Press-Volume" (Upper 2); "Hammer Strength  ISO-Lateral Low Row" (with a double space) on Day 2 vs "Hammer Iso Lateral Row" on Upper 2. SHAZAM needs a name list that says which names are the same exercise.
- **Routines don't fully match the Sep 24 leg plan yet.** Pendulum Squat is on Day 1 as planned. Hip Thrust is still on Day 2 (plan: move to Upper 2). Lying Leg Curl isn't in Day 2 yet.
- **SHAZAM phone data (insurance only):** exported 2026-09-27 via History > Export CSV to `C:\Users\billv\Downloads\shazam_export.csv` on the second computer (not in this public repo). 485 sets, 41 sessions, Jun 15 to Sep 22. Exercise names are unreliable because of swaps (e.g. "Hammer Flat Bench" was really machine incline fly). Jun 9 to 11 aren't in it but are on GitHub.
- **Old public data files:** `shazam_data.json` in the public `shazam` repo, and `iron300_data.json` + `legs_data.json` in the public `iron300` repo. To be deleted (see Decisions).

## Current program (StrongSplit names, week of Sep 29; Hevy names and rules are in the "Hevy" section)
Monday is Day 1, Thursday is Day 2, Friday is Upper 2, but days move around during football season and Q4.
- **Shazam Day 1 (heavy bench):** Bench Press (ramp to a heavy single, then back-off sets), Hammer Strength Incline Press, Machine Chest Fly, Seated Machine Lateral Raise (standard machine), Pendulum Squat, Overhead Cable Triceps Extension.
- **Shazam Day 2 (pull):** Lat Pulldown, Hammer Strength ISO-Lateral Low Row, Straight Arm Lat Pulldown, Reverse Pec Dec, Cable Curl, Hammer Curl, Hip Thrust.
- **Shazam Upper 2 (volume bench):** Bench Press-Volume, Narrow Grip Pulldown, Hammer Iso Lateral Row, Hammer Shoulder Press, Pec Deck, Arsenal Lat Machine, Face Pull, Overhead Cable Triceps Extension, Cable Curl.

### Changes since the original SHAZAM program (Bill, 2026-10-03)
- **Wrist:** tendonitis again; second cortisone shot in the same wrist. The doctor recommended a procedure if it comes back. **JM Press stopped** because of this. Bill likes JM Press but doesn't want the tendonitis back. Overhead Cable Triceps Extension looks like the replacement.
- **Gym equipment changes:** the Hammer chest-supported row machine is gone. Replaced by the **Hammer ISO-Lateral Row**.
- New **Arsenal Reloaded Incline Fly** replaces the Hammer flat chest press ("Hammer Strength Chest Press" in SHAZAM).
- New **Arsenal Selectorized Standing Lateral Raise** is the second lateral raise: standard lateral raise machine on Monday, Arsenal machine on Friday.
- Confirmed: StrongSplit "Machine Chest Fly" (Day 1) = Arsenal Reloaded Incline Fly.
- Confirmed: StrongSplit "Arsenal Lat Machine" (Upper 2) = Arsenal Selectorized Standing Lateral Raise.
- Confirmed: "Hammer Strength ISO-Lateral Low Row" (Day 2) and "Hammer Iso Lateral Row" (Upper 2) are **different machines**. Track them as separate exercises.
- Decided 2026-10-03: new machines **start fresh**. Old chest-supported row history (up to 180 lb, Sep 8) is kept for reference only, not used for new targets.

### Program review (Claude, 2026-10-03; nothing decided yet)
- Upper body is well covered (chest about 17 sets a week, back about 17 if Upper 2's back work actually gets done, shoulders and arms fine).
- **Hamstrings get zero direct work.** Legs total about 5 sets a week (Pendulum Squat 3, Hip Thrust 2). Lying Leg Curl was planned but never added.
- **Sessions are too long for this season:** Day 1 ran 1h40m, Day 2 1h32m. The Day 1 bench ramp alone (9 sets, 5 of them singles) took about 38 minutes.
- Upper 2 has 9 exercises and its back work was the first thing cut on Oct 2.
- Overlap that could be trimmed: two rear delt moves (Reverse Pec Dec, Face Pull), cable curl on two days plus hammer curl, two flies (incline fly, pec deck), straight-arm pulldown.
- No core work since Pallof Press / Dead Bug dropped out.
- Idea to discuss: a short "busy week" version of each day (priority lifts only) alongside the full version.

### Training goal (Bill, 2026-10-03)
- **Until early November: maintain.** Get through football season and Q4 without losing ground. Coaching ends early November, maybe sooner depending on playoffs.
- Update 2026-10-18: football season likely ends **Saturday, Oct 24**. Bill wants a **full program audit** after it ends (exercises, sets, rep ranges, the November items). Bill prefers rep ranges capped at 12 (bored after 10, 12 OK, not a fan of 15 unless it's clearly best).
- Update 2026-10-25: football **may not be over** (possible playoffs or a bowl game; Bill finds out Oct 25). At least one more week of football. **Keep everything as is until it ends.**
- Update 2026-10-31: **football is over.** The post-football program starts now.
- After that: push again. A **fourth training day** is possible after football if needed.

### Post-football program (worked out 2026-10-25; starts when football ends)
How we got here: Claude drafted a 3-day and a 4-day option. Bill ran them past ChatGPT for a second opinion, and ChatGPT proposed a 4-day plan. Claude reviewed it: kept its structure, and put back the back and side delt volume it cut.
- **Bill's schedule (2026-10-25):** the problem is unpredictable weeks (travel, late meetings), not days per week. Four weekdays are fine, and Tuesday is a realistic day. Monday and Thursday can be long. Friday must stay short. Weekends are for family; Saturday is an occasional fallback only.
- **Structure:** 3 essential days (Mon, Tue, Thu) plus a short optional Friday.

| Day | Exercise | Sets x reps |
|---|---|---|
| Monday | Bench Press (Barbell) | single at RPE 7-8, then 3 x 4-6 |
| | Pendulum Squat | 4 x 6-10 (was 3 x 8-12; changed 2026-10-31) |
| | Hammer Strength Incline Press | 3 x 6-10 |
| | Seated Machine Lateral Raise | 4 x 8-12 (was 3) |
| | Overhead Cable Triceps Extension | 4 x 8-12 (was 3) |
| Tuesday (new order 2026-12-12, Bill: machines close together) | Lat Pulldown | 4 x 6-10 (reset to 170, 2026-12-12) |
| | Hammer Strength ISO-Lateral Low Row | 3 x 6-10 |
| | Machine Hip Thrust (moved from Thursday 2026-12-12) | 2 x 6-10 |
| | Leg Press + 10 calf raises after each set (moved from Thursday 2026-12-12) | 3 x 6-10 |
| | Reverse Pec Deck (Hoist machine is the first backup, cable reverse fly second) | 4 x 8-12 (was 3) |
| | Seated Leg Curl (replaced Lying Leg Curl 2026-12-12; starts at 140) | 4 x 6-10 |
| | Cable Bicep Curl | 4 x 8-12 (was 2; changed 2026-10-31) |
| Thursday | Bench Press-Volume | 4 x 6-8 |
| | Close Grip Lat Pulldown | 3 x 6-10 |
| | Hammer Strength ISO-Lateral Row | 3 x 8-12 |
| | ~~Machine Hip Thrust~~ | moved to Tuesday 2026-12-12 |
| | Arsenal Standing Lateral Raise | 4 x 8-12 (was 3) |
| | Triceps Pushdown, V-bar (was "Rope Pushdown" in Hevy; Bill never used the rope; renamed 2026-12-12) | 3 x 8-12 (was 2; Bill 2026-11-14) |
| | Bayesian Cable Curl (added 2026-10-31) | 2 x 8-12 |
| | ~~Leg Press~~ | moved to Tuesday 2026-12-12 |
| | ~~Machine Ab Crunch~~ | removed 2026-10-31 |
| Friday (optional) | Arsenal Reloaded Incline Fly | 3 x 8-12, stop 2 reps short (was 2 sets; Bill 2026-11-07) |
| | Seated Dip Machine, Hoist ROC-IT (added 2026-11-07) | 3 x 8-12 |
| | Dumbbell Skull Crusher, palms facing (replaced Rope Pushdown 2026-11-07) | 2 x 8-12 |
| | Reverse Pec Deck (added 2026-11-07; cable reverse fly if the machine is taken) | 3 x 8-12 |
| | Bayesian Cable Curl (added 2026-11-07) | 2 x 8-12 |

- **Weekly hard sets (2026-11-07, after the ChatGPT review), with Friday / without:** chest 13 / 10, triceps 11 / 6 direct, rear delts 7 / 4, biceps 8 / 6, side delts 8, quads 6, calves 2, hamstrings 4, glutes 2. Friday is about 40 minutes.

- Update 2026-11-07: Friday changes add chest +1 (fly 3 sets) and triceps +3 (dip 3 + skull crusher 2 instead of rope 2), so chest 13, triceps 11 direct (6 without Friday).
- Weekly hard sets (updated 2026-10-31 after the volume review below): chest 12, back 13, side delts 8, rear delts 4, triceps 8 direct (6 without Friday), biceps 6, quads 6 (4 without Friday), hamstrings 4, glutes 2, core 0. About 63 sets, Friday about 6.
- **Volume review, Dr. Mike Israetel lens (2026-10-31).** Bill follows Dr. Mike (Renaissance Periodization) and the first audit wasn't what he expected, so Claude reviewed the program against RP ideas. Findings: great exercise choices; chest and back at growth volume, but legs, delts and arms at roughly maintenance (below RP's rough MEV, the minimum sets to grow: side delts 8, rear delts 6-8, biceps 8, triceps 6, quads 8, hamstrings 6); no mesocycles or deloads; heavy bench is strength work, not muscle work; RP says 5-30 reps all grow muscle, so the 10/12 rep caps are a preference, not a rule; Pendulum Squat on Friday is unreliable because Friday is optional.
  - **Bill's goal (2026-10-31): both muscle size and a bigger bench.** So the heavy Monday bench stays (strength practice), and most other work aims at muscle.
  - Bill can give Monday, Tuesday and Thursday about 10 extra minutes each (about 3 sets each). No supersets (Bill: the second exercise suffers and rest is too short). Myo-reps explained, not used. Crunch dropped to free time (RP puts abs MEV at 0).
  - Bill's priority for the extra sets: triceps, delts, biceps, legs. Rear delts 4 sets, not 5 (Bill). The spare Tuesday set was left out, so Tuesday grows about 7 minutes. Second curl: Bayesian Cable Curl on Thursday (Bill).
  - **Done in Hevy 2026-10-31** (Claude, via the API; backup in the session scratchpad): Monday Pendulum Squat, Lateral Raise and Overhead Triceps Extension 3 to 4 sets; Tuesday Lying Leg Curl and Rear Delt Reverse Fly 3 to 4 sets; Thursday Crunch removed, Arsenal Lateral Raise 3 to 4 sets, Triceps Rope Pushdown 50 x 8-12 x2 and Bayesian Cable Curl 15 per arm x 8-12 x2 added at the end, with SHAZAM notes. Extra sets use the same weight as the others. Friday unchanged.
  - Still short of RP minimums: quads, hamstrings, rear delts (accepted for now; a later block can focus on legs).
  - **Deloads (discussion started 2026-10-31):** Claude explained deloads (a planned easy week: about half the sets, lighter weights, far from failure) and offered A (keep the program, deload every 5-6 weeks) or B (full RP blocks with sets rising weekly). Not decided. Bill has unavoidable work weeks the **week of Nov 16** and the **week of Dec 7**. Claude's idea: use those busy weeks as the deloads instead of planning separate ones. Bill: **no training at all the week of Nov 16** (a week off counts as the deload; nothing to change in Hevy). Dec 7 week: unknown yet; if Bill can train, Claude designs deload versions of the routines, otherwise it's a week off too. Ask Bill about Dec 7 in early December. Through Dec the blocks are only 2 weeks, so option B (sets rising weekly) can't work yet; the A vs B choice waits until the longer block from Dec 14.
  - Next to discuss: deloads and mesocycles (blocks of 4-6 weeks). **Decided 2026-10-31 (Bill, Claude's recommendation): Thursday bench stays 4 x 6-8.** 6-8 already builds muscle and carries over to Monday. Revisit if the wrist complains or Thursday bench stalls.
- **Dropped:** Shoulder Press (two bench days plus incline press cover front delts), Straight Arm Pulldown, Pec Deck, Face Pull, Dumbbell Hammer Curl.
- **Missed days:** skip Friday if needed, or occasionally do it Saturday; never make up sets. If Tuesday is missed, do Tuesday's session on Friday instead of Friday's. Always protect both bench days.
- **Decisions and reasons (2026-10-25):**
  - Keep the heavy single (Bill). Bench is touch-and-go on the single and the back-offs. Bill's back-offs look strong compared to his single (237 x 6 predicts a max in the 280s, 246 at RPE 8 says about 265). His logs are accurate; he's relatively stronger for reps, so the single is the honest test of his max and good practice with heavy weight.
  - Second triceps exercise from day one (Bill): Rope Pushdown, the most wrist-friendly option (neutral grip). Overhead Cable Extension stays the main one (best evidence for triceps size, and the wrist tolerates it). Watch the wrist the morning after, especially the first few weeks. The last cortisone shot was in August and may be wearing off.
  - Wrist: no JM Press, skull crushers with a straight bar, or close-grip bench. Bill suspects the JM Press caused the tendonitis (close grip, wrist angle). His doctor gave no loading guidance.
  - Hammer Curl replaced by Bayesian Cable Curl (Bill): trains the biceps in a stretched position, and cable weight goes up in small steps. **Changed 2026-10-31 (Bill):** Bayesian dropped from Friday; Tuesday Cable Curl goes from 2 to 4 sets instead. Same 4 biceps sets a week, but they happen even when the optional Friday is skipped. Friday is now 3 exercises.
  - Curl grip (discussed 2026-10-31): Bill did 2 sets narrow and 2 wide on a straight bar on Oct 28. Claude's view: grip width shifts work only slightly between the biceps heads and makes little difference to growth; total hard sets matter. A straight bar bends the wrists more at narrow or wide grips, so an EZ bar or rope is easier on the tendonitis wrist. One grip per session keeps the progression rule clean. Not decided; Bill's call at the gym.
  - RPE 10 means "could not have done one more rep" (Bill's definition, same as Claude's).
- **Progression rules (proposed by Claude 2026-10-25, approved by Bill 2026-10-31, all four as written):**
  - Accessories: unchanged. Every set at the top of the range: weight up. A miss = any set below the bottom of the range; two sessions in a row with a miss: drop about 10%. New: 3 sessions in a row at the same weight with no added reps = "stall," flagged in SHAZAM for review, no automatic drop.
  - Day 1 back-offs: loose rule, +1 lb. New: hold the weight if any back-off is logged at RPE 10. Back-off total reps flat for 3 Mondays: drop about 5% and rebuild.
  - Day 1 single: RPE 7 or less two weeks in a row: +2 to 3 lb. RPE 9 or more: drop 5 lb next week.
  - **After a week off (Bill, 2026-10-31):** the first time each routine is done after a week or more off never counts as a miss. Weights hold, nothing drops. Normal rules from the next session.
  - Volume bench: every set at 8 and last set RPE 8.5 or less: +1 lb. Last set RPE 9.5 or more: hold. Replace the 90-95% band with a warning only (SHAZAM flags it if Friday passes 95% of Monday).
- **Starting weights for the new exercises (Claude suggested, Bill approved 2026-10-31; aimed light on purpose):** Lying Leg Curl (Machine) 50, Crunch (Machine) 50, Triceps Rope Pushdown 50, Bayesian Cable Curl 15 per arm (Hevy logs one arm's weight), Friday Pendulum Squat 5 added (same as Monday). First week: if set 1 is way too easy (15+ reps) or too heavy (under 8), change the weight for the next sets and log what was lifted; the rules start from that.
- **Leg rep cap (Bill, 2026-10-31):** leg exercises (Pendulum Squat Mon and Fri, Lying Leg Curl, Hip Thrust) top out at **10 reps**, not 12. Range is **6-10** (Bill, 2026-10-31, Claude's recommendation). Pendulum Squat jump: **corrected 2026-11-07 (Bill): 2.5 lb TOTAL, not per side.** (Earlier note said 2.5 per side; that was wrong.) The weight logged in Hevy is the total. **Done in Hevy 2026-10-31** (Claude, via the API): all leg sets in the 4 routines now 6-10, Monday Pendulum Squat 10; nothing else changed (backup in the session scratchpad). Friday Pendulum Squat stays at 5.
- **Routine names (Bill, 2026-10-31):** Shazam Monday, Shazam Tuesday, Shazam Thursday, Shazam Friday. Labels only; days can still move.
- **2026-10-31: the 4 Hevy routines are built** (Claude, via the API; backup of the old routines in the session scratchpad). The 3 old routines were rewritten and renamed so their history stays linked: Day 1 is now Shazam Monday (`3da7a17b-...`), Day 2 is Shazam Tuesday (`2e981d41-...`), Upper 2 is Shazam Thursday (`cda7bfed-...`). Shazam Friday is new (`ce53f711-...`), in the "Shazam" folder. Bayesian Cable Curl created as a custom exercise (`cf54d5eb-...`). Targets, from the approved rules and the week of Oct 26:
  - Monday: bench warm-ups 135x10, 185x4, 205x2, 225x1, single 250 (RPE 8.5, holds), back-offs 237 x 4-6 x3 (best set 5, holds); Pendulum Squat 5; Incline Chest Press 180; Lateral Raise (Machine) 80 (up from 77.5); Overhead Triceps Extension 57.5.
  - Tuesday: Lat Pulldown 190 x4; Iso-Lateral Low Row 180 x3 (was 4 sets); Lying Leg Curl 50; Rear Delt Reverse Fly 100 (up from 97.5); Bicep Curl (Cable) 42.5 x4 (changed from x2 later the same day).
  - Thursday: Bench Press-Volume warm-ups 135x10, 185x4, 205x1, then 216 x 6-8 x4; Close Grip Pulldown 180; Iso-Lateral Row 180; Hip Thrust 160 (up from 150); Arsenal Lateral Raise 37.5; Crunch (Machine) 50.
  - Friday: Pendulum Squat 5 x2; Incline Fly 140 x2 (note: stop 2 reps short); Rope Pushdown 50 x2. (Bayesian Cable Curl 15 x2 was removed later the same day; the custom exercise stays in Hevy, unused.)
- Bill checked the new routines in the Hevy app 2026-10-31: all four there, fly note shows.
- **2026-10-31: coaching notes added to every exercise in the 4 Hevy routines** (Claude drafted, Bill approved "for now"; added via the API, weights and sets unchanged, backup in the session scratchpad). Each note starts "SHAZAM:" and gives the machine setting (where known), when the weight goes up, and a form or wrist cue. Bench notes kept; Thursday bench and Friday fly got their "up when" line added. Claude's calls that Bill accepted with the notes: weight jumps Lying Leg Curl +5, Crunch +5, Rope Pushdown +2.5; Leg Curl first-day check is 13+ or under 6 (because of the 6-10 range). Not added: a "leave a rep in reserve" note on Lat Pulldown (last session was RPE 9.5 to 10); Bill's call if wanted.
- **Machine settings (Bill's old SHAZAM sticky notes, sent 2026-10-31).** These are now in the Hevy notes. Lateral Raise (Machine), Monday: set on 8 (the old SHAZAM "Cable Lateral" note, Bill confirmed it's this machine). Overhead Triceps Extension (Cable), Monday: set at 9. Iso-Lateral Low Row, Tuesday: set at 6. Rear Delt Reverse Fly (Machine), Tuesday: set at 4. Pec Deck: set at 6 (Pec Deck is dropped from the program; kept here for reference). Old note in the public data file: "Inside grip" on the EZ bar cable curl (old, not confirmed for the current Cable Curl).
- Time in the gym is fine on Monday and Thursday. **Friday (Upper 2, chest/back) is too long.**
- **Decided 2026-10-03: trimmed Friday (Upper 2) until November**, 5 exercises, 3 sets each except bench (4 sets, clarified 2026-10-11), in this order: Bench Press-Volume, Narrow Grip Pulldown, Hammer Iso Lateral Row, Hammer Shoulder Press, Arsenal Standing Lateral Raise. Dropped until November: Pec Deck, Face Pull, Overhead Cable Triceps Extension, Cable Curl. Keep weights heavy; cut sets, not load. Order and priority (Bill, 2026-10-11): bench first, then the close-grip pulldown, then the row. Bill does the pulldown early on purpose: he likes it least, so doing it early means it gets done, and it wears him out, so it would suffer later. The pulldown is the back work that has to happen; the Hevy routine already has this order. Revisit in November (bring them back or move them to a fourth day). Also in November: add Lying Leg Curl (Claude suggested Day 2, 2x8-12, at the end).
- **Decided 2026-10-11:** Hip Thrust stays on Thursday (Day 2) until November, so Friday stays short. Lying Leg Curl also waits until November. Revisit both then.

## Hevy
Why Hevy: StrongSplit has no API (manual export plus a Shortcut after every workout). Hevy Pro (about $24/yr) has a public API that reads workouts and updates routines.

- Hevy API checked 2026-10-03 (spec at api.hevyapp.com/docs, version 0.0.1). Workouts: read list, read one, and `GET /v1/workouts/events` (changes since a date, so SHAZAM only fetches what's new). Each logged set has `type` (`normal`, `warmup`, `dropset`, `failure`), `weight_kg`, `reps`, `rpe`. Routines: create and update (`PUT /v1/routines/{id}`); each routine set can have `type`, `weight_kg`, `reps`, `rep_range`. No target RPE on routine sets. Weights are kilograms only, so SHAZAM converts lb to kg and back. Needs Hevy Pro and an `api-key` header. Hevy warns the API is new and may change or be dropped ("use at your own risk").
- Three unknowns at the start (all answered below): can a phone web page call the API directly, how Hevy handles planned sets that weren't done, does kg conversion show clean lb numbers.
- Bill logs RPE on working sets only, not warm-ups. Hevy logs RPE per set, and its `warmup` set type would mark warm-ups directly.
- RPE in Hevy: logged per set, and SHAZAM can read it. It's for logging only: routines can't hold a target RPE, just weight and reps. RPE may need to be switched on in Hevy's settings (not confirmed; check during a trial).
- 2026-10-04: **Bill subscribed to Hevy Pro.** Unknown #1 answered: Hevy's API allows calls from any web page (`Access-Control-Allow-Origin: *`, allows the `api-key` header), so SHAZAM on the phone can talk to Hevy directly. No server needed.
- API key handling: Bill saves it in `C:\Users\billv\.hevy\api_key.txt` (outside this public repo). Never commit it or paste it in chat. Saved and tested on the second computer 2026-10-04: account `billv1084`, weight unit lbs, 0 workouts so far.
- 2026-10-06: **Hevy set up.** RPE switched on in the app. Created via the API: custom exercises "Incline Fly (Arsenal)" and "Standing Lateral Raise (Arsenal)", folder "Shazam", routines "Shazam Day 1", "Shazam Day 2", "Shazam Upper 2" (trimmed Friday). Starting weights copied from the last StrongSplit sessions; warm-ups use Hevy's `warmup` set type (Day 1: 135 to 240 are warm-ups, 255 single is the first working set). Leg curl not added (undecided).
- Exercise mapping (StrongSplit to Hevy): Bench Press to Bench Press (Barbell); Bench Press-Volume to the custom exercise Bench Press-Volume (created 2026-10-11 so Friday has its own history and charts in Hevy; Hevy's bench records now only count Monday); Hammer Strength Incline Press to Incline Chest Press (Machine); Machine Chest Fly to Incline Fly (Arsenal); Seated Machine Lateral Raise to Lateral Raise (Machine); Pendulum Squat to Pendulum Squat (Machine); Overhead Cable Triceps Extension to Overhead Triceps Extension (Cable); Lat Pulldown to Lat Pulldown (Cable); Hammer Strength ISO-Lateral Low Row to Iso-Lateral Low Row; Straight Arm Lat Pulldown to Straight Arm Lat Pulldown (Cable); Reverse Pec Dec to Rear Delt Reverse Fly (Machine); Cable Curl to Bicep Curl (Cable); Hammer Curl to Hammer Curl (Dumbbell); Hip Thrust to Hip Thrust (Machine) (plate loaded); Hammer Iso Lateral Row to Iso-Lateral Row (Machine); Narrow Grip Pulldown to Lat Pulldown - Close Grip (Cable); Hammer Shoulder Press to Shoulder Press (Machine Plates); Arsenal Lat Machine to Standing Lateral Raise (Arsenal).
- Hevy API quirks found (differ from its docs): creating a custom exercise returns a bare id, not JSON; an empty routine folder list comes back under the key `routines`, not `routine_folders`. Weights round-trip with tiny float noise (75 lb comes back as 74.99999999999999), so SHAZAM must round when converting kg to lb.
- Unknown #2 answered 2026-10-06: the Hevy app shows clean pound numbers (75, 185) and warm-up markers. Remaining unknown: what Hevy does with planned sets that weren't done. Test with Bill's next real workout.
- **First week in Hevy (checked 2026-10-11):** 3 workouts logged: Day 1 (Oct 6), Day 2 (Oct 8), Upper 2 (Oct 9). SHAZAM can read them all through the API.
  - Unknown #3 answered: **sets that weren't done are left out of the workout.** Oct 8 Iso-Lateral Low Row: 2 of 4 sets. Oct 9 Shoulder Press: 1 of 3. Oct 6 Pendulum Squat: 2 of 3. So a short exercise can only be spotted by comparing with the plan, and SHAZAM has to keep its own copy of the plan.
  - **Hevy overwrites the routine after each workout** with what was actually lifted (routine `updated_at` matches each workout's end time). Skipped sets stay in the routine at the old numbers. Same behavior StrongSplit had. Means SHAZAM's targets get replaced unless SHAZAM rewrites the routines after each workout.
  - **Exercise notes work as a "cut short" marker.** Bill wrote "Work call. Had to stop." on the Low Row. SHAZAM can read this.
  - RPE logged on Day 1 bench working sets and Day 2 Lat Pulldown only.
  - Hevy sets have no timestamps, so a wrong session end time can't be fixed from set times. Oct 9 shows 3h22m, probably finished late in the app.
  - Progress already visible: Day 1 bench back-offs 235x5/5/4 (Sep 29: 235x4 x3); heavy single 255 at RPE 9 (was 9.5).
  - Oct 9 bench 212 lb x8 x4 is correct, not a typo. It's SHAZAM's rule: Friday bench = 90% of Monday's working weight (235 x 0.9 = 211.5, rounded to 212 with microplates). Claude should have checked the code before asking.
- **SHAZAM's progression rules still apply (confirmed with Bill 2026-10-11).** They live in `index.html` (`PROGRAM`, `updateProgression`, `roundLoad`). Summary: each exercise has a set count and rep range; hit the top of the range on every set and the weight goes up next time (bench +1 lb using 0.5 lb microplates per side, most machines and cables +5, lateral raises and rear delts +2.5); miss it and the weight stays; miss twice in a row and it drops about 10%. Upper 2 bench is pegged to 90% of Day 1 bench. Note: `PROGRAM` still lists the old exercises (JM Press, Chest-Supported Row, Hack Squat and others), so the new exercises need rules assigned before SHAZAM can make targets for them. (Done below.)
- **Rules for the current exercises (approved by Bill 2026-10-11).** Format: sets x rep range, weight jump. "Next" is what the rule gives from the Oct 6 to 9 workouts.
  - Day 1: Bench Press 3x4-6, +1, heavy single at RPE 7 to 8 (next 235). Incline Chest Press (Machine) 3x6-10, +5 (next 180). Incline Fly (Arsenal) 3x8-12, +5, same as the Hammer Chest Press it replaced (Bill, 2026-10-11) (next 135). Lateral Raise (Machine) 3x8-12, +2.5 (next 75). Pendulum Squat 3x8-12, +5 added (next 5, cut short). Overhead Triceps Extension (Cable) 3x8-12, +2.5 (next 50); if the wrist complains, stop adding weight and consider higher reps.
  - Day 2: Lat Pulldown 4x6-10, +5, loose rule (next 185). Iso-Lateral Low Row 4x6-10, +5 (next 180, cut short). Straight Arm Lat Pulldown 2x8-12, +5 (next 75). Rear Delt Reverse Fly 3x8-12, +2.5 (next 95). Bicep Curl (Cable) 3x8-12, +2.5 (next 42.5). Hammer Curl 2x8-12, +5 (next 30). Hip Thrust 2x8-12, +10 (next 150).
  - Upper 2 (trimmed): Bench Press-Volume 4x6-8, +1, starts at 90% of Day 1; **decided 2026-10-18:** it progresses on its own (4 x 8 means +1 next Friday), jumps up to 90% of Day 1 if that's higher, and is capped at 95% of Day 1 so it stays a volume day (was: always exactly 90%, next 212). Bench keeps 4 sets on the trimmed Friday (Bill, 2026-10-11: bench is the most important lift; if short on time, bench comes first). The Oct 6 Hevy routine had only 3 by mistake; Bill added the 4th himself on Oct 9. Lat Pulldown Close Grip 3x6-10, +5, loose rule (next 175). Iso-Lateral Row (Machine) 3x8-12, +5 (next 180). Shoulder Press (Machine Plates) 3x6-10, +5 (next 125, cut short). Standing Lateral Raise (Arsenal) 3x8-12, +2.5 (next 35). **Changed 2026-10-18:** every 10-15 range became 8-12 (Bill's 12-rep cap); strict form on raises and rear delts. Weights at the switch: Lateral Raise 77.5, Rear Delt 97.5 (both were past 12), Straight Arm 75, Arsenal 37.5, Triceps 55.
  - Rule changes: (1) **Decided 2026-10-11:** a "miss" means any set below the bottom of the range; two misses in a row drop the weight about 10%. Today a miss only counts if a set is marked with a red X in SHAZAM, and Hevy has no red X, so the 10% drop would never happen. (2) **Decided 2026-10-11:** fewer sets than planned means "cut short": weight stays, never counts as success or miss, shown flagged in the progress view. An exercise not done at all is ignored. Notes are for Bill only; SHAZAM doesn't interpret them. Bill: when a weight is too heavy he lowers it or does the reps he can, he doesn't stop early, so cut short in practice means time. (2b) **Decided 2026-10-11:** if the weight is lowered partway through an exercise, next time starts at the lower weight; go back up once all sets hit the top of the range. Watch for data-entry slips: Oct 6 Incline Fly shows 135x12, 130x11, 130x10, but Bill says he didn't lower it. The plan (from Sep 29 StrongSplit) was 130x12 x3, so only set 1 was edited. Bill confirmed: 135 for all 3 sets (12, 11, 10). Bill to fix it in Hevy (Edit Workout). Lesson: Hevy pre-fills planned weights, so unedited sets get logged as planned. (3) **Decided 2026-10-11:** no maintenance mode; normal rules run through football season (Bill doesn't want to switch anything back after the season). (4) **Decided 2026-10-11:** the heavy single stays at RPE 7 to 8 (Bill had been taking it to RPE 9 to 9.5; wrist risk, little benefit). Roughly 240 to 245 for now. A true max test, if wanted, every few weeks at most.
  - **The "loose" rule (from SHAZAM's code, `gate:'loose'`; missed by Claude until 2026-10-18):** for Day 1 Bench Press, Day 2 Lat Pulldown and Upper 2 Close Grip Pulldown, the weight goes up when the best set hits the top of the range and no set is below the bottom, with all planned sets done. Every other lift uses the strict rule: every set at the top. Example: bench 235 x 6, 6, 5 (range 4-6) is a jump under the loose rule. Claude applied the strict rule to these lifts at first, which cost two jumps (Oct 12 bench, Oct 8 Lat Pulldown); fixed 2026-10-18.
  - Weight steps (Bill, 2026-10-11): any machine or cable can go up 2.5 or 5 lb, because Bill hooks a plate to the pin when the stack has no add-on. So the jump is picked per exercise: +2.5 for small isolation moves (lateral raises, rear delts, triceps, cable curl), +5 for bigger machines, +10 for Hip Thrust. Dumbbells stay +5 (next dumbbell up).
- **2026-10-11: Hevy routines updated by Claude via the API** to the approved rules (backup of the old routines in the session scratchpad only). Every working set now has a rep range (e.g. 180 x 6-10) instead of a fixed rep count; the API accepts `rep_range` on routine sets. Day 1 bench: warm-ups 135x10, 185x4, 205x2, 225x1, then single 245 (RPE 7 to 8), then 235 x 4-6 x3 (the 240 warm-up was dropped since the single is 245). Straight Arm Pulldown now 2 sets. Not yet checked: how rep ranges look in the Hevy app.
- **2026-10-11: Bench Press-Volume set up in Hevy.** Custom exercise created; Upper 2 routine now uses it with warm-ups 135x10, 185x4, 205x1, then 4 x 212 x 6-8. The Oct 9 workout's bench was moved to it (edited via `PUT /v1/workouts/{id}`; backup in the session scratchpad). API notes: the workout update rejects `routine_id` but keeps the link to the routine anyway; editing a past workout does not rewrite the routine.
- **Week of Oct 12 (checked 2026-10-18):** Day 1 (Oct 12) and Upper 2 (Oct 16); no Day 2. Day 1 skipped Lateral Raise and Pendulum Squat (ignored). Bench single 245 at RPE 8 (on target), back-offs 235 x 6, 6, 5 (up from 5, 5, 4). Bill raised two weights himself on good days: Overhead Triceps Extension 50 to 55, Arsenal Lateral Raise 35 to 37.5, and Friday bench 212 to 215 (4 x 8). SHAZAM treats what he lifted as the new starting point.
  - Typos fixed by Claude via the API (with Bill's OK): Oct 6 Incline Fly sets 2 and 3, 130 to 135; Oct 16 Arsenal Lateral Raise set 3, 37.2 to 37.5. Backups in the session scratchpad.
  - Routines updated 2026-10-18. Day 1: single 245, 235 x 4-6 x3, Incline Chest Press 180, Incline Fly 135, Lateral Raise 75, Pendulum Squat 5, Overhead Triceps Extension 55. Corrected the same day for the loose rule: Day 1 bench back-offs 236 x 4-6, Day 2 Lat Pulldown 190. Upper 2: Bench Press-Volume 216 x 6-8 x4, Close Grip Pulldown 180, Iso-Lateral Row 180, Shoulder Press 130, Arsenal Lateral Raise 37.5. Day 2 otherwise unchanged (not done this week).
- **Week of Oct 19 (checked 2026-10-25):** Day 1 only (Tue Oct 20). Day 2 and Upper 2 missed because Bill was sick (stomach bug), so they carry over unchanged. Bench single 246 x 1 at RPE 8 (felt heavy to Bill), back-offs 236 x 6, 5, 5 at RPE 8.5, 9, 9. Incline Chest Press 180 x 10, 9, 8. Incline Fly 135 x 12 x3. Lateral Raise 77.5 x 12, 12, 10. Pendulum Squat 5 x 10 x3. Overhead Triceps Extension 55 x 12 x3.
  - Day 1 routine updated 2026-10-25: single **stays 246** (Bill's call: it felt heavy, RPE 8 is the top of the target), back-offs 237 x 4-6 (loose rule), Incline Fly 140, Overhead Triceps Extension 57.5. Everything else unchanged. Backup in the session scratchpad.
  - Watch: bench back-offs are getting hard (RPE 9 on sets 2 and 3).
  - Confirmed: when Hevy rewrites a routine after a workout, it **keeps the exercise notes and the rep ranges** and only changes weights. Fixed-rep sets (warm-ups, the single) come back from the API as a rep range with no top end; send them back as plain reps.
- **Week of Oct 26 (checked 2026-10-31; last week on the old program):** Day 1 (Tue Oct 27) and Day 2 (Wed Oct 28); no Upper 2.
  - Day 1: Bill raised the single to 250 himself (routine said 246), RPE 8.5, above the 7-8 target. Back-offs 237 x 5, 5, 5 at RPE 8.5, 9.5, 9.5 (harder than last week's 8.5, 9, 9). Bench is near its limit for now. Incline Chest Press 180 x 8, 8, 7 because the flyes were done first (equipment), not a stall. Incline Fly 140 x 12, 12, 11. Lateral Raise 77.5 x 12 x3. Pendulum Squat 5 x 10 x3. Overhead Triceps Extension 57.5 x 12, 12, 11.
  - Day 2: Lat Pulldown 190 x 8, 7, 7, 6, RPE 9.5 to 10 (grinding). Iso-Lateral Low Row 180 x 10, 10, 9, 8. Straight Arm Pulldown 75 x 8 x2 at RPE 10. Rear Delt 97.5 x 12 x3. Bicep Curl (Cable) 42.5 x 12, 12, 10, 10 (4 sets, plan was 3; on purpose, 2 narrow and 2 wide grip). Hip Thrust 150 x 12 x2. Hammer Curl not done.
- **Week of Nov 2 (checked 2026-11-07; first week of the new program):** all 4 days done (Mon Nov 2, Tue Nov 3, Thu Nov 5, Fri Nov 6). Next: week of Nov 9, then the week off (Nov 16).
  - Monday: single 250 @ RPE 8; back-offs 237 x 6, 5, 5 @ 9.5, 9.5, 10; Pendulum Squat 7.5 x 10 x4 (Bill used 2.5 total jumps); Incline Chest Press 180 x 10, 9, 8; Lateral Raise 80 x 12, 12, 10, 10; Overhead Triceps 57.5 x 12, 12, 12, 10.
  - Tuesday: Lat Pulldown 185 x 10, 9, 7, 7 @ RPE 10, 9.5, 10, 10; Low Row 180 x 10 x3; Lying Leg Curl 95 x 10 x4 (50 start was far too light); Rear Delt 100 x 12, 12, 12, 9; Cable Curl 42.5 x 12 x4.
  - Thursday: Bench Volume 217 x 8, 8, 8, 7 @ 9.5 (Bill used 1 lb microplates; set 4 was logged 216 by Hevy's pre-fill, fixed to 217); Close Grip Pulldown 180 x 10, 9, 7 @ ?, 9.5, 10; Iso-Lateral Row 180 x 12, 12, 11 (Bill: this is the Hammer ISO-Lateral High Row; 2 extra sets were pocket taps, deleted from the workout); Hip Thrust 160 x 10 x2; Arsenal Lateral 37.5 x 12, 12, 10, 10; Rope Pushdown 65 x 12 x2 (started at 50); Bayesian Curl 20 x 10 x2.
  - Friday: Leg Press 140 x 10 x2 (instead of Pendulum Squat); Incline Fly 145 x 12 x3; Triceps Extension (Machine, Hammer) 75 x 12, 105 x 10; Seated Dip Machine (Hoist ROC-IT) 205 x 10 x3. Bill didn't like the Hammer triceps machine (no full stretch). Wrist feels great.
  - **Decisions 2026-11-07 (Bill):** Friday keeps Leg Press and the dip machine. Friday triceps machine replaced by Dumbbell Skull Crusher, palms facing (Bill asked about JM Press or skull crushers; Claude said no to JM Press, the suspected tendonitis cause; dumbbell neutral grip is the wrist-friendly skull crusher; any twinge and it's gone). Rope Pushdown stays on Thursday only (Bill asked about moving it all to Friday; Claude: triceps would fall to 4 sets on weeks Friday is skipped). Katana extension offered, Bill didn't like it. Incline Fly 3 sets on Friday. **Both pulldowns hold this week** instead of the loose rule's +5 (set 1 goes to RPE 10 and later sets fall off): stop set 1 with 1-2 reps left, aim for sets closer together.
  - Routines updated in Hevy 2026-11-07 (backup in session scratchpad): Mon Pendulum 10 (note: "Up 2.5 total"), rest hold. Tue Lat Pulldown 185 hold, Low Row 185, Leg Curl 100, Rear Delt 100, Curl 45. Thu Bench 217 x4, Close Grip 180 hold, Iso Row 180 x3 sets, Hip Thrust 170, Arsenal 37.5, Rope 67.5, Bayesian 20. Fri Leg Press 150 (+10 jumps, Claude's pick; tell Bill to say if his leg press steps differ), Fly 150 x3, Seated Dip 205 x 8-12 x3 (+5 jumps), Skull Crusher 20 x 8-12 x2 (+5 jumps). Notes: "stop set 1 with 1-2 reps left" added to both pulldowns; stale "New"/first-day notes removed from Leg Curl, Rope, Bayesian.
  - Watch: bench back-offs RPE 9.5-10 again (week off Nov 16 is well timed).
- **ChatGPT review (2026-11-07).** Bill was still skeptical, so Claude wrote a prompt for ChatGPT (no age or limitations mentioned, judged only on bench and muscle growth). Bill then refined it with ChatGPT himself. New facts from that: Bill's leg goal is some muscle plus strength and mobility for everyday life, not maximum leg growth (so current leg volume is fine). Bill does calf raises on the leg press after each leg press set (10 + 10). Claude's verdict on the review: bench grinding is the real problem (250 single at RPE 8 puts the max near 262, so 237 back-offs are about 90%); pulldowns to the strict rule, RPE limits on bench progression, drop the Thursday 90% floor, deload option A, rep caps fine: all agreed. Weak points: cutting Friday dips (Claude disagrees, triceps only 6 sets without Friday); skull crusher is the weakest Friday lift; moving leg press to Thursday adds work on weeks Friday is skipped (still a good idea, about 8 minutes).
  - **Decided 2026-11-07 (Bill, Claude's pick): Monday back-offs start at 230 after the Nov 16 week off** (from 237, about a 3% cut), then adjust by RPE. Week of Nov 9 stays at 237.
  - **Decided 2026-11-07 (Bill, Claude's pick): Monday back-off progression.** +1 lb when the best set hits 6, no set is below 4, **and every set is RPE 8.5 or lower.** Otherwise hold. (Replaces "hold if any set is RPE 10.")
  - **Decided 2026-11-07 (Bill, Claude's pick): Thursday volume bench starts at 212 after the week off** (from 217, about 92% of Monday's 230). Thursday Nov 12 stays at 217.
  - **Decided 2026-11-07 (Bill, Claude's pick): Thursday bench progresses on its own.** The 90% floor (automatic jump up to 90% of Monday) is gone; the 95% warning stays. All 4 sets at 8 and last set RPE 8.5 or lower: +1 lb. Last set RPE 9.5 or higher: hold. **Two Thursdays in a row with the last set at 9.5 or higher: drop about 5 lb.**
  - **Decided 2026-11-07 (Bill, Claude's pick): both pulldowns move to the strict rule** (every set at 10 before +5). The loose rule now applies only to Monday bench back-offs. The "stop set 1 with 1-2 reps left" notes stay.
  - **Decided 2026-11-07 (Bill, Claude's pick): accessory misses keep the automatic ~10% drop** after two sessions in a row with a set below the range, but SHAZAM shows the reason ("2 misses in a row") so Bill can override before "Send to Hevy".
  - **Decided 2026-11-07 (Bill): Leg Press (2 sets, each followed by 10 calf raises on the leg press) moves from Friday to the end of Thursday,** after hip thrusts. Bill doesn't want Friday too short (not 15 minutes, not 2 hours).
  - **Decided 2026-11-07 (Bill, Claude's pick): Friday adds Reverse Pec Deck 3 x 8-12 and Bayesian Cable Curl 2 x 8-12** (about 40 minutes total). Rear delts 7 and biceps 8 on Friday weeks. Back-to-back biceps (Thu then Fri) accepted: small muscle, low sets. The machine is often taken; Bill prefers it (cleaner form), so the routine keeps Reverse Pec Deck with a note that the cable reverse fly is the stand-in if the machine is busy. (Claude's view: face pulls are slightly worse for rear delts; cable reverse fly is the closest swap.) If Bill uses the cable version, he swaps the exercise in Hevy so the machine's history stays clean.
  - **Decided 2026-11-07 (Bill, Claude's pick): accessory sets aim for RPE 8-9** (1-2 reps left). RPE 10 is allowed now and then on the last set of an isolation exercise.
  - **Decided 2026-11-07 (Bill, Claude's pick): deload option A.** Same sets every week; review fatigue and performance about every 5-6 weeks; deload when performance and recovery call for it, not on a fixed date. A training deload is about half the sets at RPE 6-7. Nov 16 week off counts as one.
  - **Done in Hevy 2026-11-07** (Claude, via the API; backup in the session scratchpad): Thursday gets Leg Press 150 x 6-10 x2 at the end (note: 10 calf raises after each set); Friday loses Leg Press, gains Rear Delt Reverse Fly (Machine) 100 x 8-12 x3 (note: cable reverse fly if taken) and Bayesian Cable Curl 20 x 8-12 x2; both pulldown notes now say "Up 5 when every set hits 10." Bench weights not changed yet: **after the Nov 16 week off, set Monday back-offs to 230 and Thursday to 212, and update the bench notes for the new RPE rules.**
  - **Hevy quirk found:** after a workout with swapped exercises or extra sets, Hevy's "update routine" rewrites the routine's exercises and set counts too, not just weights (Friday got Leg Press, triceps machine and dip; Thursday row got 5 sets). Check routine structure each week.
- **Coaching notes in Hevy (decided 2026-10-18):** short "SHAZAM:" notes go in each exercise's notes field in the Hevy routines, so Bill sees them at the gym. Added now for bench only (Day 1: single at RPE 7-8, don't grind it, then 3 back-off sets; Upper 2: volume day, 1-2 reps in reserve). Notes for every other exercise get written at the post-football audit. To check after the next workout: does Hevy keep routine notes when it rewrites the routine?
- **How targets will reach Hevy once SHAZAM is built (planned):** Bill logs in Hevy as usual. Then he opens SHAZAM on his phone; SHAZAM reads the new workout from Hevy, applies the rules, and writes next targets back into the three "Shazam" routines. Hevy overwrites a routine with what was lifted when a workout is finished, so SHAZAM must run after the workout, not before. Until it's built, Bill asks Claude to update the routines.
  - **Decided 2026-10-11:** SHAZAM shows the new targets first and Bill taps a "Send to Hevy" button to update the routines (no automatic update for now, so typos can be caught). Revisit after a few weeks.

## SHAZAM build plan (decided 2026-11-07)

### Design decisions (Bill, all Claude's recommendation unless noted)
- **Fresh rebuild.** New, smaller app built around Hevy, replacing the old `index.html`. Keeps the plate calculator and the look. The old logging app stays in git history. Same GitHub Pages address, so the home-screen icon keeps working.
- **No saved state: SHAZAM works everything out from Hevy each time it opens.** It reads the recent workouts for each routine and replays the rules to get targets, miss streaks, stalls and "first session after a week off." Nothing to back up, every device agrees, and fixing a typo in Hevy fixes the targets too. The private `shazam-backup` repo is now only for the old StrongSplit files.
- **The program lives in a file in the project** (exercises, sets, rep ranges, weight jumps, rule type, coaching notes). Changes go through Claude: Bill says the change, Claude edits the file and its tests, Bill merges the pull request. No edit screen in the app (can be added later if wanted).
  - One-off changes at the gym (extra set, swapped exercise) need nothing: SHAZAM reads what was logged. A swapped-out exercise counts as not done (target unchanged). "Send to Hevy" puts the routine back to the real plan, which also undoes Hevy's habit of rewriting routine structure after a workout.
- **Review screen: changes only, per routine.** One card per routine done since its last update, listing only what changes and why (for example "Rope Pushdown 67.5 to 70: every set hit 12"). Unchanged exercises hidden behind "show all". One "Send to Hevy" button per routine.
- **Overrides: tap any target to edit it** before sending. The next workout's rules start from what was actually lifted, so an override never confuses SHAZAM later.
- **Progressive overload view: session list plus a chart** (Bill picked the chart). Per exercise, newest first: date, sets (180 x 10, 9, 8), and a marker (more weight, more reps, same, less). Cut-short sessions and first sessions after a week off are flagged so they don't look like a drop. Small chart on top: weight and total reps over time.
- **Released in stages**, each its own pull request.
- **Switch-over: side by side first.** For 1 to 2 weeks after stage 1, SHAZAM shows targets but Bill doesn't send; Claude works them out the usual way and we compare. Once they match, Bill starts tapping Send.

### Technical choices (Claude's defaults; tell Claude to change any)
- Plain HTML and JavaScript, no build step, hosted on GitHub Pages like now.
- The rules live in their own JavaScript file with automated tests (run with Node), separate from the screens. Each approved rule gets tests built from Bill's real workouts (for example: Nov 2 bench back-offs 237 x 6, 5, 5 at RPE 9.5+ means hold).
- Hevy API key: typed once into SHAZAM on each device and saved only in that device's browser. Never in the repo. The phone talks to Hevy directly (allowed, checked 2026-10-04).
- Weights: Hevy stores kg, SHAZAM converts and rounds to clean lb.
- Only the 4 "Shazam" routines are ever touched. Before sending, SHAZAM re-reads the routine so it doesn't overwrite a change made in Hevy in the meantime.

### Stages
1. **Targets and Send to Hevy.** Program file with all 4 routines and every approved rule (accessory strict rule, miss and 10% drop with the reason shown, stall flag, Monday single and loose back-off rule with the RPE 8.5 limit, Thursday bench on its own with the 95% warning and the two-Thursdays drop, strict pulldowns, cut short, first session after a week off, weight lowered partway). Hevy connection, review cards, tap-to-edit, Send. Tests for the rules.
2. **Progressive overload view** (list plus chart) and the **plate calculator** carried over.
3. **Clean-up:** fix issues 3 to 5 below (or drop them if the rebuild removes them), move the public data files to `shazam-backup` and delete them from the public repos.
4. **One-time StrongSplit history import** (Jun 29 to Oct 2), using the warm-up rules in Decisions, into the overload view. Needs `shazam-backup` cloned on the second computer.

### Stage 1 details (decided 2026-11-07, Bill, all Claude's pick)
- **"A week off" = 7 or more days with no workout at all** (any routine). (Was 8; changed 2026-11-29, Bill, Claude's pick, because the real week off, Fri Nov 13 to Sat Nov 21, had only 7 empty days and didn't count.) Skipping one routine while training on other days doesn't count; that routine carries on under the normal rules.
- **SHAZAM reads every workout since the new program started (Mon Nov 2, 2026)** and replays the rules in order. If it ever gets slow, move the start date forward in the program file.
- **Planned resets are dated entries in the program file.** First one: from Nov 16, Monday back-offs 230 and Thursday bench 212. SHAZAM uses it for the first target after that date, shows "planned reset after week off" on the card, then the normal rules take over.

### Stage 1 built (2026-11-07, branch `build/stage-1`)
- **Files:** `program.js` (the 4 routines: Hevy exercise ids, sets, ranges, jumps, rule, notes, start weights, resets), `rules.js` (the rules; no screens, no network), `hevy.js` (Hevy API), `app.js` + `index.html` (screens), `sw.js` (offline helper), `tests/rules.test.js` (30 tests; run `npm test`). Old `tests.mjs` deleted (it tested the old app; fixes issue 3). Old app is in git history.
- **Screens:** Targets (one card per routine: what changes and why, flags, tap a weight to edit, "Show all", Send to Hevy), Plates (plate calculator, brought over now instead of stage 2 so it isn't missing in between), Settings (Hevy API key, saved only on that device).
- **Checked on real data:** the rules applied to the week of Nov 2 reproduce every target Claude set by hand on Nov 7 (all 4 routines "up to date"). With the date set to Nov 16, Monday shows 237 to 230 and Thursday 217 to 212. A test Send to a fake Hevy (local test server, real Hevy untouched) produced exactly the current Thursday routine.
- **New behavior found while testing (Claude's call, tell Claude to change):** if a routine was changed in Hevy *after* its last workout (a Send, Claude by hand, or Bill in the app), SHAZAM keeps Hevy's weights until the next workout, and shows "Changed in Hevy to 70 (SHAZAM's pick: 67.5)". Without this, an edited target would show "needs sending" again right after sending. A planned reset dated after that change still shows.
- **`sw.js` fixed (issue 4):** loads the newest version first (no more stale cache name), and never caches Hevy.
- **Small rule calls Claude made while coding (tell Claude to change any):**
  - Monday single: "+2 to 3 lb" became **+2**.
  - After a week off, the miss count resets, and that session doesn't count toward a stall or the 3-Monday flat rule.
  - Bench sets with no RPE logged: hold (can't confirm 8.5 or less).
  - Extra sets beyond the plan are ignored (the first planned sets are judged).
  - Weight raised partway (too easy at first): judged on the sets at the final weight.
  - The 10% drop rounds to the exercise's weight jump (180 to 160 on a +5 lift; bench 5% rounds to 1 lb).
  - Sending replaces the whole routine with the plan: warm-ups, sets, rep ranges, notes and rest timers from `program.js`.
- **2026-11-07, after merging (PR #14):** Bill added the API key on the phone ("Connected as Bill V"); all 4 routines show up to date. Bill asked about the colored exercise names, so a color key was added under the top card (Bill picked a key over words or no change): green up, black same, red down, blue planned reset. v3.1.
- **Not checkable here:** the offline helper (the browser pane used for testing doesn't allow service workers), and a real Send to Hevy. Both get checked on Bill's phone.
- **How to start using it (after merging):** open SHAZAM on the phone (same address and icon), go to Settings, paste the Hevy API key (Hevy app: Settings, Developer, or the copy in `C:\Users\billv\.hevy\api_key.txt`), tap "Save and test." Then Targets. **Don't tap Send yet**: 1 to 2 weeks side by side first.

### Stage 2 details (decided 2026-11-07, Bill, all Claude's pick)
- **History starts Oct 6** (first Hevy workout), not Nov 2, so the trend shows. A "new program" marker at Nov 2: a dashed line on the charts and a divider in the session list. The first session of each exercise on or after Nov 2 is not judged ("New program started").
- **Dropped exercises** (logged since Oct 6, not in the program now) go in a closed "No longer in the program" section at the bottom, under their Hevy names.
- **List grouped by routine, in gym order.** Rear Delt Reverse Fly and Bayesian Cable Curl show under both days with the same history (the view goes by exercise).
- **Monday bench:** two chart lines, back-offs (solid blue) and the single (dashed orange). The marker is judged on the back-offs. Total reps chart is back-offs only.
- **The marker rule:** compared with the session before. Weight up = better ("More weight"), even if reps drop. Same weight: more total reps = better, fewer = worse, equal = same. Weight down = worse. Reps are compared over the sets both sessions have, so an extra or missing set doesn't count. Not judged (hollow gray): first session, cut short (fewer sets than the plan), first session after a week off (8+ days with no workout), first session of the new program.
- **Total weight moved: not used** (Bill asked; Claude's pick). It makes a weight jump look worse (180 x 10, 9, 8 = 4,860; 185 x 9, 8, 7 = 4,440) and a 10% drop look better.

### Stage 2 built (2026-11-07, branch `build/stage-2`, v3.2)
- **Files:** `progress.js` (history and markers; no screens, no network), `tests/progress.test.js` (15 tests, 45 in all), Progress tab in `app.js` + `index.html`. `rules.js` now shares its "find the bench single" helper. `program.js` has `historyStart: '2026-10-06'`. SHAZAM now reads workouts from Oct 6 (targets still only use Nov 2 on).
- **Screen:** Progress tab between Targets and Plates. List: each exercise with its last session and marker. Tap one: weight chart, total reps chart, tap a dot or bar for that session, then every session newest first with the routine name it was logged under (old ones say "Shazam Day 1" etc.).
- **Checked on Bill's real workouts** (copied from Hevy read-only into a local test server; real Hevy untouched): Monday bench Oct 12 "More reps (14 to 17)", Oct 20 and Oct 27 "More weight", Nov 2 "New program started". Targets screen unchanged (all 4 up to date).
- **Claude's calls while coding (tell Claude to change any):**
  - Before Nov 2 there's no plan to check "cut short" against, so a session with fewer sets than the one before is not judged ("Fewer sets than last time"). Side effect: Straight Arm Pulldown Oct 28 (2 sets, on purpose after the Oct 11 change) shows that label.
  - A session after a cut-short one compares only over the sets both have. Example: Low Row Oct 28 (180 x 10, 10, 9, 8) after Oct 8 (180 x 10, 10, cut short) shows "Same weight and reps (20 over the first 2 sets)".
  - The chart shows the top weight of the session; mixed-weight sessions (raised partway) show the heaviest.
  - The single's dots are always solid (the single is never judged).

### Bug fix v3.2.1 (PR #18) and v3.2.2: Thursday set changes, Send fix (2026-11-14, PR from `fix/send-and-sets`)
- **Bug:** both tabs showed "undefined is not an object (evaluating 'use[short].r')". Cause: Monday Nov 9 Pendulum Squat 10 x 10, 10, 10, then 7.5 x 10. Weight lowered partway AND every set hit the top of the range; the code had no answer for that and crashed.
- **Decided (Bill, Claude's pick):** that case goes **up one jump from the lower weight** (7.5 + 2.5 = 10). Card says "Weight lowered partway, but every set hit 10: up to 10." Test added (46 tests).
- **Side-by-side check, week of Nov 9 (all 4 days):** SHAZAM's targets match Claude's by hand for every exercise. Monday: single 250 hold, back-offs 237 hold (RPE 9-9.5), Pendulum 10, Incline 185, Lateral 80 hold, Overhead Triceps 57.5 hold. Tuesday: Lat Pulldown 185 hold, Low Row 190, Leg Curl 105, Rear Delt 102.5, Curl 45 hold. Thursday: Bench 212 (last set RPE 9.5 two Thursdays in a row; same as the planned reset), Close Grip 180 hold, Iso Row 185, Hip Thrust 190, Arsenal 37.5 hold, Rope 67.5 hold (after the 3-set change below; 70 before it), Bayesian 22.5, Leg Press 170. After the week off, Monday back-offs show the planned 230.
- **Decided 2026-11-14 (Bill): Thursday Leg Press 3 sets (Claude's pick) and Thursday Rope Pushdown 3 sets (Claude suggested keeping 2; Bill chose 3).** Bill did 3 of each on Nov 12 on purpose. Quads now 7 hard sets a week; triceps 12 direct with Friday, 7 without. Thursday is about 8 minutes longer. Hip Thrust was 180 (routine said 170; Bill's raise counts).
  - **Set count changes now count from a date** (`setsBefore` in `program.js`, helper `setsOn` in `rules.js`). Both changes count from Nov 12, so Nov 12 is judged on 3 sets and Nov 5's 2-set Rope Pushdown isn't shown as cut short. Rope Pushdown therefore **holds at 67.5** (set 3 had 8), not 70. Leg Press 170. 48 tests.
  - The Hevy Thursday routine still shows 2 sets of each until the routines are next updated. Bill adds the third set at the gym if needed.
- **Friday Nov 13** (Bill finished it in Hevy on Nov 14): Incline Fly 150 x 12, 11, 10 (holds); Seated Dip 205 x 12 x3 (to 210); Skull Crusher 20 x 12 x2 (to 25); Rear Delt 100 x 12 x3 (to 102.5); Bayesian 20 x 12 x2 (to 22.5). SHAZAM matches Claude by hand.
- **Done in Hevy 2026-11-14** (Claude, with SHAZAM's own code, targets as of Nov 16; backup `routines_backup_2026-11-14.json` in the session scratchpad; all 4 routines re-read and match the plan). Monday: single 250, back-offs **230** (planned reset), Pendulum 10, Incline 185, Lateral 80, Overhead 57.5. Tuesday: Lat Pulldown 185, Low Row 190, Leg Curl 105, Rear Delt 102.5, Curl 45. Thursday: Bench **212** (planned reset), Close Grip 180, Iso Row 185, Hip Thrust 190, Arsenal 37.5, Rope 67.5 x3, Bayesian 22.5, Leg Press 170 x3. Friday: Fly 150, Dip 210, Skull Crusher 25, Rear Delt 102.5, Bayesian 22.5.
  - Kept Bill's own Hevy edits by copying them into `program.js`: Monday Pendulum Squat rest 3 minutes; Rope Pushdown note "Using V Bar. Not rope."
  - Bench notes now carry the new rules (Monday: back-offs up 1 when the best set hits 6 and every set is RPE 8.5 or less; Thursday: last set RPE 9.5+ two Thursdays in a row, down 5). This finishes the "after the week off" bench step.
  - **Bug found and fixed:** Hevy now rejects `rep_range: null` (error 400, nothing written). Send would have failed on the phone for Monday. Fixed in `buildRoutineBody` (rep_range left out on fixed-rep sets).
- **Week of Nov 16: no training (work offsite; the planned week off).** The first session of each routine after it holds weights.

### Week of Nov 23 checked, v3.2.3 (2026-11-29, PR from `fix/week-off-7-days`)
- **Workouts:** Monday (done Sat Nov 21), Tuesday (Mon Nov 23), Thursday (Wed Nov 25). No Friday (Thanksgiving week).
  - Monday: single 250 @ 8; back-offs 230 x 6, 6, 5 (RPE only on set 3: 9); Pendulum 10 x 10, 10, 10, 8 @ 9; Incline 185 x 8 x3; Lateral 80 x 12, 12, 12, 11; Overhead Triceps 57.5 x 12, 12, 10, 8.
  - Tuesday: Lat Pulldown 185 x 6, 6, 7, 7, 6 (5 sets; plan is 4; RPE 8 to 10); Low Row 190 x 8 x3; Leg Curl 105 x 10, 10, 10, 8; Rear Delt 102.5 x 12, 12, 12, 10; Curl 45 x 12, 12, 12, 10.
  - Thursday: Bench 212 x 8 x4 (no RPE logged); Close Grip 180 x 10, 10, 9; Iso Row 185 x 12, 11, 10; Hip Thrust 190 x 10 x2; Arsenal 40 x 12, 12, 10, 10 (Bill raised it from 37.5); Rope 67.5 x 12 x3; Bayesian 22.5 x 12, 10; Leg Press 170 x 10 x3.
- **Bug found:** the week off didn't count (7 empty days, the rule said 8). SHAZAM raised Hip Thrust to 200, Rope to 70 and Leg Press to 180, and flagged Overhead Triceps and Lat Pulldown as stalled. **Fixed (Bill): a week off is now 7+ empty days.** Now every routine's first session after the break holds and isn't counted. The only other long gap since Oct 6 is the sick week (Oct 20 to 27, 6 empty days), still normal. 49 tests.
- **Targets now (all hold, nothing to send for Mon, Tue, Thu):** match Claude's by hand. Friday's next session is also its first after the break, so it will hold too. The Friday "up" picks shown (Dip 210, Skull Crusher 25, Rear Delt 102.5, Bayesian 22.5) are already in Hevy from Nov 14.
- Hevy's Tuesday routine now has 5 Lat Pulldown sets (Hevy copied the workout). SHAZAM shows that as a structure difference; Send puts it back to 4.
- Reminder for Bill: log RPE on the last Thursday bench set, or Thursday bench can never go up (no RPE = hold).
- **2026-11-29 (after merging PR #21):** Bill checked the phone: header says v3.2.3. Bill added RPE 8 to the last Nov 25 Thursday bench set in Hevy (Claude confirmed it through the API). Thursday bench still holds at 212 (first session after the week off), but from Dec 3 the normal rule applies: 4 x 8 with the last set RPE 8.5 or less goes to 213.
- **Week of Dec 7: no training (Bill, 2026-11-29).** A week off, like Nov 16. Nothing to change in Hevy. As long as there are 7+ empty days, the first session of each routine after it holds and isn't counted. This week off counts as the next deload.

### Week of Nov 30 checked, Dec 7 week off, v3.3 (2026-12-12, PR from `build/v3.3`)
- **Workouts:** Monday (Nov 30), Tuesday (Dec 1), Thursday (Dec 2), Friday (Sat Dec 5). Nothing since Dec 5, so the Dec 7 week off has 7+ empty days once Bill trains Dec 13 or later.
  - Monday: single 251 @ 8; back-offs 231 x 5, 5, 5 @ 9, then 231 x 3 @ 9; Pendulum 10 x 10, 10, 10, 9; Incline 185 x 10, 8, 8; Lateral 80 x 12 x4; Overhead Triceps 57.5 x 12, 12, 11, 9.
  - Tuesday (Bill's new layout): Lat Pulldown 185 x 7, 7, 7, 7, 6 (RPE 8 to 10); Low Row 190 x 9, 8, 8; Seated Leg Curl 120 x 12, then 130 x 12 x3; Hip Thrust 190 x 10, 8; Leg Press 180 x 9, 9, 170 x 9; Curl 45 x 12 x4. No Rear Delt.
  - Thursday: Bench 213 x 8, 8, 6, 6; Close Grip 180 x 10 x3; Iso Row 185 x 12, 12, 11; Arsenal 40 x 12, 12, 11, 10; Pushdown 67.5 x 12 x3; Bayesian 25 x 12 x2.
  - Friday (first Friday after the Nov 16 week off, so everything holds): Fly 150 x 12, 12, 11; Dip 210 x 12, 12, 11; Rear Delt 105 x 12, 11, 10; Skull Crusher 25 x 12 x3; Bayesian 25 x 10, 9.
- **Side by side done:** SHAZAM matched Claude by hand every week from Nov 9 to Dec 5. **Bill starts tapping Send with v3.3** (decided 2026-12-12).
- Bill asked why Thursday bench and Rope Pushdown didn't go up for Dec 2: Nov 25 was Thursday's first session after the week off, so it held by the rules. Dec 2 counted: Pushdown to 70, bench holds 213.
- **Monday bench log fixed:** Bill lifted 231 on Nov 30 (raised it himself, for a sense of progress), but Hevy saved 230 (pre-fill). Claude changed all 4 back-off sets to 231 in Hevy (backup in the session scratchpad). He also changed the Monday routine to 231 on Dec 2. Rules: best set 5, so back-offs **hold at 231**. Claude's view: 1 lb didn't cost the rep, and one 5 instead of 6 isn't a trend.
- **Decisions (Bill, 2026-12-12):**
  - **Tuesday/Thursday reshuffle** (Bill's idea: Thursday was too long, Tuesday has more time). Hip Thrust and Leg Press move to Tuesday. Tuesday order (Bill): Lat Pulldown, Low Row, Hip Thrust, Leg Press, Rear Delt, Seated Leg Curl, Cable Curl. Thursday: Bench Volume, Close Grip, Iso Row, Arsenal Lateral, Triceps Pushdown, Bayesian. Claude's caution: quads Monday (Pendulum) then Tuesday (Leg Press); watch Leg Press, and swap days for the two if it keeps stalling.
  - **Seated Leg Curl replaces Lying Leg Curl** (Claude: seated is the better hamstring exercise). 4 x 6-10, +5, starts at **140** (Dec 1 was 130 x 12).
  - **Rear Delt stays on Tuesday.** The Hammer machine often has a line. **Hoist rear delt machine is the official first backup**, logged as its own custom Hevy exercise "Rear Delt Fly (Hoist)" (created 2026-12-12). Cable reverse fly second. SHAZAM doesn't set Hoist weights (yet); the Progress tab lists it under "Backup machines".
  - **Shared progressions: Rear Delt (Tue + Fri) and Bayesian Curl (Thu + Fri).** One chain per exercise: each session builds on the last one, whichever day. Side effect: Bayesian is 25 now (Friday's 25 x 10, 9 came after Thursday's 25 x 12, 12).
  - **Rope Pushdown is now Hevy's built-in "Triceps Pushdown"** (Bill uses the V-bar). Claude moved the 4 past sessions (Nov 5, 12, 25, Dec 2) to it in Hevy (backup in the session scratchpad).
  - **Lat Pulldown drops to 170** (planned reset dated Dec 12) and rebuilds to 10s. Stalled at 185 since Nov 3, sets of 6-7. Stick to 4 sets, not 5.
  - **Overhead Triceps stays 57.5** despite the stall flag (sets 1 and 2 hit 12; only 3 and 4 fade). Look again in early January if still short.
  - **Bench goal stays "bigger bench"** while Bill loses weight. Bill: "A failure is a failure. I won't change the bar." (Context: Bill is on Zepbound, eating less, losing weight on purpose. Claude: protect muscle with heavy lifting and enough protein; ask his doctor or a dietitian for a protein number. Bench is mostly holding: single 246 to 251 since Oct.)
- **v3.3 built (Claude's calls, tell Claude to change any):**
  - Rules track one progression per exercise, not per routine. An exercise logged on another Shazam day is judged by that day's plan, or its home plan if that day doesn't have it (so Hip Thrust and Leg Press keep their Thursday history).
  - **"Changed in Hevy" fix:** a Hevy weight is only kept if it differs from what was lifted in that routine's last workout (or the exercise wasn't done). Found because Bill's Dec 2 bench edit hid SHAZAM's Lateral Raise 80 to 82.5.
  - A card's "Last:" line names the other day when the last session was on another routine (e.g. "Last: Dec 5 (Shazam Friday)").
  - 56 tests.
- **After merging:** open SHAZAM on the phone (header says v3.3), check each card, then tap Send for all 4 routines. Expected: Monday Lateral 82.5; Tuesday new layout with Lat Pulldown 170, Hip Thrust 190, Leg Press 170, Rear Delt 105, Seated Leg Curl 140, Curl 47.5; Thursday Close Grip 185, Triceps Pushdown 70 (Hip Thrust and Leg Press gone); Friday Rear Delt note. Then Claude reads Hevy back to confirm.

### First real Send, v3.3.1 (2026-12-12, PR from `fix/v3.3.1-notes`)
- **Bill tapped Send for all 4 routines (v3.3).** Claude read Hevy back: every weight, set count and the new Tuesday/Thursday layout match. Copy saved in the session scratchpad (`routines_after_send_2026-12-12.json`).
- **Decided (Bill): keep one Send button per routine**, no "Send all" button (so each day gets checked before it changes).
- **Decided (Bill):** Hip Thrust rest timer 0 to 2 minutes. Skull Crusher stays 2 sets (Bill did 3 on Dec 5; the third isn't judged). Skull Crusher note: "New" and first-day lines removed.
- v3.3.1 changes only `program.js` (plus the version). **After merging:** phone header says v3.3.1; Tuesday and Friday show "Needs sending" (rest timer / note differ). Tap Send on both.

### Future idea: bodyweight from the Hume scale (Bill, 2026-12-12; parked)
- Bill weighs himself on a Hume scale. No public Hume API found. Hume's app syncs to Apple Health (body weight at least; body fat and muscle mass unclear). SHAZAM is a web page and can't read Apple Health, so it would need an Apple Shortcut or typing it in.

### Weekly summary (decided 2026-12-12, Bill, Claude's pick)
- **Claude writes it in chat**, not built into SHAZAM (for now). Bill starts a session and says "weekly summary"; Claude reads Hevy and writes it. Try for 2 to 3 weeks; if Bill reads it every week, build it into SHAZAM through Anthropic's API (option 2 below) using the format that worked.
- **Weekly only**, before the first workout of the week. No per-day notes (would need a chat each gym day).
- **Format:** (1) Last week: up, held, stalled, with reasons. (2) This week's focus: 1 or 2 big things. (3) Day by day: one line per routine. (4) Watch list. Short, readable on the phone.
- **Week tab in SHAZAM (v3.4, decided 2026-12-12, Bill):** Bill reads the summary on his phone. Tabs: Targets, Week, Progress, Plates, Settings (Week after Targets; the app still opens on Targets). Latest week on top, older weeks below under "Earlier weeks", tap to open.
  - **How a new week gets there:** Claude adds it to the top of `summaries.js` (newest first), runs `npm test` (checks dates and layout), opens a PR; Bill merges.
  - **The repo is public (Bill chose public, 2026-12-12):** summaries carry training only. No weight loss, medication or other health details beyond training cues (the wrist is OK). The existing Zepbound note in NOTES.md stays (Bill, 2026-12-12: doesn't mind it being public); just don't add health details to new files.
  - Local preview: `.claude/launch.json` runs `python -m http.server 8123`.
- **First one written 2026-12-12** for the week of Dec 14 (reviewed Nov 30 to Dec 5). Focus: clean return after the week off (everything holds), and the new Tuesday with Lat Pulldown rebuilding at 170.
- Also 2026-12-12: v3.3.1 merged (PR #24); Bill sent Tuesday and Friday, Claude confirmed in Hevy (Hip Thrust rest 120, new Skull Crusher note). The first try didn't send because the phone was still on v3.3: **after merging, check the header shows the new version before tapping Send.**

### Future idea: written coaching summary (Bill, 2026-11-07; replaced by "Weekly summary" above)
- Every workout day: a short note per session. What went well last time, what didn't, what to focus on today.
- First workout of the week: also a review of last week and a big-picture focus for the week ahead.
- To decide later: written by SHAZAM from fixed rules (free, predictable, sounds like a checklist) or by an AI such as Claude through Anthropic's API (reads like a coach, small cost per use, needs an API key kept safe; a phone web page can't hide a key by itself, so it needs extra setup).

### Sick after the business trip, v3.5 recovery window (2026-12-27, PR from `build/v3.5-recovery-window`)
- **What happened (Bill, 2026-12-27):** Bill got sick after a business trip. One workout before he got sick (Mon Dec 14), then two the first week back (Mon Dec 21, Tue Dec 22), still very tired. No Thursday or Friday since Dec 5. Bill has been on Zepbound about 6 weeks (since mid-November). Workouts felt "exceedingly bad"; not sure if the illness or the weight loss.
- **What Hevy shows:**
  - Dec 14 Monday: single 251 @ 9; back-offs 231 x 3, 3, 2 (was 231 x 5); Pendulum 10 x 10, 9, 8, 8; Incline 185 x 8, 7, 7; Lateral 82.5 x 11, 10, 10, 10; Overhead Triceps 57.5 x 12, 12, 12, 10.
  - Dec 21 Monday: single 245 @ 8.5; Bill dropped the back-offs to 205 himself, 205 x 5 x5 @ 8 to 9; Pendulum 10 x 7 x3; Incline 180 x 7, 6, 6; Lateral 82.5 x 11, 11, 9, 8; Overhead Triceps 55 x 12, 10, 10, 10.
  - Dec 22 Tuesday: Lat Pulldown 170 x 7 x4; Low Row 180 x 8 x3; Hip Thrust 180 x 10, 8; Leg Press 180 x 8 x3; Rear Delt 105 x 12, 12, 10, 10; Seated Leg Curl 130 x 10, then 150 x 10 x3; Curl 47.5 x 8 x4.
- **Claude's read:** the heavy single barely moved (251 to 245); stamina is what dropped (sets of 5 to 12, reps fading across sets). Typical after illness and in a calorie deficit. Probably both the illness and Zepbound; can't separate them. Red flags after being sick (chest pain, racing or irregular heartbeat, short of breath out of proportion): stop and call the doctor. Protein matters more now; get a number from the doctor or a dietitian.
- **Decided (Bill, Claude's pick, option A):** the sick weeks don't count. Targets stay at the pre-illness numbers, Bill lifts what he can, nothing counts toward stalls, misses or drops. Turned down: B (reset lower from the Dec 21 numbers) and C (let the rules run, which would lower weights from sick sessions).
  - **End point:** normal rules return once a session gets close to the pre-illness numbers, or after 2 weeks (Jan 10), whichever comes first. **If Bill is still well short by Jan 10, that points to Zepbound being the bigger factor: switch to B** (reset lower and rebuild).
- **Decided (Bill): built into SHAZAM, not done by hand.** `program.js` has a new `recovery` list: `{ from: '2026-12-15', to: '2027-01-10', reason: 'Recovery' }` (label just says "Recovery"; the repo is public, so no health details. Bill, 2026-12-27: say "sick", not the illness name). To end it early, change `to` (Claude, through a PR).
- **v3.5 built (Claude's calls, tell Claude to change any):**
  - A session inside the window: target, single, streaks and history stay as they were. The card says "Recovery (Dec 15 to Jan 10): not judged, target stays", and "Last:" still shows what was lifted. Planned resets still apply.
  - Progress tab: sessions in the window show "Not judged: Recovery (Dec 15 to Jan 10)" (hollow dot). The first session after the window is compared with the last one before it.
  - A week off that ends inside the window is covered by the window, so the first session after the window is judged normally (no extra hold).
  - Dec 14 stays outside the window. Checked on the real data: starting the window Dec 14 gives the same targets.
  - Side effect: Seated Leg Curl stays 140 and Leg Press 170, even though Bill did 150 x 10 and 180 x 8 on Dec 22. Fine by the rule ("targets stay"); they catch up after Jan 10.
  - 61 tests (3 new; 2 old shared-progression tests now use a copy of the program with no window, because their made-up dates fall inside it).
- **Targets with v3.5 (real data, 2026-12-27):** Monday single 251, back-offs 231, Incline 185, Overhead Triceps 57.5, Lateral 82.5, Pendulum 10. Tuesday Lat Pulldown 170, Low Row 190, Hip Thrust 190, Leg Press 170, Rear Delt 105, Seated Leg Curl 140, Curl 47.5. Thursday and Friday unchanged (not done since Dec 5). Without the window it would have been back-offs 205, single 245, Incline 180, Overhead Triceps 55, Low Row 180, Hip Thrust 180.
- **After merging:** phone header says v3.5. Monday and Tuesday show "Needs sending". Tap Send on both (Hevy has the Dec 21 and 22 numbers in them now). Then tell Claude so it can read Hevy back.
- **Week of Dec 28:** lift what you can; numbers under the targets are expected and don't count. Claude checks after each week whether a session got close to the old numbers (end the window early) and decides with Bill on Jan 10 whether to switch to B.

## Issues found
1. **Workout data is in public repos.** Anyone can see it. Can't just make the repos private: free GitHub Pages hosting needs public repos. Fix: have the app sync to the private `shazam-backup` repo instead.
2. **`shazam-backup` is empty** (`{}`), so it isn't actually backing anything up.
3. All 43 tests pass, but `tests.mjs` line 228 uses `.pathname`, which breaks on Windows. Fix with `fileURLToPath` in the first build.
4. `sw.js` cache name is still `shazam-v2.2` while the app is v2.6, so phones may keep old versions.
5. The app falls back to the public `shazam` repo for backups if no repo is set. Until fixed, don't press "Back up now" in SHAZAM.

## Decisions
- 2026-09-24: Data: **StrongSplit is the accurate record** (for Jun 29 to Oct 2; Hevy from Oct 6 on). SHAZAM's data is off because exercises were swapped for equipment availability and a wrist issue (tendonitis; see "Changes since the original SHAZAM program"), and new machines were tried (e.g. Pendulum Squat, first logged Sept 22).
- 2026-09-24: Public data files: once the private `shazam-backup` repo holds a verified copy, delete `shazam_data.json` from the public `shazam` repo and `iron300_data.json` + `legs_data.json` from the public `iron300` repo. Don't rewrite git history.
- 2026-09-24: **SHAZAM's role: prescription engine.** (Replaced 2026-10-11: Bill logs in Hevy and SHAZAM uses the Hevy API; the StrongSplit export, Shortcut and routine import below are no longer the plan.) Bill logs only in StrongSplit. After a workout: Export in StrongSplit, then an Apple Shortcut ("Send to SHAZAM") uploads the CSV to the private `shazam-backup` repo; SHAZAM imports it on open and computes next targets. SHAZAM's own logging screens get retired or simplified. StrongSplit has no API/auto-export (checked 2026-09-24); its Shortcut actions only start routines and read recovery scores.
  - Bonus to test: StrongSplit routine import. The routines CSV (`routine,exercise,set_index,set_type,weight_lb,reps,rest_s,rpe`) carries per-set targets, so SHAZAM could generate "Shazam ..." routines with next targets filled in. Only touch routines named "Shazam ...".
  - StrongSplit appears to overwrite routines with the last-performed numbers.
  - Import caveat: every set is marked `working`, including warm-ups, and warm-up RPEs are unreliable. The importer needs a warm-up rule.
- 2026-09-24: **Must-have feature: progressive overload view.** Bill wants to see, per exercise, each session compared to the last: more weight, more reps, same, or less. StrongSplit's chart only shows an estimated 1RM, which hides what changed. Prototype on real data worked well (e.g. Hammer Incline 140x6 to 175x10/9/8 Jun to Sep). Must also flag dropped sets/short sessions so they don't count as progress (e.g. Aug 25 lat pulldown, 2 of 4 sets, was a work emergency, not a stall).
- 2026-09-24: **Legs: Pendulum Squat replaces Hack Squat** (Bill wants best bang for the buck, not attached to a specific exercise; pendulum was the research pick). Both machines are heavy with no plates added yet, so blank weight in StrongSplit means "machine only, 0 added". SHAZAM should track added plates (0, 5, 10...) and progress reps first, then plates.
- 2026-09-24: **Leg work is spread out: one leg exercise per training day**, not a dedicated leg day. This is what made 3 days/week possible. The 60-minute cap isn't strict; sessions ran over and that was fine.
- 2026-09-24: **Leg exercise per day:** Day A (heavy bench) Pendulum Squat (quads); Day B (pull) Lying Leg Curl (hamstrings, currently missing from StrongSplit); Day C (volume bench) Hip Thrust (glutes, moves from Day B).
- 2026-09-24: Hammer Strength Shoulder Press (machine) is on the third day (StrongSplit "Shazam Upper 2"), matching the brief's Day C.
- 2026-09-24: Deploy workflow: Claude pushes changes to a branch and opens a pull request; Bill reviews and merges on GitHub. No more manual web uploads.
- 2026-09-27: NOTES.md is now committed to the repo so plans sync between Bill's two computers. Routine: `git pull` before starting, merge the PR before switching computers.
- 2026-10-11: **Hevy is the logging app. StrongSplit is retired.** Old StrongSplit exports are imported once for history.
- 2026-10-11: **Warm-up rules for the one-time StrongSplit history import:** (1) Day 1 bench: every set before the heavy single is a warm-up. (2) Everything else: in each session, find the weight used for the most sets; any set more than 15% lighter is a warm-up. Claude runs the rules on the data and shows Bill odd-looking sessions before anything is saved. Hevy marks warm-ups itself, so this is history only.
- 2026-10-11: **SHAZAM ignores day order.** Bill moves days, skips exercises and sometimes does two routines back to back in football season and Q4. Each Hevy routine keeps its own targets and only gets new ones when that routine is done. Skipped exercises are ignored. No "next day" in SHAZAM. The one link: Upper 2 bench is kept between 90% and 95% of Day 1's working weight (changed 2026-10-18).
- 2026-10-11: **SHAZAM's logging screens are retired.** SHAZAM keeps three jobs: next targets with the "Send to Hevy" button, the progressive overload view, and the plate calculator (it knows Bill's microplates). Old code stays in git history if logging is ever needed again (e.g. Hevy drops its API).
- 2026-09-27: The old idea of combining SHAZAM and IRON 300 into one app is dropped. IRON 300's only remaining task is deleting its public data files.

## Open questions for Bill
- Next (2026-12-27): merge the v3.5 PR, check the phone says v3.5, tap Send on Monday and Tuesday. Recovery window until Jan 10: lift what you can. After each week, Claude checks whether a session got close to the pre-illness numbers. Jan 10: if still well short, switch to B (reset lower). Weekly summaries: none written for Dec 21 or Dec 28 yet (Bill was sick). Overhead Triceps "look again early January" waits until after the window.
- Next (2026-12-12, later): v3.3.1 done and sent. Week of Dec 14 summary already written and on the new Week tab (v3.4: merge, check the header says v3.4, open Week). Next session: before the first workout of the week of Dec 21, say "weekly summary". After the first workouts following the Dec 7 week off, Claude checks that each routine's first session held. Watch Leg Press on Tuesday. Overhead Triceps: look again early January.
- Next (2026-12-12): merge the v3.3 PR, check the phone shows v3.3, tap Send for all 4 routines, then tell Claude so it can read Hevy back. First session of each routine after the Dec 7 week off holds. Watch Leg Press on Tuesday (quads the day after Pendulum). Overhead Triceps: look again early January.
- Next (2026-11-29, updated): v3.2.3 merged and checked on the phone. Dec 7 week is a week off (answered). After the week of Nov 30, check targets side by side again (first week with normal rules after the break). That makes about 2 weeks of side by side, so decide then whether Bill starts tapping Send. After the Dec 7 week off, check that the first session of each routine holds (second real test of the 7-day rule).
- Earlier (2026-11-14): v3.2.2 merged (PR #19) and checked on the phone (header says v3.2.2). Week of Nov 16 is off. After the first workouts of the week of Nov 23, check the targets side by side again (first session of each routine holds weights after the week off).
- Earlier (2026-11-07): stage 2 built (PR open). Bill: merge, open the Progress tab on the phone, look at Monday bench. Review Claude's calls in "Stage 2 built" and the "small rule calls" in "Stage 1 built" (not reviewed yet). Don't Send yet. Then side by side for 1 to 2 weeks: after each workout Claude works out targets by hand as usual and compares with SHAZAM. Early December: ask Bill about the Dec 7 week. (Deload approach: A, decided 2026-11-07.)

## Next steps
- [x] Install Node.js and GitHub CLI on the second computer (2026-09-27)
- [x] Back up current SHAZAM phone data (2026-09-27, CSV export)
- [x] Commit NOTES.md to GitHub so both computers have it (2026-09-27)
- [x] Answer the open questions above (2026-10-11)
- [x] Switch logging to Hevy, set up routines, agree on progression rules (2026-10-11)
- [x] Fix Oct 6 Incline Fly sets 2 and 3 to 135 in Hevy (Claude, 2026-10-18)
- [x] Claude: after next workout, check Hevy kept the bench notes in the routines (kept, 2026-10-25)
- [x] Post-football program worked out (2026-10-25; see "Post-football program")
- [x] Bill: approve or change the proposed progression rules (all four approved 2026-10-31)
- [x] Football ended: starting weights set, 4 Hevy routines built (2026-10-31)
- [x] Bill: check the 4 new routines in the Hevy app (all four there, Friday fly note shows, 2026-10-31)
- [x] Write SHAZAM coaching notes for every exercise, with machine settings (in Hevy 2026-10-31)
- [x] Leg exercises changed to 6-10 reps in Hevy (2026-10-31)
- [x] Volume review (Dr. Mike lens): extra sets for triceps, delts, biceps, legs in Hevy (2026-10-31)
- [x] Deloads for now: Nov 16 week off is the deload; Dec 7 week to be decided in early December (2026-10-31)
- [x] Deload approach: option A (2026-11-07)
- [x] Thursday bench rep range: stays 6-8 (2026-10-31)
- [x] Until SHAZAM is built: after each workout, Claude updates the Hevy routines by the rules (ends with v3.3: Bill sends)
- [x] After the Nov 16 week off: Monday back-offs 230, Thursday bench 212, bench notes updated for the new RPE rules (in Hevy 2026-11-14)
- [ ] Clone `shazam-backup` on the second computer; put the StrongSplit exports and `shazam_export.csv` in it
- [x] Write the detailed build plan (2026-11-07; see "SHAZAM build plan")
- [x] Build stage 1: targets and Send to Hevy (2026-11-07, PR from `build/stage-1`)
- [x] Side by side: SHAZAM's targets vs Claude's by hand (matched Nov 9 to Dec 5; Bill starts tapping Send with v3.3, 2026-12-12)
- [x] Bill: tap Send for all 4 routines after merging v3.3; Claude confirms in Hevy (all match, 2026-12-12)
- [x] Bill: after merging v3.3.1, tap Send on Tuesday and Friday (confirmed in Hevy 2026-12-12)
- [ ] Weekly summary in chat, each week before the first workout, added to `summaries.js` for the Week tab (started 2026-12-12; review after 2 to 3 weeks)
- [x] Week tab in SHAZAM (v3.4, 2026-12-12)
- [ ] Check on the phone: Week tab shows the Dec 14 summary (after merging v3.4)
- [x] Check on the phone: API key saves, targets load (2026-11-07)
- [ ] Check on the phone: app opens offline
- [x] Build stage 2: progressive overload view (list plus chart) (2026-11-07, PR from `build/stage-2`)
- [ ] Check on the phone: Progress tab looks right
- [ ] Later: build the weekly summary into SHAZAM, if the chat version proves useful (see "Weekly summary")
- [ ] Build stage 3: clean-up (issues 3 to 5, public data files)
- [ ] Build stage 4: one-time StrongSplit history import
- [ ] Once `shazam-backup` has a verified copy, delete the public data files

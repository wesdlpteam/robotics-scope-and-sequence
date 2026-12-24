# Run log

## 2026-12-17

| Task | Who | Model / effort | Checked | Notes |
|---|---|---|---|---|
| Design, content, build of the whole guide | Claude (lead) | Opus 5.5 | Headless Chrome at 1920 to 360 wide, all eight sims played lose and win, print to A4 | Requested as a Claude build, not Codex |
| Robot words over robot photos on home panels | Claude | Opus 5.5 | Gap between text and robot measured on every panel at 1100, 1366, 1920 | Robot now shrinks to fit below its words |
| Fold CoDrone EDU into Years 5 and 6 | Claude | Opus 5.5 | #y5/drone and #y6/drone render, #y7 redirects, units planner lanes, sims replayed | Was a standalone "5+6" year |
| Code review | Codex | gpt-6.3-astra / medium, read-only | 7 findings, all confirmed and fixed | Campus picker sync, drone false win, scroll to top, focus after jump, clipped names, BOLT hint, Year 6 sliders during a run |
| Design finish review | Impeccable finish reviewer | Sonnet | 8 findings: 6 fixed, 1 already fixed, 1 declined | Declined: a "point at a year to open it" hint, because pointing already opens the panel and extra text risks sitting over robots again |
| Final verify (layout, interaction and contrast, wording and links, print) | 4 verifier agents in a workflow | Sonnet / high, read-only | 33 findings, Claude re-measured each | Fixed: pin labels kept on screen at every size, focus rings on dark panels and code blocks, same-page links, tap targets, Cafe label contrast, sub nav and skills table at small laptop sizes, print (skills table, campus line, curriculum pairs, CoDrone flow, light covers), 9 wording fixes. Left: "plus CoDrone EDU" wording on Years 5 and 6 (accurate, campus note explains) |
| Fix check | Claude | Opus 5.5 | Labels and overlaps at 7 sizes, page width at 6 sizes x 8 pages, all sims, print page counts (Prep to Year 4: 4 pages, Years 5 and 6: 6) | |

## 2026-12-22 (branch `lesson-plans`)

| Task | Who | Model / effort | Checked | Notes |
|---|---|---|---|---|
| 48 full lesson plans, lesson pages, board with timer, "taught" ticks, "One trip, seven ways to say it" on home | Claude (lead) | Opus 5.6 | Every plan adds to 45 minutes. All 285 board slides at 8 screen sizes, no text on a robot, nothing cut off. Overlaps compared with the live version at 8 sizes: none new. Contrast on all new parts. Timer, ticks, keys, bad links, blocked and broken storage, reduced motion. All 48 plans print on one A4 page | Look and identity kept |
| Code and content review | Codex | gpt-6.3-astra / medium, read-only | 13 findings, all accepted and fixed, each fix retested | Safety list now on every flying lesson, emergency stop taught in Ground school, blindfold-style demo in Year 3 lesson 5 replaced, Year 3 code on home now checks for obstacles inside the loop, timer after laptop sleep, two open tabs, screen reader names |
| CoDrone EDU stop procedure | web-fetch helper | read-only | Maker page for the JROTC edition only | Buttons for the school's model not confirmed, so the plan sends teachers to the controller guide |

## 2026-12-23 (branch `units-and-lego`, includes `research-wording`)

| Task | Who | Model / effort | Checked | Notes |
|---|---|---|---|---|
| "Units that fit, and why" page and year sections | Claude (lead) | Opus 5.6 | 1440, 1024, 768 and 390 wide, all campuses: no sideways scroll, nothing cut off, no errors | Replaces the planned lesson maker. Starting point was its AI run on every unit, then rewritten by Claude. 19 forced matches moved to "Leave the robot out". Drone map ideas replaced |
| LEGO's 30 lessons as the main Year 5 course | Claude (lead) | Opus 5.6 | Names, goals, lengths and links read on LEGO's Teacher Portal | Three of our lessons that repeated LEGO's removed, three kept as extras. The eight-lesson short path is ours, not LEGO's |
| Code and content review | Codex | gpt-6.3-astra / medium, read-only | 10 findings, all accepted and fixed, retested | Old Year 5 links and ticks carry over, partial fits say so, bridge test repeats after the fix |
| Print | Claude (lead) | Opus 5.6 | Units page 5 A4 pages, Year 5 8 pages, one lesson 1 page | Units page first hung the browser when printed. Fixed with a simpler print layout |
| Three more units made public | Claude (lead) | Opus 5.6 | Laptop and phone sizes, both campuses | User said yes on 2026-12-23. Elsternwick Prep (no term in the 2026 programme) and Year 3, Glen Waverley Year 3. 48 units are now public |
| Terms and year calendar removed, units only | Claude (lead) | Opus 5.6 | Four sizes, all campuses, print | User decision: the 2027 timetable may differ |

## 2026-12-24 (branch `skill-videos`)

| Task | Who | Model / effort | Checked | Notes |
|---|---|---|---|---|
| Five short skill films on the Skills map | Claude (lead), pictures by Codex | Opus 5.6 | Codex watched and listened to all five and called each ready for teachers (8 to 9.5 out of 10). Small fixes followed. Final versions then viewed by Claude at one frame a second, sound levels measured | Codex has not seen the last small fixes. Every film opens and closes with a card naming the skill. Films sit in `videos/`, covers in `build/img/film-*.webp` |
| Player: captions, "Read the words", fallback to the live page | Claude (lead) | Opus 5.6 | Laptop, tablet and phone sizes, reduced motion, print, missing film | Codex read-only review found 5 small faults, all fixed |
| Year 5 and Year 6 "Work with people" lines reworded | Claude (lead) | Opus 5.6 | Same meaning as the film | "Who a machine might get wrong" confused a reader, so it now says who they forgot to show it |
| Published to the live page | Claude (lead) | Opus 5.6 | Live page matches the build, all five films complete. Played on the live page at laptop, tablet and phone sizes | User said yes on 2026-12-24. Clicking quickly between skills could hold up the next film for 15 seconds |
| Fix for that 15 second wait | Claude (lead) | Opus 5.6 | Old and new player compared on the live films: old one stalled in both runs, new one in none of three. Full player test passes at three sizes | A film taken off the page now lets go of its connection |
| New music on all five films | Claude (lead), track from ElevenLabs Music | Opus 5.6 | Picture unchanged, voice in time, even loudness, player test at three sizes. Codex listened to all five (9 to 9.5 out of 10), a few sound effects softened after that | User did not love the first music. Published with his yes, with the 15 second fix |

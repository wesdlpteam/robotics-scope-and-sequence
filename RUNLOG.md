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

# Start here — Lookout build package

Revision 2026-12-06, reconciled against build **p1-09a-41** (Phase 1 closure pass) (`VERSION` in `sw.js`). Implementation is far past the original P1-00 baseline; do not restart the roadmap.

## Current baseline (what exists)
- One self-contained Canvas 2D `index.html` (~6.4k lines) plus `sw.js`; `tools/` is test-only. Phase 1 milestones P1-00..P1-10 are implemented and headless-verified (owner visual acceptance pending); **P1-11 (phase exit) is OPEN**: real-PC timing, 24 h run, owner acceptance and the offline-test re-run on the real hosting path are not done.
- Phase 2 **wildlife-first** (owner-authorized 2026-12-06) is largely implemented: a persistent `Wild` registry (13 species, individual ids/traits, seasonal presence, lifecycle, founding record so retired individuals never return, two-slot saved state with single-writer ownership), surface and underground presence for the same individuals, nests and parenting, tunnel traversal, swimming, flight, turning and gait mechanics, camera attention including Down, smooth release before turns, guarded updates/draws with fault counting, Up cloud smoothness, refined evergreens, shortened North dock.
- Everything above was verified **headless only** (stills, stepped playback, logic runs, scripted tests). No real-device frame rate, no 24 h run, no owner acceptance has been recorded.

## Active priorities (in order)
0. **Phase 1 closure pass done (p1-09a-41), wildlife frozen:** static validation (`node tools/lint.mjs`) added, release regression set re-run, pan join softened. **The owner acceptance checklist for the actual display is at the end of `Phase1.md`**; Phase 1 closes only on the owner's own statement.
1. **Owner real-device review** of the current build on the actual display: scene switching and transitions, Up cloud motion, the new wildlife art and motion, 30 FPS at 1080p, then adaptive quality. Fix what the owner reports before adding scope.
2. **Close the remaining wildlife exceptions** listed in `Phase2.md` ("Open wildlife items"): head-on art for species other than deer, bear tunnel look, full all-species motion review (adults and young), true three-quarter turning art, remaining grooming/social variety.
3. **Phase 1 exit (P1-11)** once the owner has reviewed: real-PC timing, 24 h run, offline re-run on the real hosting path, owner waivers or acceptance recorded explicitly.
4. Only with explicit owner approval: the deferred Phase 2 milestones (P2-04 shared LOD, P2-05 reflections/atmosphere, P2-09 persistent landscape, P2-10 seasons, P2-12 transitions beyond wildlife, P2-13 travel, P2-14 final quality).

## Next development stage
A stabilisation-and-acceptance stage, not a feature stage: owner review (checklist in `Phase1.md`) → defect fixes with regression checks (`tools/lint.mjs`, `tools/wild-regress.mjs` states, `tools/wild-test.mjs`, `tools/wild-tabs-test.mjs`, `tools/offline-test.mjs`, `tools/tabs-test.mjs`, `tools/storage-iso.mjs`, `tools/perf.mjs`) → ledger and version bump. No new species or unrelated scenery.

## Reading router
| Task | Read |
|---|---|
| Every session | CLAUDE.md, this file, the status block at the top of the active roadmap (`Phase1.md` / `Phase2.md`) |
| Scene / visual work | DESIGN.md sections 4–6 and the active scene |
| Wildlife work | Phase2.md consolidated status + "Open wildlife items", ARCHITECTURE.md section F |
| Performance, state, offline | ARCHITECTURE.md applicable contract |
| Tests | TESTING.md (tool list and status) |
| Finding code | CODE_MAP.md (searchable names), then search the current HTML |
| Owner working preferences | WORKING_PREFERENCES.md if needed |

Do not ingest all files every session. Phase 1 is a polished winter release; Phase 2 a full persistent four-season world (wildlife slice built first). Avoid simultaneous `Claude.md` and `CLAUDE.md` (case-insensitive Windows).

## Prompt for a new session
Read CLAUDE.md and START_HERE.md and the consolidated status at the top of the active roadmap. Inspect git status and the actual functions you will touch (search names from CODE_MAP.md). Work one authorized item: record headless versus real-device evidence honestly, bump `VERSION` in `sw.js` and the literal in `tools/offline-test.mjs`, update only the active ledger, leave a working build, and do not commit, push or deploy without permission.

## Milestone handoff template (append to the active roadmap, not a new file each session)
```text
ID/subtask:   Status: implemented / verified (headless | logic | real device) / outstanding / deferred / owner-accepted / owner-waived
Baseline/version + files/functions changed:
Tests (environment, exact preview/fixture, actual result):
Performance (before/after, sample duration, comparability; JS-only vs real cadence):
Storage/migration/release safety:
Visual/device checks outstanding:
Decision/trade-off/blocker:
Next authorized item:
```

Use fresh context for the next independent task. Never mark a gate accepted merely because code parses or a headless test passes.

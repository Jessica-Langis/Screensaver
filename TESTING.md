# Testing and acceptance — reusable owner/Claude contract

Use only relevant checks each milestone; full matrix at release. No new mandatory test dependency. Existing URL previews are preferred. Sections 1–5 are the plan and acceptance contract; **section 6 lists the tools that exist and their current status (headless only)**. Owner's normal display is a PC connected to a screen/TV; measure on representative Windows PCs rather than TV browser assumptions. Preserve existing controls; any query implies preview and no production writes.

## 1. Evidence and performance gate

Record version/branch, browser, hardware (CPU/GPU if available), internal/display resolution, quality tier, power mode, test URL/date/seed/weather, sample duration and warm-up. Compare like-for-like at fixed quality first; then test adaptive behavior separately. Suggested initial sample: warm caches 30–60 s, measure 60–120 s stable scene plus entire transition; extend when noisy. Record actual frame intervals (including skipped frames) and main-thread processing separately; mean and p95, missed budget/long stalls, cache rebuild counts/time, active canvas dimensions/raw byte estimate, live particles/actors/events, network requests and storage writes. OS CPU/GPU/memory snapshots if available; avoid pretending JS timing measures GPU. Run same conditions before and after, preferably same device and browser. Provisional 30 FPS / 33.3 ms cadence, ideally main-thread processing under 25 ms with headroom; not a hard universal device threshold. Report whether material regression occurred, why and mitigation. Owner approves meaningful trade-off; do not mark accepted on parse alone. Headless/software results useful for logic and relative checks only; distinguish from real hardware. Diagnostics bounded, opt-in and invisible normally. No ongoing verbose logs.

| Workload | Preview example / method | Expected |
|---|---|---|
| Idle North | `?view=north&hour=13&weather=clear&snow=0.5&debug=1` | Stable cached geometry, calm motion |
| Dense snow | `?view=west&hour=13&weather=heavysnow&debug=1` | Bounded particles, no stutter |
| Busy East | `?view=east&hour=10&moment=train&debug=1` | No visible people, purposeful motion |
| Up clouds | `?view=up&hour=16&weather=overcast&debug=1` | Smooth cloud changes |
| Turn | `?view=north&director=1&dwell=10&pan=6&debug=1` | Upright objects, no gaps, no double simulation |
| Night | `?view=north&hour=23.5&weather=clear&debug=1` | No clock, no expensive hidden scene work |
| Hidden/resume | Actual hide/minimize/sleep and reopen | Rendering stops where supported; no burst or reset |
| Adaptive | Same scenario on slower PC, or throttled test clearly labeled | Gradual tier change, no oscillation, history invariant |

## 2. Visual regression grid

Use combinations appropriate to scene, not full Cartesian sweep every task. Inspect stills plus moving sequence when motion involved. Owner checks full-screen at actual distance. Baseline date example `2026-12-05`; force hour/weather so runs comparable. Six views: north/east/west/south/up/down. Times: dawn, noon, golden hour, blue hour, clear moonless night, 21:59/22:00, 22:59/23:00, fully black after fade, midnight, civil dawn. Weather clear/overcast/fog/rain/snow/wind/thunderstorm; snow=0/1, wet=0/1 independently. `?view=up&hour=21&weather=clear&moon=new`; `?view=up&hour=19&moment=aurora&kp=7&weather=clear`; `?view=up&date=2026-12-24&hour=19&moment=santa`; December 14 meteors, January no December lights. Verify actual schedule separately from forced moment. Use exact supported spellings, inspect current forceMoment before adding controls.

| Scene | Owner visual acceptance |
|---|---|
| North | Calm lake, cabin approx 11% height right-center, natural shoreline/dock, reflection correspondence, signs of unseen resident |
| East | Landscape dominates, dimensional modest town, healthy foreground, no human figures, vehicles have coherent route |
| West | Interior forest clearing, granite peaks, healthy trees, no lake, free wildlife and filtered light |
| South | Open Wyoming-inspired rolling plains, sparse trees and wind, distant herds, Phase 2 abandoned ranch remains recognizable |
| Down | Organic soil/roots, animal anatomy, no crowding; Phase 2 separated habitats and partial surface entry/exit |
| Up | No tree ring, subtle independent stars, Milky Way depth, coherent clouds and moon, believable underside birds |

Camera pair checks: N↔E↔S↔W↔N both directions, N↔S, E↔W, each cardinal↔Up/Down, Up↔Down. Inspect 0/25/50/75/100%, normal-speed movement, wraparound, resize mid-turn and final settle. No diagonal shearing, black seams, repeated landmarks or horizon jump. Phase 2 travel changes actual location; yaw does not. Deer force `?view=south&moment=deers`, North `moment=deer`; test both seeded directions including departure and idle, feet contact, no backward slide. Forced events may need preview-specific timing verified in code. No visible human or violence; no clock/date/overlay except debug preview.

## 3. Offline, release and multi-PC tests

| Case | Pass criteria |
|---|---|
| First online hosted visit | Shell cached completely; correct project subpath; registration supported |
| Offline reload/reopen after priming | Normal rendering, no mandatory fetch or blank screen |
| First-ever offline visit | Document expected limitation; downloadable HTML fallback works |
| Standalone local file | No worker requirement, network blocked, renderer works; report storage capability |
| Failed update / bad shell | Old cached release still usable, no forced reload or cache poisoning |
| Successful version update | Active session remains coherent; next safe launch upgrades; saved data remains |
| Stale weather/Kp, offline long gap | Plausible fallback with provenance; no expired forecast aurora; no fake history |
| Two PCs same build/seed | Same initial landmarks, independent camera and saved history; no inter-PC messaging |
| Two tabs same origin/profile | Safe single writer; secondary cannot overwrite newer revision; close/reacquire tested |
| Preview tabs | Snapshot/cache keys unchanged, no overwrite of production state |
| Reconnect | Valid feed recovery without jumps, resets or request storm |
| Backup portability (P2) | Export/import hosted↔standalone offline, confirmation, copied world evolves independently |

Use disposable profile/origin or fixture. Never delete owner cache or storage for testing. Worker lifecycle test must run real secure HTTP(S) environment, not file://. Record limitations if GitHub Pages URL unavailable. No deployment without approval.

## 4. State and time tests

Seed representative legacy ground/weather/Kp records; check null vs zero, corrupt JSON, missing fields, invalid values, future timestamps, older/newer schema, quota/denied storage, interrupted save, stale writer, backup recovery. Read and write paths identified before migration. Compare original and migrated values and unknown fields; no destructive reset. Production sentinel unchanged across accelerated previews. Test 1h, overnight, 24h, >72h, 30d, year absence, clock backward, DST/leap boundaries, repeated resume same timestamp, overlap/missing weather observations. Apply actual available history only; unknown gaps modeled explicitly, no claimed verified snowfall. Verify snow and wet preview pins independently. Verify `S.spawned` / `East.sched` bounded and no respawn of active event after prune. Same logical input across quality tiers and different rendering rates yields equivalent world state. No camera/draw call doubles aging or spawning.

Phase 2 accelerated tests: 1/5/10 years, bounded populations, recognizable IDs, age stages, families and dispersal, no graphic events, Down habitat capacity, forest regeneration/healthy canopy, ranch remnant remains, seasonal change, temporary records expire, meaningful changes persist. Check same seed produces same initial world across resolutions. Acceleration tests are logic evidence only, not real runtime endurance.

## 5. Release gates

Phase 1: all milestones accepted or explicit owner waiver; normal winter scenes approved, no clock/humans, correct timing/transition/gait, ground consistent, offline and concurrent tabs tested, measured reduced night work, adaptive quality, representative PC checks and real 24h runtime target. Phase 2: all four seasons, persistent ecology and shared geography, portability, exploration, artistic checks, repeat viewing stress cases and multi-year logical tests plus extended actual runtime (target 24h minimum, multi-day where practical). Record memory trend after warm-up; stable counters are not proof of no leak. Any pending hardware/runtime tests remain pending, not passed. No publication until owner authorizes. Use active ledger handoff template in START_HERE.md; do not create recurring redundant test report files.

## 6. Test tools and current status (p1-09a-37) — headless/logic unless stated
| Tool | Covers | Last result |
|---|---|---|
| `tools/shot.mjs "<query>" <steps> <out.png>` (env `PRE`, `EXPR`) | deterministic still after N virtual frames; `EXPR` runs a page script first (forced states, stepped playback strips) | working |
| `tools/perf.mjs` | JS main-thread cost per frame on a virtual 30 FPS clock (NOT GPU, NOT cadence) | 600-step means: north 5.2, west 2.6, south 1.9, down 1.8, up overcast 3.7 ms (after the Up refresh queue; was 11.1) |
| `tools/offline-test.mjs` | service-worker shell, offline reload, update waits and applies on next launch, failed update, standalone file:// | 9/9 (case 3 was timing-flaky: now requests `registration.update()` and polls) |
| `tools/tabs-test.mjs` | two tabs: ground/weather record writer ownership, takeover, stale feed, preview isolation | 8/8 |
| `tools/storage-iso.mjs` | previews leave production keys unchanged | unchanged |
| `tools/wild-test.mjs` | wildlife founding record, retired ids never recreated, ids never reused, 550-day absence, newer schema read-only, corrupt primary falls back to backup | 6/6 |
| `tools/wild-tabs-test.mjs` | wildlife two-tab takeover adopts the newer record, retirements preserved, preview never writes | 8/8 on quiet runs (5/8 once under heavy concurrent load) |
| `tools/wild-regress.mjs` | forces every wildlife state (gallop, turn, surface/tunnel/shelter, swim, take-off/landing, cache flush) and the director, counts `window.__faults` | stages 1–2 pass; later stages and the director stage are too slow to finish in this environment, so the same states were run through shorter `shot.mjs` sessions: 0 faults |
| `tools/lint.mjs` | **static checks, no dependencies**: compile, assignment to `const` (incl. destructured), `//` comments that swallowed code, calls with too many arguments, `debugger`, `sw.js` VERSION == offline-test literal | 0 errors / 0 warnings on p1-09a-41; verified to catch the three historical defect classes on a synthetic file. Run before every release |
| `tools/transition-profile.js` (via `shot.mjs` `EXPR`, replace `__TARGET__`) | per-frame change profile of one camera transition: a smooth ramp, no isolated spike (flicker, vanishing layers, wipes), 0 faults | p1-09a-45: N/W/S/E↔Down and Up↔Down measured; at most one small step each |
| `tools/codemap.py` | regenerates `CODE_MAP.md` from `index.html` | run after large edits |
| `tools/ground-test.mjs` (+ `ground-fixtures.js`) | ground/weather model fixtures (corrupt/future/missing timestamps, gap replay) | all cases as expected (p1-09a-41) |
| `tools/quality-fixture.js` (run via `shot.mjs` `EXPR`) | adaptive-quality controller: heavy/light windows, cooldown, oscillation guard, floor | all as expected (p1-09a-41; one expectation text was off by one and is corrected) |
| `tools/work-count.js` (needs `&perf=1`) | per-frame subsystem call counts, canvases built, near-black work | near-black: only `updateWorld` + `updateGround`; steady state builds 0 canvases |
| `tools/bounded.js`, `tools/lifecycle.js` | bounded event ids/actors over simulated days; lifecycle and resume | short variant (1800 frames, 200×) bounded and error-free; the full 24 000-frame soak was not run here |
| `tools/eval.mjs`, `tools/ledger.py` | helpers | n/a |

**Evidence rules added:** (1) a forced-state sweep must exercise the draw path for each wildlife state, because a single faulty layer once froze scenes (p1-09a-30..35); fault counts must be zero; (2) scene switching must be confirmed while wildlife is active and while caches rebuild; (3) report headless versus real-device evidence separately and leave 30 FPS @1080p, adaptive quality on a weak PC, transitions and Up motion on the real display, and the 24 h run explicitly OUTSTANDING until measured there; (4) a long headless harness that does not finish is not a pass.

**Release regression set (run on every shipped build):** `node tools/lint.mjs`; `offline-test.mjs`; `tabs-test.mjs`; `wild-test.mjs`; `wild-tabs-test.mjs`; `storage-iso.mjs`; the forced-state wildlife sweep through `shot.mjs` (check `window.__faults` is empty); a stepped director run confirming scenes switch. The owner's real-display checklist is at the end of `Phase1.md` ("Owner acceptance checklist").

# Phase 1 — Stabilize and master the winter world

## Consolidated status — winter-world stabilization baseline p1-09a-62 (2026-12-06)

**Baseline:** build `p1-09a-62` is the current winter-world stabilization baseline. **Phase 1 is NOT COMPLETE and remains open pending owner acceptance** (P1-11 is not waived; nothing is owner-accepted). **Planned visual development is frozen:** further changes are driven by defects the owner observes, not by a roadmap. Vocabulary: *implemented* = code present; *verified* = a stated check passed (headless / logic / real device); *outstanding*; *deferred*; *owner-accepted* (only with the owner's own statement; none recorded).

**What p1-09a-38..62 added (all implemented; verified headless only; see the dated entries below for evidence).**
- Wildlife (p1-09a-38..40, 59, 60): head-on art, bear rearing, nests and parenting, owl/raven social behaviour, deer neck reshaped, contact shadows (`groundShadow`) for deer/pronghorn and the surface den animals, wider herd spacing and hoof shadows.
- Closure pass (p1-09a-41): `tools/lint.mjs`, release regression set, owner acceptance checklist (end of this file).
- Down (p1-09a-45, 47): one continuous descent/ascent transition; natural-history soil, roots, chambers, beaver pool at the pond waterline, calmer chipmunk gait; underground light thins with depth (57).
- Scenes: North (48, 49 mountains, 58 water), East (46, 49 mountains, 50 vegetation/terrain/rail, 51 town/mill district/orchards/lighting), West (52, 53), South (54, 55), Up (44, 49, 61 clouds/sheet/moon rim), shared relief technique (`mountainTex`/`paintRelief`, 62 softened).
- Cross-scene passes: clouds/rays/relief (56), lighting (57: glowing snow, larch, sage, alpenglow), water (58), sky and weather (61), consistency (62).

**Verification status (honest).** `node tools/lint.mjs` 0 errors / 0 warnings at every build including p1-09a-62 (also checks the `sw.js` / `offline-test.mjs` VERSION sync). Headless stills reviewed for each pass. Headless JS-only perf (not real FPS): Up overcast p50 4.2→1.8 ms, p95 13→6.5 ms (p1-09a-49); North p50 4.2 / p95 6.7 ms and South 0.9 / 1.7 ms (p1-09a-56); static art added since is painted into cached layers. Transitions: eight moves profiled after p1-09a-61, all end on target with 0 Faults and smooth ramps. `offline-test.mjs` was last run at p1-09a-46 (tail PASS observed) and has **not** been re-run on p1-09a-47..62. Nothing has been run on a real device or the real hosted path.

**Outstanding visual limitations (accepted for now, not waived).** Mountain rock now reads as soft tone, not hard granite faces (ruggedness traded for no stains); side-view clouds are still soft pill shapes and the lone Up cumulus is whale-like; East: foreground conifer stands are uniform, hillside homes unchanged, roof/porch variety limited; South: sandstone is muddy brown mesa blocks, the three near ponderosa sprites and the ranch (small on screen) are only lightly refined; West: mid-ridge and meadow-edge trees share North's conifer sprite and are unchanged; Down: no live ripple, no rain rings in the pond; contact shadows are not drawn for birds, swans or underground animals; lightning and sunrise/sunset skies not captured in stills; the iced lake state was not visually confirmed; wildlife motion has had stepped strips only, no all-species playback review.

**Engineering backlog (kept, not expanded).** down→up transition has small one-frame steps incl. a 5.9 step on the last frame (bottom sixth of the screen), cause untraced; `tools/wild-regress.mjs` director stage too slow headless; older builds can overwrite a v2 wildlife record; adaptive quality not re-measured since p1-09a-25; offline test re-run on the current build; real-hosted-path and real update-cycle checks; the first-build cost of `mountainTex` (one-time, unmeasured).

**Acceptance still required before Phase 1 can be called accepted (P1-11):** real-PC timing, a 24 h run, owner visual acceptance of all six scenes using the checklist at the end of this file, offline test re-run on the current build and on the real hosting path, and explicit owner waivers for anything not met. **Deferred (kept, not removed):** all Phase 2 milestones other than the authorized wildlife slice; any further scene redesign.

---

## Previous consolidated status — build p1-09a-37 (superseded, kept for evidence)

**Phase 1 is NOT COMPLETE.** Engineering milestones are implemented and verified only in headless/logic environments; the exit gate P1-11 is open and nothing is owner-accepted or owner-waived. Vocabulary: *implemented* = code present; *verified* = a stated test passed (headless / logic / real device); *outstanding* = required, not done or not proven; *deferred* = intentionally postponed with scope kept; *owner-accepted* = only with the owner's own statement (none recorded).

| ID | Implemented | Verified (where) | Outstanding |
|---|---|---|---|
| P1-00 baseline, diagnostics | yes (`?perf=1`, tools) | JS-only perf means; storage isolation sentinel (`storage-iso.mjs`) | real-device cadence/CPU/GPU, comparable before/after on the owner PC |
| P1-01 clock removal, 22:00 dim / 23:00 near-black | yes | timing numerically; stills | owner visual at distance |
| P1-02 transition geometry | yes; transitions re-audited at p1-09a-33 (stills at 25/50/75% for six pairs, one seam fixed) | stills only | owner TV/real-display check, underground habitat-to-habitat as a sequence |
| P1-03 wildlife motion, no humans | yes; superseded and extended by the persistent `Wild` registry (Phase2.md) | stills, stepped playback, logic | owner visual |
| P1-04 shared ground/weather | yes | logic fixtures (`ground-test`, fixtures) | multi-day real run |
| P1-05 near-black efficiency | yes | JS-only counters | 24 h real run |
| P1-05A offline, multi-instance | yes (`sw.js`, writer lock) | `offline-test.mjs` 9/9 on the p1-09a-33..37 builds (case 3 was timing-flaky until the test was made robust at p1-09a-35), `tabs-test.mjs` 8/8, `storage-iso.mjs`, standalone file:// | real hosted (GitHub Pages) path, owner PCs, real update cycle |
| P1-05B adaptive quality | yes | logic fixture (`quality-fixture.js`) | real weak-PC run; not re-measured since p1-09a-25 |
| P1-06 director priority, Up Santa | yes; attention (glance/focus/zoom, release before turns) added | stills, stepped director runs (scene switching confirmed headless) | owner visual/TV; attention timing on the real display |
| P1-07 East, P1-08 North, P1-09 West/South, P1-09A Down/Up, P1-10 vegetation | yes; many refinements since (clouds, evergreens, dock shortened 38%, bear den, lighting) | stills | owner visual acceptance of every scene; West half of P1-09 and P1-10 only audited |
| P1-11 phase exit | no | n/a | real-PC timing, 24 h run, owner acceptance of all scenes, offline re-run on the real hosting path, explicit owner waivers if any |

**Closure pass p1-09a-41** (see the end of this file): static validation tool, release regression set re-run, pan feather widened, owner acceptance checklist written. **Deferred (kept, not removed):** landscape polish beyond the list above (owner priority moved to wildlife); Phase 2 milestones other than the wildlife slice. **Known limits:** performance numbers are JS main-thread only (headless rAF is throttled and raster is software); Up overcast headless mean fell 11.1 → 3.7 ms after the refresh queue, other scenes 1.8–5.2 ms in 600-step windows that are not like-for-like with the 1800-step baselines in P1-00.

*Historical status line (superseded by the block above, kept for evidence):* Status: NOT COMPLETE (2026-12-06 owner direction: development priority is now wildlife immersion, with Phase 2 wildlife foundations advanced first; landscape polish is deferred and P1-11 stays open, not waived; see `Phase2.md` 'Priority revision'; 2026-12-05 update: engineering milestones P1-00..P1-06 implemented and headless-verified; P1-08 North, P1-07 East and the South half of P1-09 recomposed (headless-verified, owner visual acceptance pending); West half of P1-09 and P1-10 audited only; Down (P1-09A) rebuilt, Up polish partly done (sky gradient, stars, Milky Way, moon, overcast deck; see P1-09A Up entry); device/TV/24 h and owner acceptance pending; see the ledger and handoffs at the end). Original planning base: supplied `index(8).html`, 4,864 lines. `DESIGN.md` is the updated product spec. `Phase2.md` is planned, not authorized until this phase's gate passes. `CLAUDE.md` defines workflow. Use IDs below for handoffs; earlier roadmap numbers are superseded. Do not confuse old historical phase numbers in HTML comments with these work items.


## Scope and priorities

Winter only. Performance is the primary engineering gate; offline-first distribution and multi-PC safety are in scope. Fix existing defects and establish reliable shared foundations; no persistent animal families, season expansion, map-based travel or complete Phase 2 scene redesign yet. Existing useful systems must stay. Keep the shared horizon/sky/edge geometry, procedural Canvas architecture, all preview controls, weather fallback and OLED protection. No clock or reserved clock space. No visible human figures. Each session handles one coherent queue item, with shared-code changes allowed when required by the item. Audit first, skip only after evidence and owner acceptance where visual. Do not enlarge East or reintroduce Up trees contrary to revised design.

## Baseline / status inherited from previous work

Previously reported done by owner/earlier sessions, not newly verified: shared sky and horizon across turns, winter ambient life (raven/hawk, South deer, dusk owl, tracks, freight headlight), December lights/Geminids and Santa in North, redesigned Up with layered clouds/boughs/lean skyline, Down cutaway, West woodland, director awareness and attention, shared ground state used by Up and Down. The current transition still visibly shears per owner, so previous "turns feel right" is not a pass. East composition and Up Santa visibility were not confirmed. No claim of 30 FPS or 24-hour stable run on actual TV. New clock removal supersedes earlier clock readability/contrast requirements.

## Code audit handoff — recheck against working branch before edit

Static inspection of supplied HTML confirms: `TUNE.dimStart=20`, `blackStart=23`; `frame()` runs full update/drawing preparation before near-black early return; `ClockFace.draw` used in normal and near-black frames, `clockAnchor` per view, `Director.anchor()` and attention avoidance; `Director.blit()` displaces 108 horizontal strips using screen-height-dependent offsets, causing plausible shear; `FoothillDeer.update` departure sets `face=-this.from` while position advances `+this.from`; `updateGround` backdates missing `snowT` and applies present weather to up to 72 hours of elapsed time; `East.update` creates `walkers`; `S.spawned` and `East.sched` retain dated event IDs without a found pruning operation; world update is per rendered frame; `SEASON_LOOK` only has winter. Existing sky/catalogue/Milky Way, weather/Kp cache, seeded events, cached views/sprites, shared light and ground, native Canvas and preview parameters are foundations. Static evidence, not runtime profiling or proof that every visible symptom has only one cause.

## Queue (in order; each gate independent)

### P1-00 — Baseline and safety net
- Inspect `git status`, actual entry file, current branch and existing local changes. Preserve owner work. Establish baseline file/version reference; do not create commits without permission.
- Record existing storage keys and preview parameters. Use isolated browser profile/origin or explicit preview; never mutate the owner's saved world during tests. Record default cap and actual device/environment if accessible.
- Add only lightweight opt-in diagnostics if needed: frame interval/processing time, p95 over bounded window, missed frames, cache builds, canvas count/dimensions, active particles/actors, current phase/transition, storage errors. No overlay normally. Do not introduce dependencies or extensive tooling.
- Verify parse and open six baseline previews where available; record existing errors and known visual problems, not fake success. Collect representative timing in comparable conditions if trustworthy; headless software rendering labeled separately. Actual TV checks delegated to owner if unavailable.
- Gate: baseline captured, relevant tests reproducible, save isolation known, no code changes except approved diagnostics. Do not block indefinitely on inaccessible TV; mark device acceptance pending.

### P1-01 — Clock removal, night timing and overlay cleanup
- Remove normal and near-black clock/date drawing, per-view anchor/reserved-space and clock-specific attention avoidance, clock contrast/texture caching and dead references if safe. Preserve `SimClock`, date/astronomy, event/holiday/night scheduling, debug previews and shared color helpers used elsewhere. Search for all references before removing.
- Set dimStart 22, blackStart 23; update comments. Smooth fade, stay near-black through midnight until civil dawn; verify before/after midnight and sunrise, not fixed 6am. Keep drift/OLED safeguards. No replacement overlay.
- Checks: all six `?view=<id>&hour=12` and `&hour=21`; `?view=north&hour=21.5`, `22`, `22.5`, `23`, `23.5`, `0.5`; dawn preview date; director transition and `?debug=1` remains opt-in. Compare pinned vs director. Gate: no clock or reserved dead zone, internal schedule intact, correct night timing.

### P1-02 — Transition geometry stabilization
- Inspect `Director.renderMove`, `blit`, `drawLand`, front buffers, `camBasis`, `skyPass`. Replace screen-row-dependent shear for coherent land objects with intact layer/object movement; protect shared horizon/sky and edge geometry. Use minimal viable 2D solution now, not shared-map rewrite. If uniform layer translation loses some parallax, protect upright geometry first and disclose temporary trade-off; no crossfade-only shortcut that hides defects. Preserve intended smooth 20–40 s turns, ease and direction.
- Vertical tilts must avoid stretching buildings/terrain; Up sky revealed, Down surface then cutaway. Check correct clipping, no gaps/duplicated edges or black flash. Sky/light/weather and actor states continue across transition; avoid double simulation in multiple draw passes.
- Test adjacent cardinal turns both directions, 180° turns, cardinal→Up→cardinal, cardinal→Down→cardinal, Up↔Down, wrap 270°/0°, endpoints and midpoint. Use `?view=north&director=1&dwell=10&pan=6&debug=1` for rapid preview; normal-speed TV check mandatory. If deterministic pair forcing absent, add one preview-only control with documented syntax and no save writes. Capture at 0/25/50/75/100% and moving video where possible. Check trees, buildings, animals upright; horizon stable during pan; no jump at settle.
- Gate: owner sees no diagonal pulling, squash, seam, duplicated landmarks or corrective snap at normal speed. Static code alone does not pass.

### P1-03 — Existing wildlife motion and human exclusion
- Improve existing animal proportions, silhouettes, ground contact, clipping, idle posture and gait where feasible within budget. Fix confirmed `FoothillDeer` departure sign; audit other deer entry/exit/facing and gait for same class of bug. Move/facing consistent in both directions; maintain idle/grazing. Do not implement persistent registry yet.
- Remove visible human/pedestrian spawn/draw/update in East and any visible skiers/occupants in all six views. Keep vehicles, buildings, lifts/tracks and human evidence. Preserve existing distant holiday sleigh exception only, no recognizable person. No unrelated town redesign.
- Checks `?view=south&moment=deers` (allow arrival, idle, departure; audit preview end timing); `?view=north&moment=deer`, opposite directions and ordinary idle; East daytime long enough for prior walker interval; ski hill, vehicles, Santa. Gate: correct motion in both directions and no visible humans, no regressions in traffic/wildlife.

### P1-04 — Shared ground and historical weather correctness
- Audit all surfaces and read/write paths for `Ground`, `S.snowpack`, `S.soilWet`, frost, tracks, ice and season look. One helper for cover; local variation by exposure allowed, fixed snow on high peaks allowed. Order North shore/ice, South patchy slopes/sagebrush, East roofs/roads, West slopes; Down/Up stay consistent.
- Fix fake tracks: null/missing snowfall timestamp must not default to recent snow; verify actual hourly snowfall and track eligibility. Do not manufacture history from stale or seasonal default. Current weather can accumulate real-time modeled effects with provenance. Preserve `snowT=0`/null distinctions; validate finite timestamps and bounds.
- Resume: apply available observed hourly history chronologically to missing interval, do not apply current conditions retrospectively to all hours or silently discard long gaps. Existing forecast feed contains limited past hours; use suitable existing-service historical data if available/validated; otherwise explicit bounded modeled fallback, preserve known state, no false tracks. Handle timezone/DST, gaps, overlaps, duplicates, negative elapsed time, network failure, preview pins independently (snow pin must not accidentally prevent independent wet update). Retain save compatibility.
- Checks all views `?snow=0` and `?snow=1`, independent `?wet=0` and `?wet=1`, snow→clear, rain/thaw, no verified snowfall, corrupt/absent/stale cache, restart after 24h and >72h via isolated fixtures, preview storage unchanged. Gate: consistent ground with no invented tracks, no old state loss, deterministic catch-up given same history.

### P1-05 — Near-black and lifecycle efficiency
- Move expensive scene updates/cache refreshes/particles/attention/director work behind early near-black decision when fully dark. Preserve clock/time (internal only), weather/ground and needed celestial visibility; use lightweight periodic work and clean dawn resumption. Do not suspend during gradual dim fade where scene remains visible. Faint stars optional under eligible conditions; no bright static element.
- Handle hidden/suspended browser and resume without giant movement delta, replay burst, duplicate events or blocked cache. Retain date planning and weather cadence. Prune expired dated IDs in `S.spawned`, `East.sched` without respawning currently active events. Audit temporary arrays, caches and timer duplication. Do not build full Phase 2 simulator here.
- Compare normal and near-black instrumentation with same weather; demonstrate no invisible cache rebuild/render/actor updates once fully dark; civil dawn restores scene cleanly. Test midnight, resize, suspend/resume and 24h session. Gate: reduced work measured or directly verified with counters, bounded event sets, no visual or state regression.

### P1-05A — Offline distribution and independent instances (execute after P1-05)
- Implement same-origin, scope-relative service worker for GitHub Pages; cache complete self-contained shell only, version cache, fail install safely, preserve active version and no forced mid-session reload. Register only on supported HTTP(S) secure context; file mode must remain functional without worker. Optional manifest deferred unless needed. Do not cache external weather requests as shell assets.
- Verify initial online installation, then offline reload and close/reopen, standalone HTML without network, first-ever offline hosted visit (expected unavailable), failed update, later successful update, older cached build, reconnection and weather/Kp expiry. Use real GitHub Pages subpath or equivalent local secure test; no deployment without approval.
- Same seed/configured world location on PCs, independent local state and rendering settings. For same-origin tabs, implement safe single-writer coordination for existing mutable ground state (native Web Locks if supported; conservative read-only secondary or explicit isolated context otherwise). Do not assume localStorage compare-and-set is atomic. No cross-PC sync.
- Gate: offline normal launch after cache priming, portable core render, no forced reload or data loss; network failure does not block startup; same-profile concurrent tabs cannot silently overwrite newer data. Record browser limitations. See ARCHITECTURE.md and TESTING.md.

### P1-05B — Initial adaptive quality and measured resource ceiling
- Establish bounded debug metrics in P1-00 and use them here. Preserve 30 FPS default and 1080 internal height. Set provisional main-thread target around 25 ms; measure frame intervals separately. Compare typical idle, heavy weather, transitions and near-black.
- Prioritize removing hidden work, broad cache invalidation and unnecessary slow-value updates. Add conservative high/balanced/efficient/minimal quality control with sustained sample windows, cooldown and manual preview override; only adapt parameters supported by current renderer, avoid a full Phase 2 architecture refactor. Degrade distant texture and secondary particles before atmosphere and resolution. No geometry, save or event changes from quality.
- Pause invisible rendering; do not poll a hidden tab at animation frequency. Keep essential save/reconciliation and bounded network retry; handle resize and sleep. Test weak-PC scenario, recovery and no oscillation, compare representative CPU/GPU/memory via browser or OS tools if available.
- Gate: demonstrate actual reduced work, comparable timings and stable visual quality; record unavailable device evidence as pending. No arbitrary CPU/RAM promise.

### P1-06 — Director event priority and Up Santa
- Ambient never pulls; interesting events pull when convenient; exceptional reserve early enough for real turn duration. Preserve strong foundation of stationary observer, small damped gaze and no routine vehicle tracking. Remove any residual clock avoidance. Do not implement full rarity scheduler yet.
- Up Santa only: audit actual implementation before edits. If tiny/dim, use existing warm glow/path, approximately 2–3x current size as prior direction; recognizable distant sleigh above boughs, no recognizable person. Keep no tree ring, no call to `Up.drawGround`. Existing December eave lights on occupied cabins/town, not abandoned ranch or pristine West new structures. Check relevant existing West/South occupied cabin lights only if such structures remain in Phase 1; Phase 2 removes conflicting human footprint.
- Checks `?view=up&date=2026-12-24&hour=19&moment=santa`, North counterpart, director forced event with `&director=1&dwell=10&pan=6`; normal December lights vs January, Geminids preview around Dec 14, strong aurora preview (`?view=up&moment=aurora&kp=7&weather=clear&hour=19`). Actual calendar schedule vs forced preview separate. Gate: events reachable, no tree ring, no busy chase or missed reserved event due to timing defect.

### P1-07 — East winter composition (split into A/B sessions)
A: Audit current layout, dimensional buildings, scale and terraces. Keep recognizable compact working Main Street, river valley, surrounding forested ridges dominant. Do not automatically apply old 1.3–1.5x scale target if current code already enlarged or landscape suffers; owner wants less town. Coherent roads, vehicles, buildings and slopes, modest two-story town, steeple/brick exception, limited Bavarian touches. B: river rocky banks/ice, foreground living trees and natural detail, mill/lumber/rail silhouette, no dead-tree/telephone-pole look or empty snowfield, staggered windows/streetlights. Reuse shared tree/lighting code; no new human figures. Test midday, 16/19h, snowfall/no snow, December, train/bus and turns. Gate: owner approves landscape-first town and still-frame composition at TV distance. Full persistent industry deferred.

### P1-08 — North winter refinement
Shoreline natural detail, woodpile/dock/porch light, mist/fish rise/roof shed only if small and necessary. Preserve cabin and lake composition, owl perch relocation if snag changes. Cabin target 11% height and right-center where feasible without Phase 2 rebuild; verify at couch distance. Fix obvious reflection mismatch without full new reflection engine; Phase 2 pipeline later. Check clear midday, dusk/window light, snowfall, wind, ice, deer/owl and transition. Gate: calm, readable lake scene, coherent reflections and no visual regressions.

### P1-09 — West lighting / South winter detail (separate sessions)
West: mature woodland, granite range, no lake, healthy foreground; lighting/alpenglow on faces, rain curtain/cloud inversion/summit effects where feasible. South: patchy snow, exposed sagebrush, distant mule deer herd and tracks, preserve open feel. Establish initial Wyoming-inspired rolling plains, sparse vegetation and wind identity within existing renderer; full connected terrain and ranch evolution remain Phase 2. Check sunrise/midday/sunset, clear/fog/snow, both snow pins, deer directions and transitions. Gate: distinct scenes, no dead-tree dominance, consistent winter/weather.

### P1-09A — Down and Up winter polish
Down: improve existing den/root/soil shading, animal silhouettes, resting motion, contact shadows and reduce crowding using existing layout; do not build extended habitat geography yet. Up: refine independent subtle twinkle, Milky Way contrast and cloud depth using existing sky; no tree ring. Verify representative day/night, moonless clear, overcast and snow cases; protect performance. Gate: both views approved as still frames and motion, no new stutter.

### P1-10 — Shared vegetation and final winter consistency
Shared species silhouettes, irregular foliage, organic placement, appropriate snow and atmosphere, no Up framing trees. Fix shared problem once. All six pass visual standards as still frames; seasonal art beyond winter deferred. Confirm no regressions in turn, clock removal, human exclusion, weather and event behavior.

### P1-11 — Phase exit and handoff
- Offline launch, update recovery, independent instances, adaptive quality, and all six winter compositions must be checked. All items audited/implemented/verified or explicitly waived by owner. Resolve applicable known gaps, update status. Compare equivalent baseline vs final timings; document device, resolution, weather and measurement method; no fake 30 FPS. Owner tests actual TV in normal mode, day/dusk/night, each view, transitions, 22/23 and dawn, no clock or humans, shared ground. Long-run target 24h at stable capped resolution/frame pacing, bounded resources; if not performed, gate remains pending. Do not imply 24h test from short accelerated run.
- Stop. Phase 2 requires owner authorization after acceptance; do not start automatically. Preserve a rollback reference and data backup before expansion.

## Phase 1 status ledger (update after every session)

| ID | Status | Evidence / owner acceptance |
|---|---|---|
| P1-00 | Implemented-unverified (device) | Baseline + opt-in `?perf=1` diagnostics + 2 test scripts done; storage isolation verified; real-device FPS pending owner. See handoff below |
| P1-01 | Implemented-unverified (owner visual) | Clock/anchors/avoidance removed; dimStart 22; timing verified numerically; see handoff |
| P1-02 | Implemented-unverified (owner TV check) | see handoff |
| P1-03 | Implemented-unverified (owner visual) | see handoff |
| P1-04 | Implemented-unverified (owner visual) | see handoff |
| P1-05 | Implemented-unverified (24 h real run pending) | see handoff |
| P1-05A | Implemented-unverified (real GitHub Pages + owner PCs pending) | see handoff |
| P1-05B | Implemented-unverified (needs real weak-PC run) | see handoff |
| P1-06 | Implemented-unverified (owner visual/TV) | see handoff |
| P1-07 | Implemented (headless-verified); owner visual + real-PC checks pending | see handoff |
| P1-08 | Implemented (headless-verified); owner visual + real-PC checks pending | see handoff |
| P1-09 | South recomposed (headless-verified); West half, owner visual + real-PC checks pending | see handoff |
| P1-09A | Down rebuilt (headless-verified); Up polish, device + owner checks pending | see handoff |
| P1-10 | Audited; no change (owner acceptance needed) | see handoff |
| P1-11 | NOT PASSED: engineering items done; owner/TV/24h gates pending | see handoff |

Status values: pending, in progress, implemented/unverified, failed, accepted, owner-waived. Each session append compact evidence: code path, files touched, actual tests/results, remaining TV checks, data/release state, next item. Never mark accepted from syntax or static reading alone.

### Handoff — P1-00 (2026-12-05)
```text
ID/subtask:   P1-00 Baseline and safety net.  Status: implemented-unverified (code/tests done; real-PC/TV evidence pending owner)
Baseline/version + files/functions changed:
  Baseline = working-tree index.html, SHA-256 3d75b366…60e3 (byte-identical to CODE_MAP snapshot; git HEAD a99d7d6; owner changes: none in index.html beyond HEAD).
  index.html (+36/-6, CRLF kept): `PERF` flag (?perf=1 only), `mk()` counts canvases/raw bytes, fetch + storage-write-failure counters,
  `perfRec/perfStats/perfSnap/perfReset`, `frame()` is now a thin wrapper around `frameBody()` (the old body, unchanged), optional extra debug line when `&debug=1` too.
  Without ?perf: one extra branch + one extra call per frame; nothing allocated, nothing drawn. New: tools/perf.mjs, tools/storage-iso.mjs (test-only, not shipped).
  New preview param documented: `perf=1` (console/CDP: `__perf()` snapshot, `__perf.reset()`). No new storage keys, timers or dependencies.
Storage keys (read paths / write paths): lookout.wx.v1 (read always; write !IS_PREVIEW), lookout.kp.v1 (same), lookout.ground.v1 (read & write only !IS_PREVIEW, write every >30 s).
  Preview params: view hour date speed season weather temp moon moment tilt head debug res seed kp dwell pan snow wet director (+ perf). Any query => IS_PREVIEW.
Tests (Edge 158 headless, Windows 11, file://, throwaway profile, 1894x953 window => 1080 cap not reached; software raster):
  - Six views at ?view=X&hour=13&weather=clear&date=2026-12-05&snow=0.5: all render, no page-level errors (the 2026-12-03 east "before initialization" error did NOT reproduce). Clock/date still drawn (P1-01).
  - Storage isolation (tools/storage-iso.mjs, seeded sentinels in all 3 keys, 40 s each): `?view=north&hour=13&snow=0.5&wet=0.2` and `?director=1&view=west&hour=13&weather=snow&moment=deer` => keys byte-identical. Production write path itself was not exercised (<30 s ground interval, no fetch success verified).
Performance (tools/perf.mjs; 900 warm steps then 1800 steps = 60 s virtual at 33.34 ms; real-clock time per frame() call; JS main thread + canvas command issue ONLY):
  view/workload                          mean  p95   p99   max   steps>25ms  notes
  north clear snow=.5 (idle)            6.9   2.7   136   2839   60    repeat run 6.1 => ~12% run noise
  west heavysnow (888 precip parts)     3.8   2.5    35   2839   60
  east train                            4.0   3.3    35   2778   57    6 canvases built in window
  up overcast                           6.3   4.3   149    524   60
  south clear                           0.5   0.8   9.5     15    0
  down clear                            0.9   1.4  14.7     17    0
  north director dwell10 pan6 (move)    5.8   6.5   189    536   43    213 canvases built during window (transitions allocate)
  north hour=23.5 (near-black)          0.13  0.2   3.4    8.6    0    fps cap 10
  Caveats: loop never yields, so low p50 (~1 ms) is deferred raster and the 60 identical >25 ms steps / 2.8 s max look like forced flushes, not
  scene cost. Use MEAN (and counter deltas) for before/after; do not read p99/max as game-frame hitches. Not GPU time, not cadence, not TV FPS.
  Real-time cadence could NOT be measured: in this automation environment rAF falls to ~1 Hz after ~10 s (headless, GPU-enabled headless and headed all tried;
  `__perf` frame-interval fields are valid only on a real, visible desktop window). Raw RGBA: Director buffers 7 canvases = 57.6 MB at 1894x953 (3 land + 3 wide front + 1 scratch);
  all canvases created in 60 s idle = 0, so steady state does not churn; startup builds ~105-209 canvases (~120-240 MB cumulative incl. rebuild after the window resize).
  Live counters in idle windows: spawnedIds 0-2, eastSched 0 (growth of S.spawned/East.sched not testable in 60 s; P1-05 must test over days or with speed=).
Static audit vs CODE_MAP (still true in code): dimStart 20/blackStart 23; ClockFace.draw in both frame paths; frame() runs updateWorld/Director/actors/Sky/Precip/clouds/Fauna BEFORE the
  near-black early return; no visibilitychange handler (hidden tab keeps scheduling rAF); resize() rebuilds 7 Director buffers + all views; fetch has no timeout/backoff beyond 5-min interval.
Visual/device checks outstanding: real-PC frame cadence and CPU/GPU for the 8 workloads above using `?perf=1&debug=1` on the actual display (read the yellow line: interval mean/p95, proc, canvases, MB);
  24 h run; hidden/resume. Owner to record device/GPU/Edge/Chrome version.
Decision/trade-off/blocker: stepped main-thread cost chosen as the reproducible before/after metric since headless cadence is unreliable; device FPS delegated to owner. Gate otherwise met.
Next authorized item: P1-01 (clock removal, 22:00 dim, 23:00 black, civil dawn). Not started.
```

### Handoff — P1-01 (2026-12-05)
```text
ID/subtask:   P1-01 Clock removal, night timing, overlay cleanup.  Status: implemented-unverified (owner visual/TV check pending)
Baseline/version + files/functions changed: index.html only (+45/-99 vs P1-00 build; CRLF kept). Removed: `ClockFace` object (draw, font cache canvas, luminance sampler with getImageData,
  contrast/tint code), both `ClockFace.draw` calls and the `ClockFace.key` reset in resize, all six per-view `clockAnchor`, `Director.anchor()`, `Attn.inClock()` and its two uses
  (target pick, follow dead-zone), stale clock comments. Kept: SimClock, astronomy, event/holiday scheduling, relLum/contrast/mix helpers (grep: still shared), debug overlay (opt-in).
  `TUNE.dimStart` 20 -> 22 (comment updated). nightState logic unchanged (already holds black past midnight until civil dawn, alt -6 -> -4).
  Behaviour note: Attn may now pick subjects in the former clock zone (intended). near-black frame is now stars only; the clock's drift is gone, so burn-in protection at night
  relies on the existing view camera drift and dim stars (point sources, ~10 fps) — owner to confirm on OLED/TV that this is acceptable.
Tests (Edge 158 headless, 2026-12-05 local PC timezone, via tools/eval.mjs evaluating nightState with real astronomy):
  21:30 dim1.00 black0 | 22:00 dim1.00 | 22:30 dim0.80 | 23:00 dim0.60 black0 | 23:06 black0.35 | 23:15+ black1.00 | 00:30, 03:00, 06:00 black1.00 | 07:00 (alt -5.7) black0.95 |
  07:15 black0 dim0.80 | 07:30 dim0.99 | 08:00 dim1. Sun alt -6 at ~06:50 => civil dawn, not a fixed hour. (Preview `hour=` sets real clock hours; sunrise ~07:30 here in December.)
  Screenshots (no app errors in any): six views hour=12; north/east/up hour=21; north 22.5, 23.5, 0.5 — no clock/date anywhere; 23.5 shows faint stars only; east 21 correct night scene.
  Director run (?director=1&dwell=10&pan=6) at hour 13 and 21 through transitions: no exceptions. Debug overlay still opt-in (&debug=1 only).
Performance: perf.mjs mean ms/frame (JS only, same method as P1-00): director run hour13 3.76 (noisy; only 1200 steps vs 1800, not like-for-like with P1-00 rows). Clock removal drops a per-frame
  drawImage + a once-per-second 24x8 getImageData readback; no like-for-like before/after rerun of the 8-workload table yet (not claimed).
Storage/migration/release safety: no storage touched. Previews still isolated.
Visual/device checks outstanding: owner TV check of 22:00 dim / 23:00 fade / midnight / dawn at normal speed; confirm no dead-zone feeling where the clock was; other dated previews (Dec 14 meteors) unaffected by this change (not rerun).
Decision/trade-off/blocker: none blocking. New test helper tools/eval.mjs (evaluate an expression in a loaded preview).
Next authorized item: P1-02 (transition geometry) — not started.
```

### Handoff — P1-02 (2026-12-05)
```text
ID/subtask:   P1-02 Transition geometry.  Status: implemented-unverified (owner must watch normal-speed turns; static stills only here)
Changed (index.html): Director.blit() now draws a whole layer as ONE drawImage (was 108 horizontal strips, each with its own offset). Pan: land moves as one piece (oLand = nHop*S1*e;
  was per-row exponent 1.22..0.85 => diagonal shear), near trees keep their own faster whole-piece offset. Tilt: land and near trees translate uniformly (was row-dependent 1.0..1.2 stretch);
  near-tree layer fades out earlier (alF) so its buffer top edge never shows as a flat cut. East foreground hillside prop (drawNearProps) had a vertical left wall at lx=-1.25 that was
  visible mid-turn as a hard light box; its left end now tapers to the ground (lx -1.5..-1.2); resting on-screen shape unchanged. New preview-only controls: `?director=1&goto=<view>` forces one turn
  (re-arms after a resize), `&hold=<0..1>` freezes the turn at that fraction (documented in code comment; no storage writes).
Trade-off (disclosed): row-wise parallax inside a view's land is gone during pans (far ridge and near bank move together); near trees still move faster as whole pieces. Protects upright geometry first, per plan.
Tests (Edge headless, stepped virtual clock, tools/shot.mjs): north>east pan 25/50/75% (buildings/trees upright, soft feathered join, no diagonal shear), north>up 50% (north slides down intact), north>down 50%
  (cutaway rising, intact), west>north 50% (wrap 270/0 style cross, upright). No exceptions. NOT yet checked: other cardinal pairs/180 degree both directions, 0/100% endpoints, resize mid-turn, normal-speed video.
Performance: blit 108->1 draw per layer; director run mean 7.99 ms vs 5.75 ms in P1-00 but NOT like-for-like (director picked different views/phases; old build cannot force the same pair) => inconclusive, no regression/gain claimed.
Storage: untouched. Outstanding: owner normal-speed TV check; remaining pair matrix. Next: P1-03.
```

### Handoff — P1-03 (2026-12-05)
```text
ID/subtask:   P1-03 Existing wildlife motion and human exclusion.  Status: implemented-unverified (owner visual; animal proportion/gait art polish NOT done)
Changed (index.html): FoothillDeer departure `d.face = -this.from` -> `this.from` (deer walked backwards out of frame). Audited DeerGroup (North): enters left facing right, leaves left facing left â€” correct, no change.
  Removed East pedestrians entirely (walker spawn/update/draw, `walkers`, `nextWalker`, `drawWalkers` and its call) and the winter skier in drawSkiLife (lodge smoke/glow/lights, vehicles, lift/tracks, ski-jump kept).
  grep for skater/angler/hiker/rider/passenger/figure found no other visible people. Santa sleigh not touched (checked in P1-06).
Tests (Edge headless): scripted FoothillDeer for both seeded entry sides (from=-1 and +1): entry facing==motion true, departure facing==motion true, group reaches done. East hour=10 train preview: 3000 steps, no errors,
  mean 1.62 ms; South moment=deers hour=16.5: 1800 steps, no errors, fauna=1, mean 0.56 ms. East still at hour 10 (2600 steps = well past prior walker/skier intervals): no human figure visible.
Not done / outstanding: proportions, silhouettes, ground contact, idle posture, gait polish (art pass, needs owner eyes); North deer only enters from the left by design (no opposite-direction variant exists to test).
Storage: untouched. Next: P1-04.
```

### Handoff — P1-04 (2026-12-05)
```text
ID/subtask:   P1-04 Shared ground and historical weather correctness.  Status: implemented-unverified (logic tested with fixtures; owner visual pass over all views pending)
Audit: all surface views share `groundCover()` (smooth(0.04,0.5,S.snowpack), wet, frost); Down/Up read S.snowpack/S.soilWet directly from the same `Ground`. One state, no per-view snow constants found.
Changed (index.html, GROUND block): load validation (typeof+finite+range; null no longer passes isFinite as 0; bad/corrupt => defaults and never overwritten until valid), snowT null = UNKNOWN (was fabricated as 4 h ago => fake tracks),
  snowT from real hourly feed rows only (`wxHistory()`: completed past hours, utc_offset-aware, forecast hours excluded; skipped under ?weather= preview), `groundStep()` extracted, `groundCatchUp()` replays observed hours chronologically
  for a restart/sleep gap (>15 min) and models unobserved stretches as no-snow/no-rain/no-melt decay only (hourly steps, 6 h steps beyond 72 h, capped at 30 days; deterministic), live stepping now applies current weather only to elapsed
  time <=15 min (was up to 72 h), clock-backward drops future stamps, snow/wet preview pins independent (snow pin no longer freezes wet). On startup a gap waits <=20 s for fresh feed data (state held), then replays with whatever history exists.
  Storage format unchanged (snow, wet, t, snowT); legacy records load. `freshSnow` weather field no longer drives Ground.
Tests (tools/ground-test.mjs + tools/ground-fixtures.js, throwaway profile, Edge headless): null snowT => tracks 0; snowT=0 preserved; 24 h history replay (6 h of snow) 0.20 -> 0.546, snowT = end of last snow hour;
  24 h no history: 0.5 -> 0.486, wet 0.5 -> 0.24, snowT stays null; gaps 4 d / 30 d / 365 d finite + deterministic (<0.2 ms); duplicate rows and partial windows OK; forecast-only rows ignored; clock back OK;
  snow pin=1 with rain: wet still moves; wet pin independent. Load cases (valid, null snow, string wet, out-of-range, corrupt JSON, future snowT, missing t, snowT 0): all as intended.
  End-to-end restart (cached feed, network offline, ground saved 24 h ago): held 0.20 at 8 s, replayed to 0.545 with snowT 8 h ago and tracks 1 after 20 s. South snow=0 wet=1 and East snow=0 wet=0 render, no errors.
Limits: feed provides ~24 past hours; older gaps are decay-only (no claimed snowfall). Snow-per-cm scale (0.8 cm/h = intensity 1) and the 15 min gap threshold are my tuning, not measured. Preview isolation unchanged (reads allowed, writes guarded).
Not done: every-view snow=0/1 visual sweep, 'snow->clear' and rain/thaw sequences by eye, DST boundary replay test (offset comes from the feed; not exercised). Next: P1-05.
```

### Handoff — P1-05 (2026-12-05)
```text
ID/subtask:   P1-05 Near-black and lifecycle efficiency.  Status: implemented-unverified (logic/counters verified; real 24 h session and real suspend pending owner)
Changed (index.html): frameBody(): when S.night.black > 0.995 the frame now returns right after updateWorld (weather, ground, astro, event planning continue) â€” no Director.update (except the one-time settle on the Up view),
  no per-view computeLight/lightRefresh/update, no actors, Attn, Sky, Precip, SkyClouds, Fauna, drawScene/overlay, no cache refresh. It still sets the camera (burn-in drift) and draws faint stars at the 10 fps cap.
  Gradual dim/fade (black <= 0.995) is untouched: full scene still runs. Actors/Fauna lists are cleared once on entering black; event spawning is skipped while black (ids not spent, so dawn-time events still start).
  Day rollover prunes S.spawned and East.sched to the ids of the current S.events (today + yesterday tail): spent ids can never respawn. New visibilitychange handler: on return `lastFrame=0` (no dt burst; dt was already clamped to 0.1 s)
  and refreshWeather/refreshAurora (their own freshness guards apply). rAF is browser-paused while hidden; the only timers are the existing 5-min feed checks (no new timers).
Tests (Edge headless, stepped virtual clock; tools/work-count.js, lifecycle.js, bounded.js via tools/eval.mjs):
  Work counters over 300 stepped frames, heavysnow, same page: day (hour 13): updateWorld 300, Director.update 300, computeLight 600, lightRefresh 300, Attn 300, Sky 300, Precip 300, SkyClouds 300, Fauna 300, drawScene 300, drawOverlay 300, 20.5 ms/frame JS(+flush).
  Fully dark (hour 23.5): updateWorld 100, updateGround 100, everything else 0 (100 frames = 10 fps cap), 0.02 ms/frame, 0 canvases built, 0 actors/fauna; director-on variant settled on Up (idle) with the same counts.
  perf.mjs like-for-like (60 s virtual): north idle mean 5.76 ms (P1-00: 6.89 / 6.11 repeat) => no regression; near-black mean 0.03 ms (P1-00: 0.13).
  Dawn restore (hour 6.8, speed 60, pinned and director): black 1.00 -> 0.81 -> 0.45 -> 0.13 -> 0.00 as sun -5.4 -> -4.0 deg, dim recovers, director leaves Up and starts a turn; no errors.
  Resize in dawn: rebuilds buffers (58-119 canvases), no errors. 2 h jump in one step (suspend): first frame 19-61 ms (one frame, includes cache refresh), no burst, no errors.
  Boundedness, 24,000 frames at speed 1200 = 11.1 simulated days East pinned: S.spawned max 10, East.sched max 7, actors max 3, fauna max 2, vehicles max 18, precip 0, no errors (before: ids only ever grew, ~20+/day).
Not verified: real hidden-tab/minimize/sleep on the actual PCs, midnight on a live clock, real 24 h run. Stars in black are static dim points at 10 fps; owner to confirm OLED burn-in acceptable (see P1-01 note). Next: P1-05A.
```

### Handoff — P1-05A (2026-12-05)
```text
ID/subtask:   P1-05A Offline distribution and independent instances.  Status: implemented-unverified (tested on a local http subpath in Edge headless; not on real GitHub Pages; no deployment done)
New file: sw.js (the ONLY added deployment file; relative paths, scope = its folder). Install: fetches ./index.html fresh (cache:'reload'), fails the whole install if not ok, stores it under './' and './index.html' in cache
  `lookout-shell-<VERSION>`. Fetch: only same-origin GET navigations to the page itself, cache-first from THIS release's own cache (query previews reuse the shell read-only via ignoreSearch), else network, nothing stored on miss.
  Weather/Kp and all other requests are untouched (never cached). No skipWaiting/clients.claim: a new release waits and takes over only when every Lookout tab has closed; old caches deleted only on activation.
  RELEASE RULE: bump `VERSION` in sw.js whenever index.html changes, or browsers will not see an update. index.html: registers `sw.js` only on http(s) and only for non-preview loads (file:// and any ?query never register).
Instances / storage: (index.html) `Writer` + Web Lock 'lookout-ground-writer' held for the page life (queued: the next tab takes over when the owner closes); non-owner tabs render but never write ground state; before every write
  the writer re-reads the stored record and ADOPTS any record newer than what it last wrote/loaded instead of overwriting (Writer.lastT). Without Web Locks: tab writes but with the same re-read/adopt guard (best effort, NOT atomic).
  Weather/Kp caches use storeIfNewer (strictly newer fetchedAt only). Previews take no lock and write nothing. Same seeds/HOME for all PCs (unchanged); no cross-PC messaging; local state per PC. No new storage keys.
Tests (tools/offline-test.mjs, tools/tabs-test.mjs; throwaway Edge profile; local server at /lookout/ subpath):
  PASS: online first visit => worker active, 1 cache with 2 entries; offline reload renders; offline ?view=east&hour=12&weather=clear preview renders; offline close/reopen /index.html renders;
  update to v2 installs and WAITS while the running page stays REL1 (no forced reload); after all tabs close the next launch runs REL2 and the old cache is deleted; failed update (index.html 500 during install) leaves
  the old release active, no waiting worker, cache intact, offline still renders; standalone file:// renders with no worker.
  Two tabs: first tab owns writer, second not; writer saves; secondary cannot overwrite; owner closes => secondary becomes writer, next save ADOPTS the newer stored record (0.11, not its own 0.77) then writes normally;
  stale feed cannot replace newer cached feed; preview tab writes nothing and takes no lock. All 8 PASS.
Not tested / limits: first-ever offline hosted visit cannot work (expected, documented); real GitHub Pages path and HTTPS; browser cache eviction; Firefox/Safari; Web Locks absent path (code only, untested); a screensaver that never closes stays on its
  loaded release until restarted (deliberate: no forced reload; owner can decide on an idle-time upgrade later); weather/Kp expiry offline rely on existing staleness fallbacks (not re-tested here); same-seed landmark equality across PCs is by construction (shared seeds), not diffed.
Next: P1-05B.
```

### Handoff — P1-05B (2026-12-05)
```text
ID/subtask:   P1-05B Initial adaptive quality and measured resource ceiling.  Status: implemented-unverified (controller logic + tier effects tested; real-hardware behaviour NOT observed)
Changed (index.html): `Quality` (tiers 0 high, 1 balanced, 2 efficient, 3 minimal), `setTier`, `qualityDecide`, `qualityRec`; frame() now times every rendered frame (2 performance.now calls) for the controller (and PERF).
  Per tier (visual cost only): precipitation particle multiplier 1 / 0.75 / 0.5 / 0.3 (also the overhead 'rad' set); ridge-snow streaming off at tier 2+; internal height cap 720 at tier 3 only (1080 default, 30 FPS unchanged).
  No geometry, seeds, saved state or event changes. Controller: 300 rendered frames (~10 s) per window, excluding near-black and >500 ms gaps (resume); heavy = mean main-thread >25 ms OR >15% frames >50 ms apart;
  3 consecutive heavy windows => one tier down; 12 consecutive light windows (mean <12 ms, <3% late) => one tier up; 120 s cooldown after any change; if a step down follows a step up within 20 min the up requirement doubles (max 144 windows).
  Tier saved device-locally in new key `lookout.quality.v1` {tier,t} (non-preview only; validated on load); previews never read/write it. New preview params: `quality=0..3` (pins a tier, disables auto), `perf` shows tier/tierChanges. `res=` still wins for resolution.
Tests: controller driven with synthetic windows (tools/quality-fixture.js): 2 heavy windows no change; 3 => tier 1; 90 s more heavy inside cooldown no change; after cooldown => tier 2; isolated blips no change; light streak steps up one tier;
  heavy right after a step up doubles the up requirement (12 -> 24); sustained heavy floors at tier 3 (5 changes total, no oscillation). Tier effects (west heavysnow, 300 stepped frames, quality=0..3): precip 353/265/177/106 at a 754 px window,
  ridge on/off as designed, and ground/spawned/event counts IDENTICAL across tiers (0.5502 / 0 / 11). perf.mjs at a 1920x1080 window, west heavysnow: tier 0 mean 3.18 ms, 888 particles, 1894x953, Director buffers 57.6 MB raw;
  tier 3 mean 1.08 ms, 201 particles, 1431x720, 32.9 MB (JS time only; GPU not measured).
Not verified: actual weak PC, CPU/GPU/memory counters (no OS tools used), the real-rAF frame-interval half of the controller (cannot run here), visual acceptability of tiers 2-3 on a TV, stability over hours.
Provisional: all thresholds above are my initial values, not tuned on hardware; owner should watch `?perf=1&debug=1` on the real PCs and report tier changes. Next: P1-06.
```

### Handoff — P1-06 (2026-12-05)
```text
ID/subtask:   P1-06 Director event priority and Up Santa.  Status: implemented-unverified (owner must watch a real Dec 24 or the forced preview at normal speed)
Audit: clock avoidance already gone (P1-01). Existing priority model kept: ambient never pulls (only scored interests do); scheduled events pre-turn using leadMs (turn time + 20-40 s margin); stationary observer/damped gaze untouched.
  Gap found: Santa (Dec 24, planDay, 40 s window, ~32 s crossing) was NOT in Director.EV_VIEW, so the director only reacted after the sleigh existed (a 16-30 s turn would arrive after it left).
Changed (index.html): `santa: 'north'` added to EV_VIEW and weight 9 (train 7, others 6) so the director sets off ~58 s early; Santa.draw: removed the red-hat/white-pompom rider (a recognizable person) and replaced it with a gift sack,
  scaled the whole sleigh/glow/team by 1 + 0.6*wu (~1.6x when looking up; existing warm glow and path kept). No tree ring, no Up.drawGround call, nothing else touched. December eave lights stay on the occupied cabin and town only (code: lines on North cabin/East town; no ranch/West structure lights exist).
Tests (Edge headless, stepped clock): Up Dec 24 19h moment=santa screenshot before/after: sleigh + 4-deer team + glow + red nose visible, no rider, larger. Director.score around the event: north 3.4 until 58 s before, 12.4 'about to begin: santa' at -30 s.
  End-to-end director run (director=1&dwell=10&pan=6, start East 6:23 pm, Santa at 6:26:10 pm): left East 6:25:21 'about to begin: santa', in North and idle before Santa spawned, stayed through the crossing; no errors (pan was 6 s in the preview, real turn 20-40 s is covered by the 58 s lead).
  Calendar vs forced: forced `moment=santa` and the real Dec-24 schedule both reach the same Santa class; Dec 10 19h winterLights=true (East 'December lights' 3.2), Jan 20 winterLights=false; Dec 14 21h meteor rate 1.91/min with radiant, Jan 20 0.00; `?view=up&moment=aurora&kp=7&weather=clear&hour=19` S.aurora 0.82 (kp 7, source preview).
Not verified: visual of strong aurora and Geminids by eye, North counterpart screenshot, the real 6:26 pm actual-calendar run at normal speed, whether 1.6x is the right size (owner call). Next: P1-07 (East winter composition; art, needs owner acceptance).
```

### Handoff — P1-07 (2026-12-05)
```text
ID/subtask:   P1-07 East winter composition (A and B).  Status: audited, NOT accepted. No composition redesign attempted (gate is owner approval of a still frame at TV distance; I cannot supply it).
Audit (East still, hour 10, clear, Dec 5): landscape dominates (ridges, mountains, forest), compact two-story brick/timber Main Street with one steeple/clock-tower, mill + stack + log ponds, ski jump + lift on the left ridge, river/highway/rail band,
  cattle yard, log truck in the foreground, heavy snow-laden foreground trees framing both edges. No humans after P1-03. Scale already modest (town is ~20% of width); I did NOT apply the old 1.3-1.5x scale target (owner wants less town).
Defect fixed: foreground hillside prop (drawNearProps) had a vertical left wall at lx=-1.25 that showed as a hard pale box mid-turn (also P1-02); its left end now tapers to the ground, resting shape unchanged.
Still open against P1-07B (art, needs owner eyes): river banks are plain snow with no rock/ice detail; lower foreground is a wide empty snow band with a fence and truck; telephone poles read as bare sticks; window/streetlight stagger could be richer.
Recommended next step if you want these: one small session each on (1) river rocks/ice edge, (2) foreground snow band detail (drifts, reeds, a few young conifers), (3) pole/light cleanup. Tell me which to do and I will show before/after stills.
```

### Handoff — P1-08 (2026-12-05)
```text
ID/subtask:   P1-08 North winter refinement.  Status: audited, NOT implemented (decision needed).
Audit: calm frozen-edge lake, reflections present and correspond to the peaks/shore, reeds, birch, spit trees, deer/owl/swans exist, chimney smoke + December eave lights on the cabin, cabin centred about 58-66% of width.
Finding: the cabin sits on the FAR shore (G.cabinLx 0.36 on the 'shore' layer) and measures ~4-5% of screen height, not the 11% target; far-shore trees are 2.4-6.2% tall. Scaling the cabin alone to 11% would make it ~3x the height of its neighbouring trees and break perspective;
  reaching the target means moving the cabin to a nearer shore layer, rescaling trees/reflection, and relocating the dock and owl-perch relationship â€” i.e. the Phase 2 shore rebuild this milestone says not to do. I did not fake it.
Not touched: reflections, dock/woodpile/porch light additions, mist/fish-rise (optional). Options for you: (a) accept the current distant cabin for Phase 1; (b) authorise a bounded 'near cabin' rebuild as its own milestone with before/after stills.
```

### Handoff — P1-09 (2026-12-05)
```text
ID/subtask:   P1-09 West lighting / South winter detail.  Status: partial. Not accepted.
Done (index.html, West paint_mid): the 'snow chute' loop fused into a wide pale rectangle with a sawtooth bottom edge in the West midground (visible in the baseline still around x 540-920, y 590-700). Each chute is now a single tapered streak followed by a gap.
  Checked by before/after stills: block gone, chutes read as separate streaks. No performance change expected (fewer triangles).
Audit West: no lake (correct), mature conifer clearing, granite spires with snow gullies, backlit sun glow on the left; foreground trees healthy. Spires are stylised sharp teeth; alpenglow/rain-curtain/cloud-inversion extras NOT added.
Audit South: golden dry grass (snow=0 pin), sagebrush clumps, trail, pines framing both sides, distant forest patches + two small cabins (no lights, as required), moon/sun. Mule deer herd and wind identity already exist from Session B (FoothillDeer fixed in P1-03).
  Not done: patchy-snow slopes tuning, distant herd tracks, extra Wyoming-plains character. Both need your art direction; none are engineering blockers.
```

### Handoff — P1-09A (2026-12-05)
```text
ID/subtask:   P1-09A Down and Up winter polish.  Status: audited, no code change.
Down: at rest the view opens on the surface strip (snowpack, grass, sky) and the cutaway slice opens during the camera move; animals are hibernating sleepers with dim low-contrast silhouettes (existing drawSleeper). Not re-shaded or re-laid out.
Up: stars already twinkle independently (per-star phase, magnitude < 2.5 only), Milky Way, layered clouds, moon and the Santa sleigh render; no tree ring (a low lean skyline only). No tuning made.
Performance protected: no new per-frame work in either view. Owner must judge still frames/motion before this can be accepted.
```

### Handoff — P1-10 (2026-12-05)
```text
ID/subtask:   P1-10 Shared vegetation and final winter consistency.  Status: audited, NOT accepted; no shared-species rewrite attempted.
Checks done: all six views render with no errors; no clock/date; no visible humans (East walkers/skier removed, Santa rider removed); no Up framing trees/tree ring; transitions keep upright geometry; one shared ground helper; December lights only on occupied structures.
Visual verdict is yours: conifer silhouettes look consistent between North/West/South/East (shared sprite code) but foliage is regular and 'stamped'; irregular foliage / organic placement would be a deliberate art pass (shared tree painter), not a bug fix.
```

### Handoff — P1-11 (2026-12-05)
```text
ID/subtask:   P1-11 Phase exit and handoff.  Status: gate NOT passed. Phase 2 is NOT started and not authorised.
What is done and verified here (headless Edge, Windows 11, stepped virtual clock; details in each handoff above): P1-00 baseline + opt-in diagnostics, P1-01 clock removal and 22:00/23:00/civil-dawn timing, P1-02 shear-free whole-layer transitions (+ preview goto/hold),
  P1-03 deer departure fix + East walkers/skier removed, P1-04 ground/history correctness, P1-05 near-black early path + bounded event ids + resume, P1-05A offline shell + single-writer storage, P1-05B quality tiers, P1-06 Santa lead time/no rider/larger in Up.
  Also: East foreground wall fix and West chute block fix (art defects found while auditing).
Final comparable timings (tools/perf.mjs, mean ms per rendered frame, JS main thread + canvas command issue, 60 s virtual, same 8 workloads as P1-00; NOT GPU, NOT real FPS):
  north idle 6.89 -> 5.62 | west heavysnow 3.76 -> 1.61 | east train 3.95 -> 1.71 | up overcast 6.32 -> 7.39 (repeats 6.9, 7.14) | south 0.49 -> 0.50 | down 0.92 -> 1.23 (repeats 1.21, 1.12) | north director/transition 5.75 -> 6.99 (not like-for-like) | north near-black 0.13 -> 0.03.
  Up (+10-17%) and Down (+20-30% on ~1 ms) rose slightly in repeats; cause not identified (no new per-frame work was added to those views; plausible run variation measured at ~12% on north) â€” unexplained, not claimed as noise. Near-black fully-dark work: counters show only world update runs (10 fps).
  Resource notes: Director buffers 57.6 MB raw at 1894x953 (32.9 MB at tier 3). Transitions rebuild layers: ~213 canvases created per transition window and ~55 per 1000 frames under a rapid (dwell 10 s) director over 10 virtual minutes â€” creation churn, live count/memory trend NOT measured.
  No exceptions in: six views x several hours, Dec 24, director soak (~40 transitions), 11 simulated days East, dawn/resize/resume.
NOT done / pending (these keep the gate closed):
  1. Real PC/TV evidence: frame cadence, CPU/GPU/memory on the actual machines (rAF cannot be measured in this automated environment); run `?perf=1&debug=1` on the 8 workloads and record device/browser. 2. Real 24 h run at capped resolution; hidden/minimize/sleep/resume on real hardware.
  3. Owner visual acceptance at normal speed: transitions (P1-02), 22:00 dim / 23:00 fade / midnight / dawn and OLED acceptability of static dim stars (P1-01), Santa size/visibility (P1-06), tier 2-3 look (P1-05B).
  4. Art milestones P1-07 (East B items), P1-08 (cabin 11% needs a shore rebuild), P1-09 (West alpenglow/extras, South patchy snow/herd), P1-09A, P1-10: audited only, need your direction. 5. Hosted offline test on the real GitHub Pages path (+ HTTPS); first-ever offline visit is expected to fail.
  6. Real-time re-check of all fixes on one device; DST replay of ground history; Web Locks-absent path; a long-running instance only upgrades after restart by design.
Rollback / release state: NOTHING committed, pushed or deployed. Pre-work index.html is git HEAD a99d7d6 (SHA-256 3d75b366...60e3 = the P1-00 baseline); working-tree changes: index.html (modified), new sw.js and tools/ (test-only, not for release), documentation files as supplied.
  Release rule: bump VERSION in sw.js whenever index.html changes; ship index.html + sw.js only. Back up local `lookout.*` storage keys before any deploy to a real profile. Saved-data formats unchanged; new device-local key lookout.quality.v1.
Next authorised item: none until you decide. Suggested order: (1) you run the perf/visual checks above on the real screen, (2) decide the art items, (3) then P1-11 can be re-evaluated; Phase 2 only after your explicit acceptance.
```

### Handoff — P1-08 (2026-12-05)
```text
ID/subtask:   P1-08 North winter refinement -> inhabited lakeshore recomposition.  Status: implemented, headless-verified only; NOT accepted.
Baseline/version + files/functions changed: index.html only (+ sw.js VERSION p1-08-1, tools/offline-test.mjs literal). Pre-change copy of index.html kept outside the repo for diff; git HEAD is the rollback.
  New: consts POINT_FRONT/pointFront (Hermite shoreline)/DOCK/G_WIN; North.paint_point (snowy headland, drifts, trodden path, shore stones, driftwood, dry grass, boat bank sliver), paint_stand (6+2 conifers, willows, cabin), paintCabin (3/4-view timber cabin ~11% H: stone footing, log walls with corner ends, covered porch + green door, stone chimney, woodpile, snow roof), paintBoat (hull-up rowboat), dockSprite (diagonal dock, piles, own reflection), drawPoint (mirror of standing objects only, wind/ice-scaled, + layer + dock), occ() (per-day window/lantern schedule), drawCabinLive (window glow, lantern, light spill, Dec lights, smoke). Old far-shore cabin and its clearing removed. Layers 'point','stand' + sprite 'dock'; par.point=1.18. drawIce adds headland ice. Fix: 'trees' refresh tolerates views without pointTrees (East shares North.refresh).
Tests (Edge headless, 1894x953): stills at noon, golden hour, blue hour, moonlit night, heavy snow, ice, deer (moment=deer), East->North turn at 50% (director goto/hold), plus smoke render of east/west/south/up/down: no script errors. Cabin measured 11.0% H by construction (apex 0.110 H), centre x = 67% of width.
Performance (stepped virtual-clock harness, JS main thread only, NOT FPS; 3 runs each, medians): night 19.5h p50 old 2.4-3.0 vs new 3.0-3.3 ms (+~0.4, lit windows/spill); heavysnow p50 2.7-3.2 vs 2.5-2.6; golden 1.8-1.9 vs 1.9-2.0; wind20 1.6-1.7 vs 1.7-1.9. Means are stall-dominated (run noise ~12%+). Canvas creations per refresh cycle +~49 (small tree sprites) - live canvas trend still unmeasured.
Storage/migration/release safety: no storage keys, params or timers added. Release rule applied (sw VERSION bumped); offline-test.mjs literal updated, not re-run.
Visual/device checks outstanding: owner approval at couch distance of cabin size/position, headland shape, dock proportions, reflection strength; transition at normal speed; real-PC timing; no wildlife was added at the headland (deer still use the left spit); no fish rise/mist/roof shed added; Phase 2 hooks only (geometry is seed-free constants, windows/occupancy are day-seeded, nothing persisted).
Decision/trade-off/blocker: reflection mirrors only standing objects about the cabin foot line (physically a roof/chimney/tree-crown reflection, small by design because the cabin sits ~0.05 H inland). Footprints/cleared-path activity not implemented (needs ground history).
Next authorized item: owner review of North; then P1-07/P1-09 art direction.
```

### Handoff — P1-09 West defect fix (2026-12-05, from owner screenshot)
```text
ID/subtask:   West mid-ridge "jagged pale shapes" in heavy snow.  Status: fixed, headless-verified; owner re-check pending.
Cause: West.paint_mid snow chutes drew hard-edged pale triangles, and the gap logic `continue`d past tree placement, leaving a bare stretch of ridge with lone triangles (read as a toothed box in haze).
Change: chutes are now narrow gradient streaks that fade at the tip; gap samples draw normal trees. index.html only (+ sw.js VERSION p1-08-2). Repro: ?view=west&hour=13&weather=heavysnow before/after stills; clear-weather still checked; north/west/east smoke render, no script errors.
East "dark upright shape" check: bottom-left object is a small snow-capped conifer in front of a fence, not a figure (checked at 1894x953; owner window was a different size).
Not done: P1-07 East B items, rest of P1-09, P1-09A, P1-10; owner visual acceptance; real-PC timing.
Next authorized item: owner choice (East town density / West+South extras / headland wildlife).
```

### Handoff — P1-07 (2026-12-05)
```text
ID/subtask:   P1-07 East logging valley recomposition.  Status: implemented, headless-verified only; NOT accepted.
Baseline/version + files/functions changed: index.html only (+ sw.js VERSION p1-07-1, offline-test literal). Pre-change copy kept outside the repo; git HEAD is the rollback.
  Composition: EZ 1.5->1.0 and ETS/MS 1.4->1.0 (the town had been scaled up so it read from the couch; the brief wants it smaller); EAST_CAS Cascade peaks raised/widened (peaks reach ~0.12 H, was ~0.31) and G.far layer top lifted to 0.08 H (peaks were clipped); new East.paint_near (cached): diagonal hillside (eSlopeY: high at left, falling to the right), drift shadows, dry grass, red-osier/willow, half-buried rocks, fallen limb; paint_valley: conifer stands (8 stands, kept clear of hwy/rail/river/buildings); E_RIVER re-pointed to wind. Near trees: 4 (a left cluster 0.6/0.36/0.2 H + one 0.27 H at right) instead of two ~1.0 H framing giants.
  Removed: drawNearProps (rail fence, woodpile, parked logging truck, hill-tree wall), foreground boulder loop, G.hillTrees.
  Night (drawNight/drawSkiLife/drawSkiLights): residential windows light on per-house staggered evening/morning schedules, every other streetlight lit, sign/diner/yard/mill/burner/lodge/ski-light halos 40-60% smaller and dimmer, Bavarian glow halved. Reused unchanged: all buildings, mill, trains, traffic, plumes, wildlife hooks, river/road/rail renderers, ridge/forest layers.
Tests (Edge headless 1894x953): stills at noon, sunrise-ish 7.3h, overcast/heavy snow, sunset 16.3h, dusk 18h, late 21.2h moonlit; north/west/south/up/down smoke render; West->East half-turn at 50%; no script errors.
Performance (stepped harness, JS main thread only, NOT FPS; 3 runs each): East p50 old->new: noon 0.8-0.9 -> 0.4-0.6 ms; heavy snow 1.5-1.8 -> 1.1-1.4; dusk 1.6-1.8 -> 1.1-1.2; train moment 1.0-1.4 -> 0.8-1.0. Canvas creations in the run 194-206 -> 186-194 (fewer big tree sprites).
Storage/migration/release safety: no storage keys, params or timers added; sw VERSION bumped; offline test literal updated, not re-run.
Visual/device checks outstanding: owner approval of town scale, hillside, forest density, river look at couch distance; normal-speed turns. KNOWN: mid-turn W->E (through South) shows a hard vertical seam between East snow and South dry grass; it existed before (the giant framing trees hid it) and is now exposed - needs a soft edge or a ground-colour hand-off if not acceptable. Not done: road/rail still gentle diagonals (not strongly curved), buildings keep their old layout (rows along Front Street), no new buildings/vehicles/wildlife, no plow/school-bus changes, forest stands are static (no sway), mountains are still large smooth faces (no forest-covered lower slopes).
Decision/trade-off/blocker: town is now deliberately small (about 0.65x previous); if too small at couch distance, raise ETS/MS to ~1.15 before touching geometry.
Next authorized item: owner review of East and North; then West/South (P1-09).
```

### Handoff — P1-09 (2026-12-05)
```text
ID/subtask:   P1-09 South winter rebuild ("The Open Country").  Status: South implemented, headless-verified only; NOT accepted. West half of P1-09 still audit-only (except the earlier chute fix).
Baseline/version + files/functions changed: index.html only (+ sw.js VERSION p1-09-1, offline-test literal). Pre-change copy kept outside the repo; git HEAD is the rollback.
  Terrain: sTerr (stepped mesa/escarpment profile), sFarY0/sFar2Y rebuilt (buttes), sMidY0 rolled more. paint_far: strata bands as short segments + erosion streaks + lee snow. paint_mid: dry draws (soft fading folds), ponderosa/juniper only in shelter (130 vs ~1100 triangles), sage, swells; paintRanch (ONE abandoned barn with caved roof, lean-to, broken corral and gate, old track, drifts; never lit). paint_slope: swells, wash, paintOutcrop (blocky strata mesa), fence traces, weathered limb, bunchgrass thinner on windward swells, sage + rabbitbrush, snow only in lee (lee() field) and scaled by groundCover; tufts take the tone of the ground.
  Near trees: 4 symmetric giants -> one lone ponderosa off-centre + a young one + one at the left edge. Removed: far ranch lights (drawLights, Ambient.cabins call) because the ranch is abandoned.
  Live: shadowMask (one cached 288x72 soft field) + drawShadows (2 drifting copies, wind-scaled, cover-gated); drawWind (3 gust bands, ~120 live tufts bending in a travelling wave, blowing snow); drawHerds/herd()/herdAnimal (deer every ~11 min, pronghorn every ~17, computed from S.ms alone: no stored state, no events, no ids, nothing to catch up; hidden in fog/storm/night). Reused unchanged: pineSprite, ribbonFill, S_TRAIL trail/cairn/sign, FoothillDeer close encounter, Fauna, Ground/groundCover, sky/cloud/squall systems.
Tests (Edge headless 1894x953): stills at noon, golden hour, overcast, night (moon), wind weather, snow=0 and snow=1 pins, moment=deers close encounter, herd anatomy crop, East->South and South->West half-turns at 50%, smoke render of all six views: no script errors.
Performance (stepped harness, JS main thread only, NOT FPS; 3 runs each): p50 old->new: clear noon 0.2-0.3 -> 0.5 ms (+~0.2: herd + shadow field), wind 0.2-0.4 -> 0.2-0.3, heavy snow 1.0 -> 0.9-1.1, night 0.3-0.6 -> 0.2-0.4. Canvas creations/MB per run slightly lower (182 vs 184, 223 vs 235 MB: fewer/lighter tree sprites).
Storage/migration/release safety: no storage keys, params or timers added; herd() is stateless; sw VERSION bumped; offline test literal updated, not re-run.
Visual/device checks outstanding: owner approval at couch distance of terrain variety, the mesa outcrop (still a bit banded/geometric), ranch size/readability, herd size, wind and shadow subtlety at real frame rate. East->South seam is now a soft feather (snow fading into dry grass) but still a visible colour change. Not done: coyotes, hawks/ravens/quail/jackrabbits in South, juniper variety beyond blobs, dust, frost on vegetation, distant precipitation, strata on the near wash banks, the far ridges are still very hazy/low-contrast, ponderosa clusters are static (no sway), no seasonal variants.
Decision/trade-off/blocker: snow at snow=1 is patchy by design (never a blanket); if that reads too bare, raise the patch cap (22*cover) in paint_slope.
Next authorized item: owner review of South/North/East; then the West half of P1-09, P1-09A, P1-10.
```

### Handoff — P1-09A (2026-12-05)
```text
ID/subtask:   P1-09A Down rebuild ("The Hidden World").  Status: implemented, headless-verified only; NOT accepted. Up winter polish (the other half of P1-09A) NOT started. Owner brief superseded the earlier "no extended habitat geography yet" note in the P1-09A text; Phase 2 persistence/families were NOT built.
Baseline/version + files/functions changed: index.html only (+ sw.js VERSION p1-09a-1, offline-test literal, tools/shot.mjs gained optional EXPR/PRE env hooks). Pre-change copy kept outside the repo; git HEAD is the rollback.
  World: one continuous section, 4 habitats ~3.6 H apart (D_WORLD): beaver lodge + pond (x -3.6), bear den under a rocky hillside and the big pine (0), woodland roots with chipmunk, larder and vole nest (3.6), open hillside with marmot and ground squirrel (7.2). Terrain/strata are functions of world x (dRoll/dPond/dBase/dSurf/dB1-3/dRocky), so nothing seams. Whole section moved down 0.08 H (D_SHIFT) to leave real surface above ground (snow, saplings, shrubs, reeds, fallen log, stones, lodge dome, far shore across the pond).
  Rendering: tiles (Down.panels, pool of <=4 canvases, one stage per frame via tick/paintStage/stagePaint, cell-seeded scatter so joins match). Tiles are neutral-lit: the ground's darkness is a source-atop overlay on a single scene buffer, so light changes repaint nothing; tiles repaint into a spare only when snow/damp/frost/ice quantise differently, then swap (never blank). Down.release() frees them when Down is neither current nor next (hook in the frame loop).
  Camera: Down.camUpdate - random start habitat on each entry, dwell 150-420 s, eased 25-70 s pan to another (water weighted a little higher), slight vertical drift. New preview param ?habitat=water|bear|wood|hill (pins the camera); ?dwell= and ?pan= now also drive it.
  Animals (cached sprites, breathing = scale at draw time): NEW bearSprite (sculpted body, shoulder/haunch, head on folded paws, closed eye, claws, hind-paw pads, directional fur via furStrokes, rim light; ~26% of screen height), NEW beaverSprite rest + swim and tailSprite; chipmunk/marmot/squirrel reuse drawSleeper via sleeperSprite; vole unchanged. beaverAt(ms): stateless daily cycle (rests in the lodge, slips down the underwater way, swims the pond with bubbles, returns). Removed: the single-screen layout, light-dependent section painting, closed-meadow cache layer (drawClosed is now live, only while the slice opens).
Tests (Edge headless 1894x953): stills of all four habitats at noon, bear night, hill at dusk, beaver swim (forced phase), empty lodge, mid-pan frame (bear<->pond), North->Down at 35%, Down->South at 50%, all six views smoke-rendered; no script errors.
Performance (stepped harness, JS main thread only, NOT FPS; 3 runs each): p50 old->new: clear noon 0.7-0.8 -> 0.5-0.8 ms; night 0.9 -> 0.5-0.7; rain 0.9-1.0 -> 1.0-1.1; pan scene 0.8-0.9 -> 0.5-0.8. Means are higher in the rain and pan scenes (2.6-5.0 vs 1.3-1.4 ms) because tile repaint stages land in frames: worst single stage 3.4 ms, a whole tile 14.6 ms spread over 11 frames. Memory: up to 4 tiles + 1 scene buffer while Down is active (~41 MB raw RGBA at 1920x1080 vs ~19 MB before), released when Down is not active.
Storage/migration/release safety: no storage keys or timers added; beaverAt is stateless; one new preview param (habitat). sw VERSION bumped; offline test literal updated, not re-run.
Visual/device checks outstanding: owner approval of bear size/anatomy at couch distance, den lighting, tunnel look (still blob-lined tubes), identical-looking boulders, pond surface and far shore, pan speed/dwell feel. NOT done: chipmunk waking to eat from the larder, cubs/families/young, animals leaving to the surface, seasonal behaviour changes, persistence, empty/abandoned habitats by season, rain/snowmelt visuals beyond the existing damp front, the empty bedrock lower third (could be compressed), fur on chipmunk/marmot/squirrel (old flat art), beaver kits, bubbles are the only water effects.
Decision/trade-off/blocker: tile memory is the cost of an extended world; tile count could drop to 3 if memory matters more than panning headroom.
Next authorized item: owner review of Down/North/East/South; then Up polish (rest of P1-09A), West half of P1-09, P1-10.
```

```text
ID/subtask:   P1-09A follow-up (Down chipmunk/larder activity + fur)   Status: implemented-unverified
Baseline/version + files/functions changed: index.html (sw VERSION p1-09a-2): Down.chipAt (stateless 240 s cycle: sleep ~74%, wake, nibble, run to larder, fetch a seed, run back, eat, settle), chipRun path, drawLife chipmunk branch, drawSleeper kinds chipup/chiprun/chipcarry, furc() hair strokes on marmot/chipmunk/squirrel; chipmunk tunnel width .022 -> .046 so the animal fits.
Tests (environment, exact preview/fixture, actual result): Edge headless stills with Down.chipAt forced (view=down&habitat=wood|hill&snow=0.6): sleep, sit/eat, run out, at larder, carry back, all read correctly; hill fur visible and subtle; all six views smoke-render with no script errors. Parse OK.
Performance (before/after, sample duration, comparability): not re-measured; new art is cached sprites (3 small + fur baked into existing sprites), draw is one drawImage per frame.
Storage/migration/release safety: no storage, timers or preview params added; offline test literal updated, not re-run.
Visual/device checks outstanding: owner look at chipmunk scale in tunnel (cheated to 0.5x), eye-stripe expression, wake crossfade in motion; marmot/squirrel still flat-shaded apart from fur.
Decision/trade-off/blocker: none.
Next authorized item: owner review; then Up polish, West half of P1-09, P1-10.
```

```text
ID/subtask:   P1-09A Up polish (first pass)   Status: implemented-unverified (headless stills only)
Baseline/version + files/functions changed: index.html, sw VERSION p1-09a-3. Stars: STAR_COL tints, per-star twinkle rate/depth (all stars, stronger near horizon), +700 faint stars clumped along the galactic band (galEq/gCore). MW: now glow + 150 star-cloud patches + 160 dust-lane patches (Up.dustSprite), two passes. Moon: cached moonTex (maria, craters, Tycho rays, limb darkening) replaces three circles. skyPass: eased zenith gradient, softer wider twilight glow. Clouds: paintForm deck ENV fades gradually (no rim), lower deck contrast; updateSheet adds broad thick/thin swells (shT).
Tests (environment, exact preview/fixture, actual result): Edge headless stills: view=up clear moonless night (hour=21/22, moon=new), moon=full, clear noon, overcast noon snow=0.6, dusk 2026-12-10 16.6. Milky Way now textured with dust lanes; moon has recognisable maria; twilight glow softer. Overcast deck still soft/blotchy. Parse OK, no script errors.
Performance (before/after, sample duration, comparability): tools/perf.mjs, 300 warm + 900 steps, JS main thread only, single run each: Up night p50 2.1 ms vs 1.3 ms before (+~0.8 ms: ~400 extra MW sprite draws + 1800 stars); Up overcast p50 1.6 vs 1.8 ms. p95/means dominated by harness stalls.
Storage/migration/release safety: none touched; offline test literal updated, not re-run.
Visual/device checks outstanding: owner look at Milky Way strength/dust size at distance; clear-day zenith still a soft bullseye; overcast deck still blotchy (needs higher-res or different structure); NOT done from the Up brief: cloud evolution/merging, cumulus shading, crepuscular rays review, lightning, eagle underside anatomy, aurora refinement, camera dwell changes, snow/rain depth layers, transition checks, adaptive-quality hooks.
Decision/trade-off/blocker: the Up brief is a large rebuild; this pass covers only the night sky, moon and base gradients. Cloud artwork and wildlife are the biggest remaining items.
Next authorized item: owner direction on which Up area next (clouds recommended).
```

```text
ID/subtask:   P1-09A Up clouds (second pass)   Status: implemented-unverified (headless stills only)
Baseline/version + files/functions changed: index.html (sw VERSION p1-09a-4): Up.FORMS cell sprites 448x280, size 2.0; paintForm 'cell' branch now builds a cumulus from 9 big billows + 30 small ones on their upper rims (soft-saturating kernel sum, flat base, ragged noisy edge), shaded by a base-darkening term + a wide-offset emboss (light from upper-left) so it reads as lit tops and grey bases; updateForms cell count now falls to 0 by cover 0.92 so a lone cumulus no longer floats in front of an overcast deck.
Tests (environment, exact preview/fixture, actual result): Edge headless stills view=up: partly noon, partly 16.4 on 2026-12-10 (cumulus takes the warm dusk tint), wind noon, overcast noon snow=0.6, thunderstorm 15:00. Cumulus now has billowy tops and darker bases; overcast is a deck only. Parse OK, no script errors.
Performance (before/after, sample duration, comparability): tools/perf.mjs 300 warm + 900 steps, JS main thread, single run: Up partly p50 1.3 vs 1.4 ms (old), overcast p50 2.0 vs 1.6 ms (noise; p95/means stall-dominated). Sprite memory for the 5 cumulus +~35% (448x280 vs 384x240, 3 canvases each).
Storage/migration/release safety: none touched; offline test literal updated, not re-run.
Visual/device checks outstanding: owner look at cumulus scale/lumpiness; deck still soft and blotchy (not touched structurally); cirrus untouched; clouds do not yet merge/grow/dissipate beyond alpha fades; no crepuscular ray or sunbreak review; storm/lightning not reworked.
Decision/trade-off/blocker: none.
Next authorized item: owner direction (deck structure, cloud evolution, or wildlife/eagle underside).
```

```text
ID/subtask:   P1-08 North refinement (owner brief: wooded left headland, mountains, conifers, foreground)   Status: implemented-unverified (headless stills only; extensive testing deferred at owner request)
Baseline/version + files/functions changed: index.html, sw VERSION p1-09a-9. SPIT_TOP/SPIT_FRONT now smooth Catmull-Rom curves (catmullPts) describing a wooded left headland with a bay back toward the cabin point; paint_spit rewritten (hazy back, 3 rolling swells with lit crests, clearing, bank, rocks); G.spitTrees now ~40 entries in three rows + bushes with per-tree base, built by 'htrees' refresh (6 sprites per call); new North.bushSprite (willow/alder as dense twig mass, not skeleton); birch fuller; boughMass rewritten (pointed drooping tips, needle sprays, broken snow clumps) so all conifer sprites change (also East/West/others that use it); mtnProfile takes a roundness arg (far range rounder summits), mtnFaces lean/jitter raised, paint_far draws faded buttress wedges + tapered couloirs instead of vertical spine strokes; paint_near gets sculpted drifts, grass tufts, deeper shade. Reflection: land reflected as a soft light band following the shoreline; tree reflections use each tree's own base. Deer route unchanged (lerp of TOP/FRONT keeps them in the clearing). Cabin and dock untouched.
Tests (environment, exact preview/fixture, actual result): Edge headless stills view=north noon clear snow=0.8, golden hour 2026-12-10 16.3 with moment=deer: headland, clearing with grazing deer, mountain ridges and conifers render; no script errors. Not tested: night, rain/fog, ice, turns, resize, East/West/South visual regressions from the shared boughMass/mtnFaces changes.
Performance (before/after, sample duration, comparability): tools/perf.mjs 300 warm + 900 steps, JS main thread, single run: North p50 2.1 vs 1.8 ms; East 0.8 vs 0.7; West 0.8 vs 0.4 (noise-level). Canvas MB 257 vs 251 (spit layer is taller).
Storage/migration/release safety: none touched. Offline test literal updated, not re-run.
Visual/device checks outstanding: owner look at headland scale/water reduction (~25% by estimate, not measured), tree density, bush shape, mountain ribs at distance, drifts read as thin arcs; check East/West tree look after boughMass change; dusk/night/rain/ice states.
Decision/trade-off/blocker: shared boughMass/mtnFaces changes alter other views slightly; revert via git if unwanted. Down entrance/exit art work was paused when this brief arrived and is not started.
Next authorized item: owner direction (resume Down entrance/exit graphics, or more North).
```

```text
ID/subtask:   P1-09A Down beaver-lodge entrance + P1-09 West terrain/woodland (owner briefs)   Status: implemented-unverified (headless stills only; extensive testing deferred at owner request)
Baseline/version + files/functions changed: index.html (sw VERSION p1-09a-9).
 Down: new Down.paintEntrance replaces the blue capsule: a flooded passage cut into the bank (dips below the bed, climbs into the lodge), irregular width (narrow at the chamber, flaring at the mouth), mud rim, clipped to the bank so it opens onto the pond bed; one waterline at D_WL shared with the pond (air pocket + dry chamber above), depth-graded water, light through the mouth, rocks/mud/roots/sticks at the lips. G.hab beaver.wet path and beaverAt's swim route follow the passage; swim sprite nudged down 0.012H.
 West: graniteProfile uses rounded hyperbolic summits (SPN slopes 1.0-1.6) so ridges are broad and joined; paintGranite adds vertical shading and faded rib wedges, softer facets, fewer/shorter gullies; meadow back edge gE moved from ~0.75 to ~0.68 with rolls, G.low.y0 0.68->0.62, meadow ellipse 0.5x0.085 -> 0.88x0.115; a fourth wooded ridge (0.652) plus tree rows down the near ridges in paint_mid; lowTrees cap 100->210 with flank bias, eight groves, clear sightline |lx-0.1|<0.42 and no tree line across the front centre; far/mid trees (cls<2) drawn as plain blits.
Tests (environment, exact preview/fixture, actual result): Edge headless stills: view=down&habitat=water (noon, plus a forced swim phase), view=west noon snow=0.8 and 16.3 on 2026-12-10; smoke renders of north/east/south/up/down with no errors. Perf (tools/perf.mjs 300+900 steps, JS only, single run): West p50 0.6 ms vs 0.5 ms before (an earlier version with per-tree transforms was 1.4 ms and was fixed). Down passage cost is in the cached tile paint, not per frame.
Storage/migration/release safety: none touched. Offline test literal updated, not re-run.
Visual/device checks outstanding: Down beaver swim in motion; entrance at night/rain; West other times of day and weather; East/South not checked for the shared mtn/bough changes from the earlier North pass; fauna routes on the new West meadow not checked.
Decision/trade-off/blocker: none.
Next authorized item: owner review.
```

```text
ID/subtask:   P1-09A Down bear cave and all habitat entrances (owner brief)   Status: implemented-unverified (headless stills only; extensive testing deferred at owner request)
Baseline/version + files/functions changed: index.html (sw VERSION p1-09a-9).
 Zoom: at the den the view pulls back to D_ZB = 0.72 (about 28%); scene buffer is now 1/D_ZB wider than the screen, composited about the ground line, deep rock carried on below; bear camera target x 0 -> 0.32 so den and mouth both show; trunks drawn in the same transform; drawLife range widened.
 Terrain: dRoll gains a low rocky hill over the den (x 0.92). The pine above the den and its roots are gone; the bear mouth is at x 1.12 under an outcrop of 11 overlapping faceted, snow-capped boulders (Down.boulderAt) around a dark arch on bare earth (Down.paintMouths, stage 9).
 Bear passage: wide (w 0.15) descending path, flared at the surface, rock slabs on its walls. Bear den: Down.paintCave, an irregular angular chamber from G.hab bear.cave (blocky ceiling, ragged walls, rough floor), rock slabs, cracks, strata, grit, a heaped grass-and-leaf bed, layered shadow, hanging rock points, daylight spill from the passage. Sleeping bear and its animation untouched.
 All habitats: Down.paintTunnel replaces the stroked tubes with organic polygon passages (flared mouth, edges wander independently, opens exactly at the ground); snow plugs removed; chipmunk entrance moved from the trunk at 3.98 to 4.4 beside a shrub; marmot/squirrel mouths framed by small rocks (squirrel and chipmunk also a shrub); marmot passage wider (0.06). No entrance sits at a tree. Beaver entrance untouched. Shrubs, uneven drifts and bare scoured patches added over the den ground (Down.paintSurfaceExtras, Down.shrubAt).
Tests (environment, exact preview/fixture, actual result): Edge headless stills view=down habitat=bear, wood, hill (noon, snow=0.6); no script errors. Perf (tools/perf.mjs 300+900 steps, JS only, single run): bear p50 1.2 ms vs 1.2 ms before; canvas MB 249 vs 244 (wider scene buffer).
Storage/migration/release safety: none touched. Offline test literal updated, not re-run.
Visual/device checks outstanding: night/rain/frost states of the new cave and mouths; pans into and out of the zoom; the flat bedrock fill under the zoomed scene shows a faint edge; chamber shapes of the smaller habitats are still smooth ovals (only passages/entrances were reworked); wildlife behaviour not re-checked.
Decision/trade-off/blocker: none.
Next authorized item: owner review.
```

```text
ID/subtask:   P1-09 South refinement (owner brief)   Status: implemented-unverified (one headless still; extensive testing deferred at owner request)
Baseline/version + files/functions changed: index.html (sw VERSION p1-09a-23), South only. New helpers South.ribbonIrr, snowPatch, rockBlock; paint_slope (narrow road with ragged edges, wheel ruts, grassy crown, clods; rolling contour swells; five shallow gullies G.gullies with lit lip and rills; terrain-following snow patches; faceted rocks with seat shadow; lobed sagebrush/rabbitbrush with woody stems and soil seat; seed heads in tufts; cairn and trail sign removed), paint_mid (rolling fold shading, snow patches that follow the folds, tufted ponderosa), paint_far (ridge-following snow), paintOutcrop (ledged contour, tilted sedimentary beds with seams, joints, spalls, talus, ledge snow), paintRanch (board texture, corrugated roof ribs, grime, seat shadow), pineSprite (plated bark, limbs that droop then sweep up, ragged tufts of long needles, broken snow clumps).
Tests (environment, exact preview/fixture, actual result): Edge headless still view=south noon snow=0.6 only; no script errors. Perf: see summary.
Storage/migration/release safety: none touched. Offline test literal updated, not re-run.
Visual/device checks outstanding: night/dusk/storm; herds and wind overlay unchanged but not re-checked; pine tufts read slightly angular close up.
Next authorized item: owner review.
```

```text
ID/subtask:   P1-09A Down animal artwork + Down->North transition (owner brief)   Status: implemented-unverified (headless stills only; extensive testing deferred at owner request)
Baseline/version + files/functions changed: index.html (sw VERSION p1-09a-23).
 Bear: den floor widened in build() (floor points pushed toward the walls) so the whole body, paws and head rest inside; forepaws now have a heel, four toes and pale claws; dark contact shadows under each paw and the hind paw; nostril. Marmot and ground squirrel redrawn in drawSleeper (gradient coat, directional fur, tapered tails via the shared taper(), articulated paws, whiskers, speckling, hind foot); soft contact shadow helper ground() used by marmot, squirrel and all chipmunk poses; beaver forepaws gripping the stick with fingers and claws; vole whiskers and a fore paw. All still cached sprites.
 Transition: Down's trunks were standing as poles in North's sky mid-turn; drawSceneDown now draws them at Director-set alpha (Down.trunkFade, faded out/in between 0.1 and 0.45 of the move, reset to 1 after each move frame). North's near-tree buffer in vertical turns now moves with the ground (was 1.2x, so trees slid against it). Camera timing untouched.
Tests (environment, exact preview/fixture, actual result): Edge headless stills: down bear and hill habitats, and ?view=down&director=1&goto=north&hold=0.2/0.5/0.8 (before: tall dark pillars over North's mountains; after at 0.5: none). No script errors.
Performance: not measured (sprites cached; trunk alpha is one globalAlpha).
Storage/migration/release safety: none touched. Offline test literal updated, not re-run.
Visual/device checks outstanding: North->Down direction and other habitats' transitions; the grey Down ground slab sliding under North mid-turn is by design; beaver rest/swim sprites only lightly changed.
Next authorized item: owner review.
```

```text
ID/subtask:   P1-09A Down entrances refinement (owner brief) + roadmap priority revision   Status: implemented-unverified (headless stills only)
Baseline/version + files/functions changed: index.html (sw VERSION p1-09a-23): Down.paintMouths (scuffed bare-earth edge, irregular arch with a gradient and two deeper layers instead of solid black, worn floor lip, rocks bedded in heaped soil with grass at the join via boulderAt soil arg, roots over and beside the opening, species wear: bear claw scrapes and hairs, marmot spoil heap and pebbles, chipmunk/squirrel husks and a small worn path), Down.paintTunnel (passages shade from lit at the mouth to deep inside). Routes, sizes and layouts unchanged. Roadmap: Phase2.md 'Priority revision' section (wildlife first, nothing removed), Phase1.md status line.
Tests (environment, exact preview/fixture, actual result): Edge headless stills view=down habitat=bear and hill noon snow=0.6; no script errors (one black capture was a harness flake and was retaken).
Performance: not measured; cached tile paint only.
Storage/migration/release safety: none touched. Offline test literal updated, not re-run.
Visual/device checks outstanding: wood habitat mouths, night/rain states.
Next authorized item: wildlife-first sequence in Phase2.md; owner to pick the first pass.
```

```text
ID/subtask:   Conifer artwork pass (owner brief; tree artwork only)   Status: implemented-unverified (two headless stills)
Baseline/version + files/functions changed: index.html (sw VERSION p1-09a-23): boughMass rewritten as a limb group (drooping branchlets, layered needle sprays lit on the sunward side, shaded body, snow in broken runs on the upper side of limbs with a few tip clumps) replacing the scalloped lumps and ellipse snow caps; coniferSprite adds per-tree crown bias, uneven tier spacing/width. Shared by North/East/West/South conifers and the ponderosa crown. Placement, scale, density, sprite sizes and caching unchanged.
Tests: Edge headless stills view=north and view=west noon snow=0.8, no script errors. Perf (tools/perf.mjs, JS only, one run): West p50 1.1 ms vs 1.3 ms before (cached sprites; noise-level).
Outstanding: East and South trees not looked at; the few very large foreground trees read slightly scribbly up close; sprite build cost is higher per tree (one-time per light change).

```text
ID/subtask:   Up cloud refinement (owner brief; sky only)   Status: implemented-unverified (stills + one timing run)
Baseline/version + files/functions changed: index.html (sw VERSION p1-09a-23): Up.updateSheet now a 320-wide field (was 176) spread over twelve frames (six slices of the field, six of shading, one putImageData) so there is no frame spike; flattened-dome mapping (vz+0.28) so texture survives toward the horizon; fine octaves evolve slowly with the clock; a thinner, higher veil on its own plane (slower perspective, faster drift) for translucency and depth; silver lining toward the sun on thin edges; deck sprites billowy rather than streaky with sharper edges and lower weight (FORM_A.deck 0.7 -> 0.38). Camera angle, horizon composition, cumulus art and cirrus untouched.
Tests: Edge headless stills view=up overcast noon, overcast dusk, partly cloudy noon; no script errors. Perf (tools/perf.mjs, JS only, one run): Up overcast p50 2.4 ms vs 1.9 ms before, p95 7.3 vs 8.4.
Outstanding: the overcast still shows a soft circular structure round the zenith (haze blending toward the horizon); deck sprite resolution unchanged; evolution/merging of cumulus is still alpha fades only.

```text
ID/subtask:   Pines and mountain snowcaps (owner brief; graphics only)   Status: implemented-unverified (stills + one timing run)
Baseline/version + files/functions changed: index.html (sw VERSION p1-09a-23). West.trunkSprite (foreground pine/fir): 30/26 limbs from 0.2/0.12 up the trunk with fill boughs at the trunk and far side and a three-bough leader, so no bare upper trunk; near-tree sprites are now built one per frame via a new 'ntrees' refresh step and the old sprites stay until replaced (no hitch, no pop). South.pineSprite: 30 limbs from 0.24, extra tufts per limb and a fuller leader. West.paintGranite: stepped facets and blocky snow quads replaced by one continuous snow mantle along the crest (thick on gentle ground, thin on steep), a shaded-side overlay that tapers out at each end, fewer/shorter/fainter gullies. North.paint_far: smoothed, softer snowline and shaded planes closer to the lit ones. Placement, scale, clearing and silhouettes untouched.
Tests: Edge headless stills view=west, south, north noon snow; no script errors. Perf: see summary.
Outstanding: North's exposed rock under the snowline now reads as a darker mass; East not looked at.

```text
ID/subtask:   South ground vegetation (owner brief; ground artwork only)   Status: implemented-unverified (one still + one timing run)
Baseline/version + files/functions changed: index.html (sw VERSION p1-09a-23), South only. paint_slope: single tufts with ball seed heads replaced by fine-bladed bunchgrass clumps (8-16 curved blades per tuft, three colour passes, grouped 2-5 per clump with varying height/lean/colour family, thinner on windward swells); exposed soil and gravel patches (ragged, fbm-placed, angular gravel specks); low sagebrush mats; contour-line swells replaced by soft tonal patches (warm straw, olive, dust, loam). paint_mid: contour folds replaced by soft earth-tone patches. drawWind: live tufts now 7 fine blades. Terrain, road, trees, wildlife, cached layer structure unchanged.
Tests: Edge headless still view=south noon snow=0.5; no script errors. Perf in summary.
Outstanding: dusk/night/storm looks; mid and far layers keep their old grass specks.

```text
ID/subtask:   Lighting and shading pass (owner brief; shared lighting only)   Status: implemented-unverified (three stills + timing)
Baseline/version + files/functions changed: index.html (sw VERSION p1-09a-23). computeLight: overcast keeps more colour (grey mix 0.6 -> 0.4) and a little directional key (0.92 -> 0.86 dimming); moonlight is a weak cool key with the moon's own direction (blend by moon phase/altitude, only when the sun is down); KEYK/AMBK richer low-sun orange and cooler dusk shadows; shade() sky term lights tops more than sides, more under cloud. New castShadow(): grounded shadow thrown away from the sun (longer when low, weaker under cloud, tight dark seat), used under all Wild deer; conifer, ponderosa-adjacent and South rock shadows follow the sun; deer get back light and belly shade; the smaller Down chambers get daylight spilling from the passage plus floor bounce light. Geometry, behaviours, camera, night dimming untouched. No new passes, no new caches; light changes still rebuild only the existing layers.
Tests: stills North dusk (alpenglow), West overcast, South full-moon night; no script errors.
Outstanding: Down bear/beaver/chipmunk sprites keep their own baked shading; cabin and building cast shadows, bark and snow specular, water response not changed this pass; East not viewed.

```text
ID/subtask:   Wild audit corrections   Status: implemented; assertion-checked in a headless page (details in Phase2.md)   Version: sw p1-09a-23
Files: index.html (Wild registry, planDay, Director scoring, Fauna, makeActor), sw.js, tools/offline-test.mjs. Smoke: all six views render with no script errors.

```text
ID/subtask:   Camera attention: glance and focused observation (owner brief; Attn only)   Status: implemented-unverified (scripted in-page drives + one zoomed still)   Version: sw p1-09a-23
Files/functions: index.html Attn (level, z/zt/fx/fy, FOCUS_INTEREST 0.65, GLANCE_COOL_S 150, pick/update/release/reset/maxX/maxY, new zoomPass), frame loop (Attn.zoomPass after drawScene), Wild.attn (moving flag, graze interest 0.5, drinking 0.7).
Behaviour: interest 0.3-0.65 and moving = level 1 glance: at most ~0.013H sideways / 0.004H vertical (about 14 px / 4 px at 1080), 5-12 s, 150 s per-subject cooldown, 12-30 s pause after, no zoom. Interest >= 0.65 (or a focus flag) = level 2: existing orient/observe/follow with up to 0.065H offset, after 2.5 s a slow 5-15% push-in (scaled by interest) about a point 80% toward the subject, eased and speed-limited (rise <= 0.012/s, fall <= 0.02/s), released slowly after the hold, 10-minute per-subject cooldown, 40-90 s pause. No zoom during turns, storms or the dark hours (snaps to 1 while the Director is moving; zoom is never drawn during a move). Zoom is one copy and one scaled blit of the finished frame only while zoomed (reads like canvas readbacks such as lake reflections stay correct); nothing is rebuilt. Director already holds a view while attention is busy.
Checks: forced a drinking-level target: state observing, level 2, z 1.099 after 30 virtual s, offset about 62 px, frame clean with no exposed edges; forced a moving 0.45 target: level 1, offset 12 px, z 1; forced a stationary 0.45 target: stays idle.
Outstanding: real-time feel on a TV, zoom softness of the bilinear upscale up close, interaction with long Director dwell, a zoom pass timing measurement while zoomed, Up view zoom not viewed.

```text
ID/subtask:   Bear den entrance recessed under a rock overhang (owner brief; entrance artwork only)   Status: implemented-unverified (stills)   Version: sw p1-09a-23
Files/functions: index.html Down.paintMouths bear branch only. A backing mass of rock and earth (no gaps), older rocks high behind, a smaller irregular opening (0.14H x 0.06H, was 0.18H x ~0.1H) with layered shadow falling off toward the lit lip and the overhang's own shadow, a lintel, shoulders and front boulders bedded into soil, one snow blanket over the formation, earth and snow running into its foot. Overall height cut to about 0.1H so nothing clips at the tile top. Tunnel route, chamber, cave, other animals' mouths untouched.
Tests: Edge headless stills view=down habitat=bear noon snow=0.6; no script errors. Perf not measured (cached tile paint only).
Outstanding: night/rain look; the overhang reads as a low mound from a distance, not a tall outcrop.

### Transition entry release (p1-09a-24)
- Before any camera turn/tilt, `Attn` now releases gently (subject let go, zoom eased out at up to 0.04/s, picture eased back to centre) and `Director` stays in `prep` until `Attn.settled()`; the old abrupt `z = 1` snap now applies only mid-move or in storms/dark hours. `zoomPass` runs during `prep`.
- Evidence (headless, virtual clock): forced level-2 look with z=1.10, ox=8 px → releasing → returning → z 1.099→1.006, ox→0 over ~25 s, then `move`. Syntax check OK. Not measured on a real PC; no extra per-frame work.
- NOT done: audit of pan/tilt visuals for stretching/exposed layer boundaries (no changes made this pass); offline test not re-run.
- NOT started: Phase 2 wildlife completion for the 13 species (registry expansion, lifecycle, seasonality, Down attention). Remains open; no exceptions waived yet.

### Wildlife completion pass 1 (p1-09a-25)
- Task A started: shared seasonal presence + persistent identities for all 13 species, lifecycle, gated day-plan events, Down attention and empty/young dens. Checklist and explicit exceptions are in `Phase2.md` ("Wildlife completion pass 1"). Headless smoke only (no errors; births/status verified by script); no real-device FPS, no offline re-run. Phase 2 wildlife is NOT complete.

### Wildlife completion pass 2 (p1-09a-26)
- Baby boom corrected, population continuity logic added, deer/pronghorn/swan/vole art and behaviour refinements; details and remaining exceptions in `Phase2.md`. Headless only. Phase 2 wildlife still not complete.

### Wildlife completion pass 3 (p1-09a-27)
- Surface appearances for bear, marmot, ground squirrel, chipmunk tied to the same registry individuals as the underground view; bird breeding, markings and eagle nest; deer trot; beaver kit swim. Details and exceptions in `Phase2.md`. Headless only. Phase 2 wildlife still not complete.

### Wildlife completion pass 4 (p1-09a-28)
- Continuity without immortals, cached surface art, bear gait frames, coats, eagle nest parenting, owlet/juvenile raven, deer gallop and juvenile anatomy, grooming. Details and remaining exceptions in `Phase2.md`. Headless only.

### Movement principle, Up cloud smoothness, evergreen refinement (p1-09a-29/30)
- Shared turning mechanics for wildlife, Up cloud sheet drawn smoothly every frame, cleaner evergreen foliage. Details, evidence and limits in `Phase2.md`. Headless only: Up smoothness and tree look still need confirming on the real display.

### Stages 2-5 and final anatomy pass (p1-09a-31..34)
- Wildlife checklist closure (founding record, nesting, coats, bear, sentinel poses), transitions audit with a bottom-strip fix, dock shortened 38%, consolidated headless validation and the deer anatomy/gait pass. Evidence, the defect found and fixed during validation, and every still-open item (real device, 24 h, swimming/flight mechanics, tunnel walking) are in `Phase2.md`. Phase 1 exit gate P1-11 remains OPEN.

### Stabilization and remaining movement (p1-09a-35)
- Swan scheduler decoupled from ids, wildlife two-tab test (8/8), Up refresh spike fixed (max 1781 → 165 ms, mean 11.1 → 3.7 headless), offline test made robust, half-turn silhouettes with head-led deer turns, burrower gaits, owl banking/landing. Implemented vs tested vs open items and the real-device list are in `Phase2.md`. P1-11 stays OPEN.

### p1-09a-36
- Fixed a drawing exception that froze scenes (deer gallop), added a per-frame fault guard, sped up attention release before turns, tunnel traversal, beaver swimmer, raven wings/landing. Details and open items in `Phase2.md`.

### p1-09a-37
- Audit findings corrected (guarded updates/layers with fault counting, sprite continuity, raven argument order, walking poses and tunnel pace, return to shelter, bear tunnel, beaver lodge, head-on deer turn, regression checks). See `Phase2.md`. Real-device acceptance still outstanding.

### p1-09a-38
- Head-on turning views for swans, beaver, bear, marmot and squirrel; pose-sheet defect fixes (marmot legs, swan feeding head, raven wing, bear tunnel size). Details in `Phase2.md`. Headless only; real-device acceptance outstanding.

### p1-09a-39
- Redrawn bear rearing pose, tunnel lift for the bear, layered nests with parent preening, owl preening, raven pair and roll, beaver paddling foot, swan arc turns. Evidence and outstanding items in `Phase2.md`. Headless only.

### p1-09a-40
- Restored the eagle neck in `Wild.nest()` (a comment had swallowed it); raven rolls are occasional and the companion is a present persistent raven with its own markings. See `Phase2.md`.

### Phase 1 closure pass (p1-09a-41) — baseline p1-09a-40; wildlife frozen (no wildlife changes this pass)
**Status: Phase 1 is NOT accepted and NOT closed.** This pass reviewed P1-11, tightened what could be tightened without owner direction, added static validation and re-ran the release regression set. Everything below is headless/logic evidence; the owner's real-display checks (next section) are what close the gate.
- **P1-11 review (item by item):** (1) offline launch, update recovery, independent instances: re-run, 9/9 offline, 8/8 two-tab ground, 8/8 two-tab wildlife, 6/6 wildlife persistence, preview isolation unchanged: *verified headless*; hosted HTTPS path + owner PCs: *outstanding*. (2) adaptive quality: controller fixture passes (its own "11 light windows" expectation was off by one because the preceding blip test ends on a light window; the controller was right, the fixture text is corrected); real weak-PC behaviour: *outstanding*. (3) six winter compositions: stills swept for all six at noon (clear, snow 0.8), no defects found; items needing owner art direction remain (below). (4) comparable timings and 24 h run, TV checks, owner day/dusk/night/22/23/dawn review: *outstanding* (cannot be produced here).
- **Landscape polish:** nothing new that I could confirm as a defect; the open art items from the P1-07..P1-10 handoffs (East B items, West alpenglow/extras, South patchy-snow/herd direction, Up sky) need the owner's direction and are NOT done: they stay *outstanding*. One observation for the owner: in Up at clear noon the sky shows a darker elliptical zenith blotch ringed by a paler band; it is the intended zenith gradient but reads as a soft circular structure (the same effect noted earlier under overcast); say if it should be flattened.
- **Transition defect corrected:** the feathered join between two horizon views in a pan was 0.12 H wide and left a visible vertical edge where the incoming land layer begins (east→south at 50%); widened to 0.22 H (`Director.renderMove`, `F`), which softens the join without changing horizons, timing or buffers. Re-checked this pass: east→south, south→west, west→north and up→north at 50%, north→south at 25% and 75% (earlier passes: north↔east, north→up, north→down, up→down, down→north): no stretching, black seams or horizon jumps; a faint vertical edge between two very different land layers can still be seen at mid-pan (south/west at 75%): for the owner to judge on the display.
- **Performance, caches, stability (headless, JS main thread only):** `work-count.js` (300 frames north): near-black runs only `updateWorld`+`updateGround`, no canvases built in steady state, every per-frame subsystem called once per frame; short soak (`bounded.js` variant, 1800 frames at 200× speed on East, ~0.1 simulated day): spawned ids ≤ 3, East schedule 0, actors ≤ 2, fauna ≤ 1, no errors (the full 24 000-frame soak was not run: too slow here). Earlier measured means: north 5.2, west 2.6, south 1.9, down 1.8, up overcast 3.7 ms per frame; JS heap flat at 10 MB over 2000 frames. Not measured: canvas/GPU memory, cache rebuild counts over hours, real cadence.
- **Static validation added:** `node tools/lint.mjs` (no dependencies, no runtime code): compile check; assignment to a `const` (including destructured consts) in the same or an enclosing scope; a `//` comment that appears to have swallowed code; calls with more arguments than a top-level function declares; `debugger`; `sw.js` VERSION equals the literal in `tools/offline-test.mjs`. It catches the three defect classes that bit this project (const `y` in the deer draw, comment-swallowed neck statement, `drawRaven` argument order) in a synthetic test file and reports 0 errors / 0 warnings on the current `index.html`. Heuristic tokenizer, not a parser: treat a hit as a prompt to look. Also `tools/codemap.py` regenerates `CODE_MAP.md`.
- **Release regression set run on this build:** lint 0/0; offline 9/9; tabs 8/8; wild-test 6/6; wild-tabs 8/8; storage isolation (`storage-iso.mjs`: keys unchanged); fixtures: ground-test (all cases as expected), quality-fixture (all as expected after the expectation fix), work-count, short soak.

#### Owner acceptance checklist — actual display (tick each; Phase 1 closes only on your statement)
**Setup:** the real PC and screen you will use, normal mode (no query string), browser and OS noted, target 1080 internal height at 30 FPS. Open the page once while online first. For diagnostics only (not for normal display) use `?perf=1&debug=1` in a separate tab and read the yellow line.
1. **Performance (real hardware):** with `?perf=1&debug=1`, watch 10 minutes in each of North, West, South, East, Up (overcast) and Down, plus 10 minutes of the director running: record interval mean and p95, processing ms, canvases, MB. Pass target: stable ~30 FPS, no visible stutter, processing comfortably under ~25 ms. Note the tier chosen by adaptive quality and whether it oscillates.
2. **Visual continuity:** every turn between all six views in both directions (including north↔south and east↔west, and Up/Down from every side): horizon stays put, no stretching, no black seams, trees stay upright, the join between two scenes is acceptable (see the faint edge noted above), no repeated landmarks, the picture settles at the end; any camera "attention" push-in releases smoothly before a turn and never delays one for more than a few seconds; scenes keep changing over an hour (they did stop once: the cause was fixed at p1-09a-36).
3. **Scenes at normal speed:** day, dusk and night in each view; 22:00 dim, 23:00 near-black, midnight, civil-dawn recovery; no clock, date or text anywhere; no visible people anywhere (the distant Christmas sleigh excepted); the shared snow ground agrees between views; Up sky (the zenith blotch above), moon, stars, clouds move smoothly (the cloud stutter fix needs your eyes); the new wildlife looks natural (deer, bear, burrowers, beaver, swans, birds) with no flicker, floating or freezing.
4. **Offline operation:** (a) hosted: load the real URL once online, then disconnect and reload, close and reopen: it must render with no blank screen; (b) the downloaded standalone `index.html` opened from disk with the network off: renders, no worker needed; (c) an update: deploy a new version, confirm the open tab is not forced to reload and the next launch runs the new one with saved data intact; (d) two PCs: independent worlds, no interference; two tabs on one PC: only one writes.
5. **24-hour stability run:** one instance at the capped resolution, display set to never sleep, for at least 24 h: note start/end time; in the morning confirm it is still animating, scenes still change, dim/black/dawn happened on time, memory (Task Manager) has not grown steadily, frame rate and tier unchanged, nothing froze. Also: minimise/hide for an hour and resume (no burst, no reset), and a sleep/wake cycle.
6. **Decide:** record "accepted", "accepted with these items", or the list of fixes; the open art items (East B, West alpenglow/extras, South patchy snow/herd, Up sky) need your direction or an explicit waiver. After acceptance Phase 2 beyond the wildlife slice still needs your authorization; before any deploy, back up `lookout.*` storage and keep a rollback copy of the previous build.

### p1-09a-42
- Lying deer anatomy corrected after an owner report (haunch, visible knee/hock and hoof, rump lower than shoulders); details in `Phase2.md`. Phase 1 remains open.

### p1-09a-43
- North dock halved at the owner's request (see `Phase2.md`).

### p1-09a-44
- Up overcast: the base cloud sheet no longer ends on the horizon circle (clouds now continue to the screen edges) and the heaped clouds are smoother. See `Phase2.md`. Real-display check needed.

### p1-09a-45
- Down transition redesigned: the landscape lifts away at full strength while the real cross-section is attached beneath it (no fades, no closed plane, no wipe); see `Phase2.md`. Needs the owner's eyes on the real display.

### p1-09a-46
East (and shared Cascades `G.cas`) mountain texture (owner request: "more texture"). Painted once into the cached far layer, clipped to the silhouette: fine couloirs with a snow edge from each summit, brighter/darker ridge-spine crests, ragged strata bands, 3200-speck grain. No per-frame cost (cached layer only; rebuild cost not separately timed). Verified: headless stills at dusk and noon, lint 0/0, offline test PASS (headless). Outstanding: owner visual acceptance on the real display.

### p1-09a-47
Down visual pass (owner reference board; painterly, no new species/habitats). Cached tile stages only, no per-frame cost: fine soil grain, crumbs and mineral flecks per layer, wavy strata, moisture patches darker near the pond; branching tap roots (forking, thinning) through topsoil/subsoil; rocks get a lit top face and crack; chambers get crumbled irregular edges, crumbling walls and a mounded grass/bark bed; beaver plunge pool redrawn as a recessed hole whose water stands at the pond level (D_WL), matching the flooded passage's waterline, with a packed-mud lip. Chipmunk: ordinary walking is a low even scurry (Down bob 0.004H→0.0013H at lower rate; surface hop/squash scaled to ~30%), full short bounds only in bursts of running. Verified: headless stills (beaver, woodland habitats), lint 0/0. Not run: offline test, perf timing of tile build, real display. Outstanding: owner visual review.

### p1-09a-48
North visual overhaul toward the owner's reference (North only; East/West/South/Up untouched). Mountains: the triangular faces and wedge/couloir streaks are gone; replaced by a once-per-size warped, ridged height field (`mountainTex`, three small alpha masks) lit from the left, tinted and upscaled at layer paint, giving lit faces, shaded faces and irregular rock instead of snow. Forest: ridge conifers on the mid ridge line, valley mist in the folds, more varied far-shore tree heights. Shoreline: white crest/contour strokes removed (spit, near drifts), earthier banks, `shoreLife` adds bare earth, red/brown low shrubs and dormant grass to spit, cabin point and near bank. Lake: bluer-green water tint in `drawLake`. Verified: headless stills midday and dusk, lint 0/0. Not done: offline test, timing of `mountainTex` first build (expected tens of ms once per size, not measured), real display. Not changed: cabin timber/chimney detail, clouds (shared sky), reflections' distortion, foreground tree art. Outstanding: owner visual review.

### p1-09a-49
Three owner requests, one build.
- **Up sky (performance first):** the cloud sheet was regenerating every frame in 12 slices; it is now a cached texture, shifted by the re-projection each frame and regenerated (still over 12 frames, old texture kept until the swap) only when the shift exceeds ~14 px, the light/cover signature changes, or it is 150 s old; fine-detail time evolution removed (it popped at the swap). Sheet 320→240 wide; formation textures smaller (cell 320x200, deck 320x190, scud 224x96) and fewer (4/4/3); decks get the same cheap down/up-scale softening; lightning now lights the cloud pixels (source-atop) only while a flash is active. Headless perf (`tools/perf.mjs`, Up overcast, main-thread only, 900 steps): p50 4.2→1.8 ms, p95 13→6.5 ms, frames >33 ms 40→22 (start-up painting spikes remain; headless max ~2 s is load, not steady state). Not measured on the real display. Visual: only partly-cloudy and moonlit stills checked; the storm preview did not show a storm, so storm/rain/sunset looks are unverified. Shapes of the cumulus (heaped puffs, a few detached blobs) and deck fade-out discs are unchanged.
- **North mountains:** relief reworked to broad lower-frequency terrain: continuous lit/shaded faces, snowfields broken by irregular exposed rock that grows with depth and steepness, lit faces dimmed on rock and by actual light (dusk, moonlit stills checked). No new per-frame cost (same three cached masks).
- **East (partial):** the range reuses North's relief (`paintRelief`/`mountainTex`, my earlier vein texture removed); white outline along the hills removed; conifers in clumps along the hill crest and valley mist added. NOT done: town architecture, layout (downtown/residential/mill district), woodland clusters replacing the evenly spaced foreground conifers, orchards/roads/rail integration, street lighting, foreground rocks/terrain. Outstanding: owner visual review; offline test not re-run.

### p1-09a-50
East overhaul, second pass (valley/near layers only; East only, mountains kept). Valley floor: woodland now grows in Gaussian clumps around sub-centres (open snow between) with mixed forms — narrow spruce, broad fir, taller pine, bare alder/aspen with twig crowns, low brown/red shrubs — and size variance, instead of evenly scattered identical conifers (counts x1.7 to keep stands dense). White terrace and slope-edge contour strokes removed (soft shaded benches instead). Rail: low embankment under the line and sleepers. Near hillside: bare-earth patches, grass and shrub clumps grouped by noise, more osier clumps, white edge stroke removed. All painted into existing cached layers; no per-frame change; scheduled trains/traffic/mill/wildlife code untouched. Verified: one headless noon still, lint 0/0. NOT done: new architecture (rooflines, porches, storefront variety) beyond what exists, downtown/residential/mill-district re-layout, orchard rework, street-lamp and window-light retuning, night/dusk views not re-checked, offline test not run. Outstanding: owner visual review.

### p1-09a-51
East town pass (buildings, layout, orchards, lighting; East only). `bldgDetail` (painted with each building into the cached valley layer): clapboard, brickwork (courses + staggered joints), vertical barn boarding, stone footing, eave shadow, doors with steps, brick chimneys with snow caps, shop display windows with mullions and a recessed door (`glassRect`, shared with the night pass). Layout: a mill district east of the mill (gate office, two long weathered drying/planer sheds, a small shed) and a row of five company cottages along the highway beyond it, added as ordinary static buildings (no route, train or schedule code touched). Orchards: uneven spacing and size, missing trees, rows that follow the ground, bare forked-twig crowns. Lighting: window glow 0.7→0.5, streetlight bulb/halo ~20% lower, warm shop-window glow at night (dimmer when the shop is unlit). Verified: headless noon and dusk stills, lint 0/0. Not done: new roof forms (hip/gambrel) and porch depth beyond the existing, residential re-terracing along contours (existing hillside homes unchanged), a dedicated mill-yard structure set, offline test, perf timing (static painting only). Outstanding: owner visual review.

### p1-09a-52
West overhaul toward the Blewett Pass reference (West only). Range: ribs, mantle and gully streaks replaced by North's sculpted relief (`mountainTex`/`paintRelief` on West's own ridge, cached) with the alpenglow and sun-rim passes kept. Ridges: valley mist between the wooded ridges; the artificial snow-chute streaks switched off. Foreground: the maintained-looking trail ribbons removed (low slope and near bank, and the tracks drawn along it; the fox prints in `paint_near` remain), moss on boulders, two more boulders, exposed roots at the foot of the framing trees, a second fallen trunk, shrub/grass/twig/cone litter kept to the margins so the centre clearing stays open for wildlife. All in cached layers; no per-frame change; wildlife, habitat, weather and camera code untouched. Verified: headless dusk and noon stills, lint 0/0. NOT done: mature-evergreen branch/bark redesign (the near conifer sprites and mid-ridge trees are unchanged), a second overlapping distant range, warm filtered light shafts through trees, organic snow draping on rocks/trees beyond the existing, offline test, perf timing. Outstanding: owner visual review.

### p1-09a-53
West second pass (West only; the earlier foreground, clearing and wildlife untouched). Foreground evergreens (`trunkSprite`, cached per tree): drooping needle sprays along every limb so the branch structure shows through the foliage, snow on some limbs only and in irregular patches, more bark furrows plus lichen/moss and knots, snow along the top of the exposed roots. A second, hazier range (`G.back`, same cached relief) stands behind and between the near peaks. Near peaks: more exposed granite (rock bias 0.12, rock bands stretched along the slope; North/East unchanged). Light: seven faint warm shafts slant down from the low sun through the trees, gated like the existing crepuscular rays (low, clear sun), so no cost otherwise; ~7 gradient fills per frame when active (not timed). Snow: lodged on boulder ledges, along the tops of the roots and over the fallen trunks and broken limbs. Verified: headless noon and low-sun stills, lint 0/0. Not done: rock still reads as soft blotches rather than hard granite faces; the mid-ridge and meadow-edge tree sprites (`coniferSprite`, shared with North) unchanged; offline test and perf timing not run. Outstanding: owner visual review.

### p1-09a-54
South overhaul, first pass (South only; wildlife, herds, ranch position/art, road and camera code untouched). Snow: a real snowpack in `paint_slope` and `paint_mid` scaled by `groundCover().snow` — broad drifts banked in the lee of the swells (shadowed edge + lit top), windswept crests left bare so golden grass shows; far escarpments carry more lee snow; haze lying in the plain's folds. Formations: two more sandstone outcrops (left and right) and taller, steeper-sided outcrop profiles. Vegetation: low sage mats and sagebrush now grow in sheltered groups (noise-gated, varied sizes) instead of an even scatter. Foreground: four big weathered boulders with snow banked against them and four heavy sagebrush clumps at the margins. All in cached layers; no per-frame change. Verified: headless noon and sunset stills, lint 0/0. NOT done: outcrops still read dark and rounded rather than layered, glowing sandstone; ranch buildings not re-detailed (weathered timber, roofing, broken fence unchanged); new ponderosa/juniper placement and exposed roots not added; deep drifts around fences; stronger sunset lighting; wildlife grounding/spacing untouched; offline test and perf timing not run. Outstanding: owner visual review.

### p1-09a-55
South second pass (South only; snowpack, terrain, vegetation distribution and road kept). Sandstone: warmer, more saturated bedding palette; a shadow cast under each hard ledge; a sun-facing warm glow and cool shade on the far flank scaled by sun height and cloud (repainted with the light, so night stays dark). Ranch (cached): silvered/weathered board variation, diagonal brace, window with a hanging shutter, corner posts, fascia and broken rafters, rust streaks and holes in the iron, sagging wire and fallen rails on the corral, drifts against the walls, along the corral and lying in the caved roof. Trees: ponderosa gets a tapering trunk, plated bark, flared exposed roots and limbs reaching each tuft; junipers a twisted multi-stem trunk, lobed foliage and berries; both a little snow at the foot. Fences: lee drifts at every post. Herds: wider, less regular spacing and row offsets (positions only; behaviour code unchanged), a ground shadow and snow at the hooves. Verified: headless sunset still, lint 0/0. NOT done: the three near ponderosa sprites (`pineSprite`) not changed; sandstone still smooth-edged rather than hard fractured faces; ranch is small on screen so detail is subtle; night look not re-checked; offline test and perf timing not run. Outstanding: owner visual review.

### p1-09a-56
Cross-scene polish (owner brief: refine, no new features). Surveyed all six views in headless stills, then fixed the artifacts that repeated across scenes: (1) side-view clouds (shared by North/East/South/West) were sausage-like blob rows; now heaped cumulus with smaller shoulder billows on a flattened base, plus ~30% long low ragged wisps (still the same 16 cached sprites); (2) the crepuscular ray fan (West, South, shared `drawRays`) was a hard stripe pattern; now fewer, broad, overlapping, uneven, fainter shafts (same cost); (3) the shared mountain relief (`mountainTex`, North/East/West) showed round crater-like rock spots; rock is now stretched along the slope with a softer threshold. Verified: headless stills of North and West after the change, perf harness (`tools/perf.mjs`, main-thread only) North p50 4.2 / p95 6.7 ms and South p50 0.9 / p95 1.7 ms, no page errors; lint 0/0. NOT done / remaining: rock still reads as soft blotches (not hard granite faces); Up's lone cumulus and its detached puffs; wildlife movement, reflections, transitions and night colours not re-reviewed in this pass; offline test not run; no real-display evidence. Engineering backlog untouched as instructed. Outstanding: owner visual review.

### p1-09a-57
Lighting consistency pass (all uses are repaint-time; no per-frame change). Surveyed night in all six scenes and twilight in West, then fixed what glowed or was lit wrongly: (1) North's pale oval "drift shadows" and highlight ellipses glowed at night — a shadow colour is now never lighter than its snow, and fixed white mixes (`mix(snow, white, k)`, 4 places: North spit/near, West foreground, East bench) became `scl(snow, …)`; (2) South's sage mats/dots and ranch/outcrop highlights used fixed bright colours that glowed at night — now light-aware (`sageL`/`sageP`, outcrop highlights scaled by daylight); (3) West larches carried a fixed tawny tint that glowed — now scaled by ambient light; (4) West alpenglow concentrated on the high snow and fading to cool shade on the lower faces instead of a uniform salmon wash; (5) Down: the sky's light now thins with depth (top of the ground lit, deep rock dimmer) with the existing never-black darkness kept. Verified: headless night stills (North, South, Down) and West twilight, lint 0/0. NOT done: contact shadows for the individual wildlife sprites (only the South herds got them earlier), East night/dawn views not re-surveyed, moonlit cloud edges in Up, twilight in East/South, offline test, perf timing, real-display check. Outstanding: owner visual review.

### p1-09a-58
Water pass (North lake `drawLake`/`drawIce`, and the beaver pond in Down). Reflection distortion now uses non-repeating noise instead of a sine ladder, and grows with rain (and a little with snow) as well as wind, with the reflection slightly fainter in rain. Shallow water: three soft strokes of a daylight-scaled bed colour along the near shore fade into deep water (no drawn line). Ice: takes on the snow's colour as the snowpack grows; its bright outline replaced by a soft shadow where it meets open water. Down: faint uneven ripple bands and a greener shallow tint just under the pond surface (cached in the tile; waterline, lodge entrance and plunge pool geometry unchanged). Per frame: three extra strokes (~100 points each) in `drawLake`; the rest is repaint-time. Verified: headless North calm, rain and snowy stills and the beaver pond still; lint 0/0. NOT done / limits: the iced state was not visually confirmed (the `ice` preview did not change the still); reflection still mirrors the land buffer as before (wildlife/structures follow it only as far as that buffer contains them); no live ripple animation in Down; no precipitation rings in the underground pond; offline test, per-frame timing, real display. Outstanding: owner visual review.

### p1-09a-59
Wildlife grounding pass (the owner's brief was cut off mid-sentence after "Do not introduce new"; the visible requirements were followed, no new features added). New shared `groundShadow(c, x, y, rx, ry, k)`: a small contact-occlusion patch under every standing animal, plus a cast shadow that falls away from the sun, longer for a low sun and fading with cloud and at night (from `L.key`, `L.sunDir`, `L.oc`). Applied to deer/pronghorn/fawns (`deerAt`, wider when lying, narrow when seen head-on) and to the den animals on the surface (`drawCritter`: bear, marmot, ground squirrel, chipmunk; faded while rising out of or sinking into a burrow). Behaviour, movement, ages and persistence code untouched. Verified: one headless West still (deer pair show contact shadows), lint 0/0. NOT done: no new movement/gait changes this pass (turning, bounce, sliding and limb work were addressed in earlier builds p1-09a-34..45); shadows not added for birds, swans or the underground animals; the odd deer neck pose seen in the still is existing artwork, not touched; offline test, perf timing, real display. Outstanding: owner visual review, and the rest of the owner's brief if it was longer.

### p1-09a-60
Deer neck correction (the one defect identified in p1-09a-59's review). The neck was a single constant-width stroke on a quadratic that kinked against the head as the head swung between alert and grazing; it is now one tapered cubic shape (thicker at the shoulder, thinner for a fawn) that arches up and forward when alert and sweeps down to the ground when grazing. The grooming pose keeps the old curve (its head sits against the flank). Verified: headless West still (adult and fawn grazing, no kink, nose to the snow), lint 0/0. NOT done / not observed this pass: no other sliding, bounce, turn, transition, underground-grounding or swimming defect was observed in the stills reviewed, so nothing else was changed; a stepped motion check of lying down/standing up and swimming was not run. Offline test, perf timing, real display outstanding.

### p1-09a-61
Sky/weather polish (Up formations and sheet; scenery, wildlife and camera untouched; the p1-09a-44/46 cloud optimisations — cached sheet regenerated on demand, smaller textures — kept). Cumulus: base heaps are now larger, closer together and joined by bridging billows, and satellites sit only on the upper shoulders, so no detached puffs; the lone cloud now reads as one body. Night: thin cloud edges glow cool and pale toward the moon (strength by moon phase/height, only when the sun is down) instead of nothing; the sheet regenerates when the moon state changes. Weather/texture changes: when the cached sheet is replaced the outgoing texture is kept and faded out under the new one over ~0.9 s (one extra small drawImage during the fade only), so cover or light changes no longer pop. Overcast/rain/storm: the radial "streets" striping that looked like a swirl was cut by more than half. Verified: headless Up stills for partly cloudy, overcast, thunderstorm, snow, rain and a moonlit night (all render; no storm flash caught in a still), then partly cloudy again after the fix; lint 0/0. NOT done / not verified: lightning flashes and sunrise/sunset skies not captured; the crossfade and moon rim were not seen in motion; the side-view (N/E/S/W) cloud sprites were not changed again; no frame timing (headless main-thread only, not run this pass); offline test and real display outstanding.

### Transition check after p1-09a-61 (no code change, no version bump)
Moving-sequence check with `tools/transition-profile.js` (headless, 96x54 per-frame change, 6 s moves, 30 FPS virtual clock) on the current build: north→east, east→west, north→south, west→up, up→west, up→down, south→down, down→up. All eight finish on the target view with 0 Faults. Seven show a smooth ramp with no isolated spike beyond a 2.5–2.8 step in the first frames (ease-in) and one 2.8 step at p≈0.16 in south→down. down→up has small one-frame steps (3.8 and 7.7 at p≈0.36, 2.6–3.1 at p≈0.69–0.75) and a 5.9 step in the very last frame (p=1.0, the hand-over from the move composite to the idle view), localised to the bottom sixth of the screen. These are the same "few one-frame steps ≤8, untraced" recorded for p1-09a-45, not new; I tried to localise the final step by capturing the two frames but the capture did not return, so the cause is NOT identified and nothing was changed (observed-defects-only; a guess at the Up camera/attention hand-over was not made). Not checked: wildlife attention movement timing, lighting continuity across a turn at dusk, real-display smoothness. Outstanding: trace the down→up final step (compare the move composite and idle Up frames pixel-wise) before changing camera code.

### p1-09a-62
Final artistic consistency pass. Surveyed all six scenes together and fixed the two defects that stood out across scenes: (1) the shared mountain relief (North/East/West) still showed round, dirty-looking dark smudges; the rock and shade masks are now weaker (rock alpha 235→170, shade 190→135, rock tint 0.85→0.7), at a lower frequency, so the ranges read as clean snow slopes with soft shading and subtle rock tone (less rugged than before: ruggedness traded for no stains); (2) South's sandstone outcrops read as barrel-vaulted domes; their profile is now a flat-topped mesa with steep sides and stronger ledge steps. Same cached layers, no per-frame change. Verified: headless East and South stills, lint 0/0, six-scene survey before. NOT changed / still visible: side-view clouds are still soft pill shapes; East's right-hand foreground conifer stands are still fairly uniform; South outcrops are still a muddy brown rather than glowing sandstone; the single Up cumulus is whale-like; the exposed-rock look on the peaks is now minimal. Offline test, perf timing, real display outstanding.

### p1-09a-62 baseline established (documentation only)
Consolidated status block rewritten to make p1-09a-62 the winter-world stabilization baseline; the p1-09a-37 block is kept below it as history. No application code, version or tests changed in this step. Phase 1 remains open pending owner acceptance; planned visual development is frozen and future refinement is driven by observed defects.

### p1-09a-63
Owner decisions 2026-12-07: the deep-night hours were near-black (stars only); owner first chose a held dark night scene, then (after still seeing black on the hosted, not-yet-pushed build) asked to remove dimming and blackout entirely. Removed: `nightState`, `S.night`, `TUNE.dimStart/blackStart/blackFadeH/fpsBlack`, the near-black early frame path and `blackIdle`, the dim overlay and black-hours star pass, Director's night snap/hold on Up and unused `snapTo`, Up gaze pull to zenith, black gates on Wild/burrow trips/satellites/stars/event spawning/quality sampling, dim factor on sprite brightness and attention amplitude, debug/perf fields; `tools/work-count.js` and `tools/lifecycle.js` no longer read `S.night`. Night now renders the normal lit night scene at 30 FPS. Supersedes the timing part of P1-01 and the near-black part of P1-05; CLAUDE.md and DESIGN.md updated.
Trade-off (owner-chosen): no overnight dimming for OLED, full rendering cost all night (headless perf: 02:00 north mean 48.1 ms vs 21:00 44.5 ms, software, spiky; previously ~0.03 ms near-black). Burn-in mitigations kept: camera drift, no fixed overlay, moving director.
Verified (headless): 02:00 north and 23:30 up stills render the full lit night scene; lint 0/0; offline-test 9 PASS; director run 02:00 lightsnow 1500 frames keeps turning between views (east->up), window.__faults empty.
Outstanding: owner check at viewing distance overnight (brightness level, OLED comfort), real-device overnight FPS/power, 24 h run.

### p1-09a-63 (cont.) left-turn seam fix
Owner report 2026-12-07: a side turn showed a hard vertical seam (incoming view cut straight into the old one). Cause: `Director.renderMove` pan feathered the incoming view's left edge only; on a left turn (dir -1) the edge meeting the previous view is its right edge, so it joined hard. The gradient now runs from the right edge when dir < 0. Right turns unchanged.
Verified (headless): held north->west and north->east at 30%/60% blend across the feathered band both ways; transition-profile north->west max 13.1, north->east max 18.3, 0 faults, only the known first-frames step (5:0.03:2.6/2.5); lint 0/0. Outstanding: owner check of turns at normal speed on the TV.

### p1-09a-63 (cont.) Up clouds simplified
Owner decision 2026-12-07: Up stutters; switch clouds to the simple soft-puff look (the shared `SkyClouds` style) and dial complex sky graphics back before making Up more dramatic. Up no longer builds or draws its layered formations, sun-break compositing or low-res reprojected sheet (`buildForms` now only makes the skyline scratch canvas; `drawForms` call removed from `drawSkyLife`); `skyPass` draws `SkyClouds` at full strength in every view (a tilt keeps the same clouds instead of cross-fading two systems); the overcast wash in Up is now full strength (formations used to carry it). Cirrus, halo, sun glow, aircraft, satellites, birds unchanged. The formation/sheet functions (`paintForm`, `tintForm`, `buildSheet`, `updateSheet`, `sheetShift`, `drawForms`, `FORMS`) are dormant: remove once the owner accepts the look.
Verified (headless, perf.mjs up 13:00, 300 warm/900 sample): partly mean 27.2 -> 21.5 ms, p50 2.3 -> 1.4, p95 179.8 -> 3.3, frames >33 ms 63 -> 3; overcast mean 36.1 -> 30.4, p50 2.4 -> 1.8, p95 234.8 -> 4.5, >33 ms 85 -> 20 (means still carry headless software spikes). Stills: partly 13:00/15:00 and overcast show soft puffs, 0 faults. transition-profile north->up max 8.7, up->north max 8.9 (one 2.5 step at 0.87), 0 faults. lint 0/0. Outstanding: owner look and stutter check on the real PC; "more dramatic Up" is a later, separate step.

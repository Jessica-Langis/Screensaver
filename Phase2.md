# Phase 2 — Build the persistent living world

**Status: PLANNED / NOT STARTED.** Phase 1 acceptance and explicit owner authorization are prerequisites. This is a complete staged roadmap, not permission to run all items at once. `DESIGN.md` describes approved outcome; this file orders dependencies and acceptance gates. `CLAUDE.md` governs execution. All numeric targets identified as guides in DESIGN remain tunable. Optional enhancements are conditional, not mandatory. Work in existing single HTML, Canvas 2D, procedural artwork and native APIs. No new assets/dependencies or 3D rewrite. Small first-party offline distribution files are permitted; inherit Phase 1 offline support.

## Delivery philosophy

Build vertical slices of shared systems before expanding every scene. A persistent deer that can travel between two existing views is more valuable than ten independent polished animal animations with incompatible data. Use real time, fixed IDs, shared coordinate model and isolated previews. Preserve existing visual quality during refactors. Profile before optimizing and at every milestone. Never reduce approved artistic goals merely because a headless renderer is slow; establish actual device evidence and options. A new feature is done when it passes relevant functional and visual gates, not when its code exists.

## Dependency roadmap

| ID | Milestone | Depends on |
|---|---|---|
| P2-00 | Baseline, contracts, incremental integration plan | Phase 1 accepted |
| P2-01 | Shared geography and stable identities | 00 |
| P2-02 | Versioned persistence and time reconciliation | 01 |
| P2-03 | Simulation/render separation, adaptive quality and resource ownership | 02 |
| P2-04 | Shared artwork, lighting, materials and LOD | 03 |
| P2-05 | Reflection and shared atmosphere | 04 |
| P2-06 | Wildlife vertical slice and species renderers | 01–05 |
| P2-07 | Scene-specific composition and habitat passes | 04–06 |
| P2-08 | Ecology, families and seasonal evolution | 02,06,07 |
| P2-09 | Persistent landscape and unseen human routines | 02,07,08 |
| P2-10 | Seasons, weather lifecycle and microclimates | 03–09 |
| P2-11 | Director, rarity and camera curiosity | 06–10 |
| P2-12 | Continuous geographic transitions and Down exploration | 01,04,07,11 |
| P2-13 | Travel proof of concept, then town close-up | 12 |
| P2-14 | Adaptive quality validation, stress testing and release readiness | Every milestone; final gate here |

Dependencies indicate required contracts, not a mandate to postpone small necessary tests. Use spring preparation in February and later seasonal passes before their arrival; if implementation begins earlier/later, owner approves scheduling, not artificial date-based auto-authorization. Winter remains a regression baseline throughout. A milestone may be split into sub-sessions; do not keep unfinished breaking changes on the live entry point. Each session ends with a working, reviewable build or a clearly documented blocked state/rollback path.

## P2-00 — Audit and implementation contracts

Read active Phase1 status and check owner acceptance. Reinspect current working HTML and git status, not only old uploaded version. Record actual code changes since the supplied `index(8).html`. Baseline six representative previews, transition and 22/23/dawn behavior, saved state fixture, performance measurements and target host. Identify existing shared render helpers, world and ground update owners, event producers/consumers, storage writers and time sources. Map modules within the same HTML; do not split/rewrite just for aesthetics. Identify duplicates, near-black skip logic, stale event IDs, preview side effects, actual clock removal and human exclusion.

Deliver compact implementation notes in this file's status ledger: existing reusable functions, new/changed interfaces, migration strategy, smallest vertical slice and regression plan. Confirm baseline fixture/export before risky persistence changes. Gate: owner knows which functionality stays, what changes and why; no unapproved irreversible migrations or new dependencies.

## P2-01 — Shared world geography

Create lightweight stable top-down coordinates independent of render dimensions. Map familiar lookout, North lake/cabin/dock, West forest and granite, South open plains/ranch, East valley/town/river/rail/roads, transitions, terrain elevations, wildlife routes and connected water/habitat zones. Keep real weather/astronomy anchor unchanged. Existing `cam.mapX/mapY` and per-view scene geometry are starting points, not proof of an implemented map. Establish coordinate conversion for 2D projections; use local scene adapters to preserve art. Store immutable landmark IDs and generation version; seed permanent placement, never use array index as durable identity where insertion changes it. Keep visible scene geometry consistent at edges; separate artistic distances from literal ecological ranges. No visible map during normal operation.

First vertical slice: one shared landmark and one route across two adjacent views, no complete redraw. Validate shoreline/watershed, headings, stable geometry on resize/reopen, no lake in West/South, no repeated landmark caused by transitions. Test route coordinates and projection at multiple resolutions. Gate: same IDs map to same place, route endpoints valid, map changes do not alter unrelated landmarks. Record schematic/debug view if useful.

## P2-02 — Persistent world and reconciliation

### State contract (proposed logical structure, not a required literal schema)

| Entity | Required durable information |
|---|---|
| Save envelope | schemaVersion, worldId/seed, generationVersion, savedAt, simulatedThrough, revision, validation metadata |
| World map | stable landmark IDs and only necessary permanent geometry/version or overrides |
| Environment | existing ground/weather data with timestamps and provenance, local exposure, meaningful landscape mutations |
| Wildlife | stable ID/species, birth time or age origin, inherited/individual traits, life stage, relationship IDs, territory/route, activity and transition time, alive/dispersed status as appropriate |
| Habitats | ID/type/coordinates, occupants by ID, occupancy capacity, bedding/stores/entrances and significant changes |
| Human traces | cabin maintenance/routines, East inventories/parked state, ranch/weathering and temporary evidence |
| Scheduling | deterministic event IDs, relevant completed windows, next meaningful transition; optional bounded discovery summary |

Do not persist Canvas pixels, frame counters, every particle, per-frame poses or unlimited logs. Separate deterministic generation from mutable history. Preserve unknown fields where feasible; preserve original invalid/newer data for recovery, never silently overwrite. Identify schema compatibility before selecting native localStorage or IndexedDB; small state may use localStorage, larger structured state may merit IndexedDB after measured size/latency. One logical persistence owner, not unrelated ad hoc saves per scene. No server required; no promise of cross-device sync or storage survival if browser data is removed. Explicit maintenance export/import, validate before replace, keep recoverable last-known-good snapshot. Save periodically (starting ~30–60 s when dirty), after significant changes and best-effort pagehide/visibility transitions, not every frame. If using multiple keys, define interrupted-write recovery; if using IndexedDB, await transaction completion. Treat quota/denied storage explicitly. Prevent concurrent tabs/stale revisions from silently overwriting newer world history; either single writer or revision-aware rejection/reconciliation. Do not claim atomic multi-key writes unless implemented.

Independent PC instances: same versioned initial seed and roster, independent history and camera; no cross-device sync. Export/import must work offline and support moving between hosted and file contexts. Imported copies evolve independently. Preserve safe writer ownership across tabs and migration from Phase 1.

### Time contract

Real epoch timestamps for world progress; local calendar/time zone only for seasonal/daily schedules and civil dawn. Preserve preview `SimClock` behavior isolated from production; render animation dt separate from real elapsed world time. Calculate offline progress from `simulatedThrough` to now once; idempotent on repeated resume. Split at meaningful boundaries (weather samples, life stages, scheduled changes), bounded analytical/summary steps for long gaps, no frame replay. Handle DST, leap day, date rollover, negative wall-clock movement, suspended tabs, interrupted save and startup. Never advance age backwards or double count elapsed time. If clock jumps backwards, preserve last processed time and use safe policy rather than reset. If history unavailable, retain provenance and plausible bounded model, never fabricate observations. Use actual weather history within available range; cache provenance and avoid duplicate hourly accumulation.

### Migration and safety gate

Import existing `lookout.ground.v1` fields without loss (snow, wet, t, snowT); keep `lookout.wx.v1` and `lookout.kp.v1` semantics or migrate explicitly. Do not invent legacy wildlife history that was never stored. New world initialized once deterministically after consent/valid migration, not every reload. Maintain rollback export. Any query parameter means preview: no production storage write, import, network-triggered cache write or catch-up mutation. Preview can load an isolated fixture, not advance real world. Separate maintenance export/import confirmation from screensaver viewing.

Tests: absent/legacy/valid/corrupt/truncated/newer schema; unknown fields; quota failure; interruption between writes; two stale revisions; restart twice with same timestamp; 1d/7d/30d/365d catch-up; leap and DST dates, backwards clock; data absent, partial and full weather history; preview forced events/fast time/seed/snow pins leaves production bytes unchanged. Compare canonical state hashes excluding expected revision/save timestamp. Gate: no lost legacy state, no duplicated IDs, no reset of geography/identity after updates, reproducible catch-up, safe recovery and export/import. Actual screensaver host storage persistence must be checked before claiming long-term reliability.

## P2-03 — Simulation and rendering schedules

Refactor incrementally from `frame`, `updateWorld`, `Director`, `Actors`, `Fauna`, `Ground`, `Sky`, existing view updates; preserve working output. Define distinct clocks: monotonic animation/frame, real-world progress, preview override, update cadence. Renderer reads current snapshot; drawing a view twice (transition/reflection) must not advance simulation twice. Replace scene-visible-dependent actor existence with central state/scheduler; start with one actor. Nearby offscreen simplified movement; distant schedule/elapsed transitions; when visible render coherent position/pose. No giant movement after resume.

Proposed update rates, tune measured: per-frame camera/visible pose/water/particle interpolation; cloud evolution seconds or cached incremental jobs; behavior decisions seconds/transition boundary; director periodic or event; astronomy existing cadence or slower with validated interpolation; weather target on feed/expiry changes (existing service limits); ground minutes or actual history step; life stage and growth analytical/day boundary; saves when dirty. Weather smoothing remains visually continuous. Near-black early path and hidden/suspended lifecycle preserve world progression without invisible rendering. Scope resource ownership: canvas/sprite cache per key/size/LOD, explicit invalidation/disposal, bounded buffers, temporary event/particle cleanup, no repeated timer registration. Avoid pixel readback/large canvas work in hot loop unless measured need. Do not overabstract unrelated code.

Extend Phase 1 adaptive quality before detailed artwork: bounded rolling metrics, sustained thresholds, cooldown, device-local settings, preview override, logical-state invariance and staged quality recovery. Validate low/normal tiers before P2-04.

Gate: frame drawing has no unintended world mutation, one actor's state progresses independent of view/render quality, same elapsed-time input yields equivalent logical state, no duplicate spawn on transition/resize, no invisible full updates in near-black. Compare baseline performance and memory estimates, record actual device when available.

## P2-04 — Shared artwork, lighting, materials and LOD

Read DESIGN sections 4–5. First shared specimen pass: one evergreen, one granite rock and one building face in representative view, then propagate only approved shared improvements. Use deterministic organic contours, layered dimensional volumes, gradients/clipping/contact shadows, directional seeded texture. Separate permanent geometry/material from lighting invalidation where practical; don't approximate sophisticated illumination as a flat overlay merely for performance. Component dirty keys (geometry, material, light, snow, moisture, foliage) replacing broad invalidation incrementally. Cache expensive stable material work at appropriate apparent scale, incremental rebuilds before visible transitions; avoid stale frames/visual pop. Reuse `computeLight`, shared tree helpers and existing cached layers. Near/medium/far LOD, stable identities; featured subjects retain anatomy and contrast. No fixed palette override; apply agreed natural colors/seasonal families. Verify no flicker, excessive saturation, uniform repetition or haggard forest. Warm/cool shadow relationships, material-specific lighting and atmospheric depth consistent across scenes.

Checks: same seeded object at day/dawn/golden/blue/night/overcast, snow/wet extremes, resize, LOD transition, no texture shuffle, cache invalidation only where needed, compare two scene screenshots. Gate: still frames visually approved, geometry and seed stable, no new major frame spikes; owner validates couch readability. Use example art concept direction, not external image import.

## P2-05 — Reflections, atmosphere and immersive sky

North: audit existing `Water.srcBand`, `SKYBACK`, mirrored spit trees/deer and cabin/shore drawing; establish coherent eligible-object reflection pass with actual source positions, shared sky, shoreline/water mask, independent wave/rain/ice distortion, window glow, wildlife/dock/trees, appropriate brightness and depth. Use existing artwork/cache and suitably sized reusable buffer; avoid full double world simulation/render if unnecessary. Compare calm/wind/rain/frozen/dusk and transition. No detached duplicates, clipped land leaks or static incorrect reflections.

Up/shared sky: preserve actual sky projection, bright-star data, seeded filler, `MW`, meteor and Kp systems. Improve diffuse textured galactic band/dust lanes, independent restrained twinkle, star hierarchy and natural color, darkness/moon/cloud-dependent visibility; no forced Milky Way in daylight or below horizon. Four nighttime moods from actual conditions, cloud layers with dimensional lit/shadowed contours and weather-dependent drift, cloud occlusion consistent across views. Existing Up projected forms and shared horizon `SkyClouds` can share state/assets where useful; do not force identical perspective or replace proven sky. Atmospheric depth and selective rendering. No tree ring. Keep night luminance and near-black timing.

Checks: clear moonless, full moon, partly cloudy, overcast, thunderstorm, dawn/dusk, aurora eligible and low Kp, December meteor and Santa. Inspect same sky positions across cardinal turns/Up; no reroll on restart; normal dimming intact. Test wind/rain overlay without lens drops. Gate: ordinary night and cloudy day beautiful even without events, realistic occlusion and coherence; measured cost acceptable or documented remediation. New halo/aircraft/balloon/satellite events deferred to P2-11 unless necessary to verify existing behavior.

## P2-06 — Wildlife vertical slice and reusable species

### A: One persistent deer first
Create or migrate stable identity; renderer consumes identity/pose rather than generating new animal. Separate anatomical body/legs/head/antlers/tail from cached markings/texture and pose. Stable proportions by life stage, individual coat/antler distinction, articulated joints, believable planted hooves, terrain height, correct facing both directions, turn without mirror errors, independent gait, grazing/listening/drinking/resting, occlusion and reflected geometry. Test entry/exit across North/West or West/South via shared route and offscreen reconciliation. No visible duplicate or teleport. Restart while active and while offscreen; verify identity, age and elapsed location. Keep existing deer behavior fallback until slice verified; do not maintain two producers for same resident.

### B: Priority species in independent sessions
Bear (curled volume, paws/muzzle/shoulders/fur, resting and active poses), chipmunk (stripes follow anatomy, tapered face, tail and paws), beaver (water/lodge movement), marmot/ground squirrel/vole distinct anatomy, birds (eagle/raven/hawk/owl, underside flight and perching), existing swans/waterfowl; then elk/coyote and occasional cougar or other approved candidates as art/behavior ready. Retain existing species, expand only when meaningful. Favor quality over count. Shared anatomical and pose interfaces; do not copy deer renderer per scene. Every featured species test at intended TV size, several poses/angles, day/dim lighting, movement and relative scale. Avoid flat ellipses-as-final-art, sliding limbs, oversized features, synchronized gait. Cache directional texture without visible seams or flicker.

### C: Temperament and motivated behavior foundation
Persistent boldness/curiosity/caution/sociability, habitat preference, rest/forage/water/shelter/social/parenting states, event-aware local reactions, weather/season eligibility. Lightweight decision intervals and purposeful paths. No visible person reaction or viewer tracking. Finite life cycle rules designed now; full births/growth/dispersal implemented P2-08. Predators may stalk, prey alert/retreat; never visible attack, fighting, kill, carcass or suffering. No explicit death display.

Gate: recognizable resident and at least one second species slice demonstrates reusable architecture; staged species roster tracked in ledger, owner approves detailed featured animal look and movement, offscreen identity/save tests pass. Additional species may be deferred with owner approval; no falsely claiming finished roster.

## P2-07 — Individual scene and habitat builds

Apply DESIGN section 6. Complete one view per session or split high-cost views. Reuse P2-04/05/06 systems, stable world IDs. Compare before/after at full-screen TV size. Do not add new weather/season logic per view; share contracts. Winter first pass before other-season art. The exact order below is recommended based on shared dependencies; change only if audit demonstrates less rework and record why.

### North
Low grounded lakeshore, right-center cabin 11% height (62–72% width), diagonal dock, curved shoreline/open water, one asymmetric foreground anchor, roots/reeds/rocks/driftwood. Warm older maintained cabin, lantern/woodpile and small details; owl perch tracks snag. Reflections source-aligned under varying water. Wildlife realistic at water; no visible resident. Acceptance: calm water still-frame worthy, cabin readable not oversized, reflections respond to actual sources, no water-blocking foreground; dusk/clear/fog/snow/wind/ice and transitions.

### East
Landscape-first quiet Leavenworth-style 1980s working valley, approx 75/20/5 emphasis and 70/30 working/Bavarian architecture; scale restrained, dimensional compact low-rise streets, terraced homes, mill/rail/river/forested ridges, healthy foreground. No pedestrians, occupants, modern clutter or tourist village. Purposeful staggered lights and traffic, no event crowding. Acceptance: mountains dwarf town, readable depth/scale, foreground not telephone poles or dead trees, traffic consistent, no visible human; daylight/dusk/December/snow/clear/train/bus/plow as available.

### West
Inside woodland on gentle rise, irregular opening toward Blewett/Enchantments-inspired granite peaks, no lake or dominant maintained trail. Healthy mature trees/roots/logs/rocks, layered light, free roaming wildlife with occlusion and extended grazing/resting; natural paths. Human traces extremely infrequent and conspicuous in context, no person/permanent infrastructure. Acceptance: forest immersion, granite depth, no haggard appearance, wildlife not stage-like, signature canopy lighting; overcast/golden/snow/clear and animal passage.

### South
Manville/Glendo-inspired rolling plains and broken badlands cuts; no lake, dense forest or canyon enclosure. Grounded slightly elevated view, balanced sky/land subject to coherent horizon, sparse mature trees/bunchgrass/sagebrush, old partly broken abandoned ranch and fence traces secondary, broad cloud shadows/wind, frequent distant herds and occasional memorable nearer sightings. Acceptance: expansive rugged openness, plausible landform geology, no active ranch, long-distance animals and distinct scale, patchy snow/clear/sunset/wind; no landscape/sky discontinuity on adjacent turn.

### Down
Extended continuous terrain with separated bear/root/deep burrow/water-connected beaver zones, independent of camera. Stable habitat coords; organic soil/roots/rocks/fractures and soft dim cutaway. Surface visible partially, scalable composition to see entry/exit; one primary family per composition plus occasional secondary, empty habitats allowed. Build static multi-zone vertical slice first, pan later P2-12; no tightly packed chambers. Featured bear/chipmunk art priority; correct relative scale when co-visible. Connected beaver water/lodge with dry platform/submerged entry; no inexplicable dry-soil beaver. Acceptance: convincing separation, intimate detailed animal, no apartment grid, no overpopulation, water/soil/seepage coherence; both snow and wet pins; sleeping/empty/active fixture.

### Up
Apply atmospheric system from P2-05 to final overhead composition, no tree ring, occasional bough/lean skyline. Mostly overhead, occasional lean; dramatic when nature permits, calm otherwise. Detailed bird underside and layered clouds, subtle celestial depth. Acceptance: clear moonless sky alone compelling, moon and cloud conditions change actual visibility, no excessive glow, no frequent aircraft distractions, natural tilt and correct night fade. Ordinary cloudy afternoon must pass before extra airborne events.

Gate per scene: owner still-frame and motion approval, agreed identity and exclusion checks, no unrelated regression, timing/memory comparable. If a visual reference was conceptual, do not mistake it for exact screenshot target.

## P2-08 — Persistent wildlife ecology and families

Extend registry with residents/transients/seasonal visitors, preferred habitats/routes, biological and weather constraints, family/offspring IDs, real-time aging and life stages, natural dispersal/departure, season-specific coat/antler growth, recognizable habits. Roster in DESIGN is a proposal, not quota. Use compact lifecycle rules rather than full population genetics or energy accounting. Population caps per habitat/territory, birth eligibility, avoid accumulating offspring indefinitely; off-map dispersal and abandoned burrow reclamation. No forced simultaneous births or zoo. One featured family typical in Down; distant herds may be larger but LOD and visual balance matter. Bears usually out of den warm seasons; possible mother with winter newborns, spring emergence and recognizable West family. Beaver/vole active in winter, chipmunk/ground squirrel/marmot species-appropriate. Animal interactions subtle and purposeful. All violence exclusions apply to any new state/event, no death notification.

Tests with isolated fixtures: same birth/parent IDs after restart, year-1 growth through year-2 dispersal, coat/antler changes, winter den vs summer empty, bear cubs visible appropriately, no duplicate parent in two places, absent animal not forced into view, predator stalking ends before contact, long-time population bounded. Accelerate months/years without stepping every animation frame. Gate: owner recognizes individuals and developmental continuity; populations/territories remain plausible and stable after 1/5/10-year simulated tests; no gore or overfilled Down.

## P2-09 — Environmental evolution and unseen civilization

Permanent geography/landmarks versus transient evidence versus meaningful persistent transformations. Stable IDs for trees, paths, ranch/cabin elements, habitat features. Use real timescales; visible effects are supported by weather/history/state transitions. Localized tree fall, moss/saplings, vegetation reclaiming paths, lodge/burrow change, trail wear; regeneration balances loss. Protect healthy canopy and composition anchors, no cumulative dead-tree/debris domination, no vanished ranch identity. North/East gently maintained, West/South/Down naturally dynamic but beauty protected. Unseen cabin lights/smoke, woodpile, boat, repairs, paths, feeder, seasonal evidence; East staggered routines, log/finished stock, traffic/parked evidence and small maintenance; no visible people, ominous plot, explicit quests or modern era creep. West human evidence rare/minimal; South abandoned property never becomes active. Persist consequences, not every event. Interactions create new opportunities (fallen log habitat, animal path wear, beaver water/vegetation) at bounded scope; avoid full hydraulic ecosystem model.

Tests: simulated storm and recovery, tree still same ID after transformation, no rebuild of immutable terrain, six-month and 1/5/10-year fixtures, restart preserves changes, event cannot repeatedly damage same protected feature, no overcrowded dens/dead forests, state/storage size bounded; visual before/after in normal season. Gate: world richer rather than degraded; no visible people or notifications; owner approves change pacing. No major destructive disaster feature authorized.

## P2-10 — Seasonal expansion and weather storytelling

Phase-wide spring (prepare February), summer and autumn passes before their seasons, each delivered across all six scenes so no inconsistent fallback. Seasons baseline, temperature/weather progression, not hard calendar flip; allow late snow/temporary reversals. Use shared `SEASON_LOOK`/ground/light rather than duplicated season code. Spring thaw/blossoms/wildflowers/creek, summer dry plains/shade and activity, autumn gold larches/harvest/leaves/storage, winter remains reference. Down surface activity and empty dens; realistic beaver/vole behavior; wildlife life stages align with P2-08. Maintain holiday additions only at appropriate inhabited sites and remove automatically.

Weather lifecycle anticipation (forecast guides camera, actual conditions visual), arrival, fluctuating duration, departure, recovery. Real weather plus plausible local exposure/microclimate, not independent weather conflicting with current data. Persist snow/soil/ice/water changes, puddles/drips, runoff, tracks, snowbanks, light and shelter behavior. Storms/heat/cold constrain activity, wind travels through terrain. Forecast failure/stale data explicit fallback, no fabricated historical observations. Air quality feed optional/unconfirmed, no new dependency. Keep aesthetic recovery constraints.

Tests seasonal date/time fixtures, freeze/thaw, extended overcast, low-snow winter, sudden warm/cold reversals, rain/storm aftermath, stale/missing feed, 30-day absence crossing seasons, identical shared underlying weather with plausible local variations. Gate: every finished view seasonally coherent, no winter-only fallback for supported season, gradual transitions, no unsupported weather claims, no persistent state loss. Validate actual TV representative current season.

## P2-11 — Director, curiosity and discoveries

Use existing `Director`, `Attn`, seeded event plans, weather/astro triggers. Refine priority, dwell, recent-view weighting, active event lead time, small gaze dead zones and cooldowns. Strong stationary foundation with occasional curiosity, imperfect timing; no documentary pursuit, zoom/shake or constant scans. Up/Down exceptions as DESIGN. Exceptional events can influence camera early without disrupting natural world chronology. Allow natural missed events. Real-time astronomy/season/weather eligibility authoritative; active-viewing opportunity targets only for suitable events. Frequency guides (across categories): everyday several/hour; occasional 30–90m; uncommon 2–4h; rare 6–12h; extraordinary 20–40h. These are calibration targets, not timer quotas or per-species rates. Vary context/behavior rather than years of scarcity. Internally favor opportunities while running, occasionally extend a plausible activity, externally feels independent. No visible spawn, pause world or reroll on restart. Optional bounded discovery memory only if demonstrably cheap and useful; store presented category/last time, never assume viewer actually watched or introduce monitoring.

Events by priority: ordinary foraging/birds/smoke, herd crossing, close eagle, family milestones, stalking at safe distance, rare cougar, atmospheric halos/double rainbow/sunbreak/fireball, appropriate existing holiday events. New satellites/contrails/aircraft/balloon only after Up ordinary sky is accepted, with plausible conditions and low frequency; no visible occupants. Keep quiet periods and natural combinations of lighting/weather/wildlife, not staged spectacles. No arbitrary scene resets or guaranteed exceptional event each day.

Tests: ambient doesn't interrupt; active event lead time covers turn; two simultaneous priorities choose reasonably; avoid repeated scene/event; eligible/unavailable events; normal and accelerated active-viewing distribution samples; restart does not reroll dated events; quiet 90-minute session remains compelling; weather/astronomy not held for viewer. Gate: owner feels curiosity rather than restlessness, frequencies rewarding rather than exhausting; no new mandatory logging or overhead.

## P2-12 — Continuous 2D transitions and underground exploration

Use P2-01 map and P1-02 stable geometry. Replace remaining scene-strip shortcuts with coherent depth layers/object transforms and shared transitional terrain. Camera heading changes independent of location. Upright objects, stable apparent scale, shared cardinal horizon, continuous sky and light, no duplicate actors/landmarks, clipping and occlusion correct. Preserve intended parallax without screen-row shear. Tilt Up through sky reveal; Down looks toward surface then artistic cutaway reveal. Smooth easing, no overshoot, loading/black or head bob. Fixed compositions with occasional neighboring alternative angle; no uncontrolled zoom. Test all transition pairs and wrap, sample frames plus actual motion. Keep actor/event progression once per update, reflection coherent through turns.

Down pan across spatially separated persistent habitat zones; meaningful connective earth/root/rock/fractures, surface visibility varies by habitat and season, gentle vertical framing. Observe animal approach and enter burrow continuously, no teleport or compressed scale. Enter different zone across visits, occasional stop between, long dwells, skip empty/quiet habitats naturally but sometimes revisit. Timing guide 30–60 s between habitats; adapt to distance and visual comfort. No mandatory tour or adjacent five-family composition. Gate: owner sees continuous world without wonkiness, habitats remain distinct and large enough for detail, no unwanted camera motion or performance spikes relative to baseline. Check 180°, Up/Down, transitions across water and season conditions.

## P2-13 — Travel and new destinations

Only after stable shared map, persistence and transitions. Proof of concept: side-on layered 2D wander from home lookout to North lake and back; location changes along coherent route, no simulated footstep/head bob, no first-person 3D. Foreground passes naturally, distant ridges barely move, familiar cabin/dock approach/change perspective consistently, wildlife continues. Route has interesting transitional scenery, calm stops and no loading cuts. Travel 1–3 minutes initial guide, not guaranteed; avoid long boring motion. Then East close-up with same buildings/roads/landmarks and consistent scale, no visible residents. Further West creek/grove, South old wagon route/ranch outlook, waterfall/meadow/bridge/granite overlook are candidates requiring scope approval; do not add all automatically. Home remains familiar (~75% home, 10% travel, 15% destinations proposed); no user input or menu required. Gate: owner recognizes same geography across arrival/return, no warping, no re-generated landmarks or actors, actual TV motion comfortable. Confirm travel can be disabled for troubleshooting in preview only.

## P2-14 — Adaptive quality and final acceptance

Optimization is continuous; final pass integrates what was measured. Keep native Canvas and 1080 cap/30 FPS default target. Profile actual Windows host if available; record browser/hardware/display/resolution and workload. Separate JS processing time from frame interval and acknowledge GPU timing limitations. Bounded debug rolling samples: average, p95, missed frames, cache rebuild count/time, active canvas dimensions/raw pixel estimate (not true VRAM), particles/animals/events, startup/catch-up, storage size/errors, hidden/near-black work. Avoid persistent debug logs and sampling overhead in normal mode. Compare same seed/date/weather/camera conditions before and after. Long-run 24h actual runtime target, plus accelerated 1/5/10-year logic tests; one does not substitute for other. No memory growth claim without representative measurement; bounded counters and heap trend where supported.

Validate and tune the adaptive quality tiers introduced in Phase 1 and extended in P2-03: remove invisible work, selective invalidation/background redraws, lower distant texture detail and secondary particles, reduce expensive cloud/atmospheric sampling, internal resolution last. Protect featured anatomy, smooth transitions, reflections, celestial depth, shared world state and correct motion. Hysteresis and sustained good/bad timing before switching; no oscillation or pop; explicit preview resolution overrides adaptive resolution. Quality changes never alter world IDs/history/weather or event eligibility. Near-black no full scene updates, minimal celestial render where appropriate; civil dawn restores normally. Do not claim OLED safety guarantee; no static bright text, restrained highlights, drift and actual luminance validation.

Final creative stress scenarios: quiet summer afternoon; 3-day overcast; 90–120 minute family evening; windy snowstorm and recovery; low-snow winter; return after month/year; repeat viewing across year; 5/10-year simulated evolution. Verify beautiful still frames, adequate variation without crowds, no haggard forest, stable ranch, Down space, no violence/humans/clock, natural dark sky and camera. Weather network loss, save corruption, version upgrade, preview isolation, resize/suspend/resume and restart. All existing preview controls remain or documented compatible replacement. Owner confirms actual TV; release only explicitly authorized. Preserve rollback and export. Verify standalone and cached GitHub Pages releases, offline save/export/import, independent same-seed histories across PCs, same-origin tab conflict handling and failed upgrade rollback. No blanket "complete" if any gate remains unverified.

## Shared acceptance matrix (apply relevant rows every session)

| Category | Pass evidence | Failure examples |
|---|---|---|
| Visual | Actual frame/motion inspected, owner TV where needed | flat geometry, wrong scale, distorted trees, repetitive silhouettes |
| State | Fixture/state comparison, stable IDs, valid migration | reset, duplicate animal, lost legacy state |
| Time | Date/elapsed boundary tests | double catch-up, replay burst, backwards age |
| Camera | Pair transitions and endpoint continuity | shear, visible seam, teleport, zoom snap |
| Weather | verified source/fallback and cross-view consistency | fake tracks, contradictory weather, stale as observed |
| Performance | comparable timing/counters and bounded resources | sustained stutter, unbounded cache/events |
| Screen safety | no clock/overlay, 22/23/dawn, restrained luminance | static bright elements, full work in black |
| Exclusions | no people/violence, no external assets/new dependencies | pedestrian, visible attack, new library/3D rewrite |
| Regression | relevant prior previews, parse/run, diff review | unrelated broken views, preview writes real state |

## Phase 2 status ledger

All milestones pending; no implementation or benchmarks performed by this documentation package. After each session record: ID/subtask, status (pending / in progress / implemented-unverified / failed / accepted / owner-waived), current file/version, changed code paths, concise evidence, actual tests/results, remaining owner/device checks, measured performance if available, migration/release status, next item. Keep only useful history; do not duplicate this roadmap in CLAUDE.md. Do not mark later milestones complete merely because one prerequisite added a placeholder.

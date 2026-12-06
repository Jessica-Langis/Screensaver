# Code map — static snapshot handoff

Source: supplied `index(8).html`, 4,864 lines, 464,261 bytes. SHA-256: `3d75b3662327e6075c03e477534c93d0d925f68dd2d391a1b53f1c2e9fe60dc2`. Working repo may differ; search symbols, not fixed line numbers. Static inspection only; no runtime profile or fix performed. HTML historical phase numbers are not current roadmap IDs.

| Approx line | Symbol | Responsibility |
|---:|---|---|
| 46–68 | HOME, TUNE, PV, IS_PREVIEW, DIR_ON | Config, timing, preview isolation |
| 123–235 | SimClock, astro math, STARS, MW, SHOWERS | Time and astronomy |
| 238–251 | seasonOf, holidaysOf, SEASON_LOOK | Winter-only visual fallback |
| 254–369 | Wx, refreshWeather, wxTarget, Aur, refreshAurora, kpNow, frontNow | Feed retrieval/cache/forecast |
| 372–445 | S, updateAstro, nightState, planDay | Shared state and daily events |
| 448–545 | camBasis, project, HOR, computeLight | Camera projection, shared lighting |
| 550 | Director | Initial object, later methods extended below |
| 685–1079 | North | Terrain/layers/sprites/water/sky helpers |
| 1080–1952 | Up | Sky and overhead detail/clouds |
| 1953–2314 | West, drawSceneWest | Woodland/granite |
| 2315–3017 | East, drawSceneEast | Town, roads, walkers, routines |
| 3018–3190 | South, drawSceneSouth | Foothills, sagebrush |
| 3193–3215 | GROUND_KEY, Ground, updateGround | Persistent snow/wet/history |
| 3305–3539 | Down, drawSceneDown | Cutaway, roots, animal habitats |
| 3540–3860 | Actors, drawDeer, DeerGroup, FoothillDeer, Fauna | Shared wildlife and actors |
| 3861–4153 | Ambient, Sky, Precip | Weather/ambient effects |
| 4154–4240 | ClockFace | Remove visible clock only |
| 4241–4357 | SkyClouds, skyPass | Shared cloud masks/tints/sky pass |
| 4358–4362 | lightRefresh | Broad dirty key and incremental queue |
| 4369 onward | Attn, Director extension | Attention, buffers, scoring, transitions |
| 4680–4771 | resize, updateWorld, frame | Main loop and lifecycle |
| 4772–4864 | drawScene, drawOverlay, drawDebug, startup | Final compositing and timers |

## Known findings to recheck before edit
- TUNE.dimStart=20, blackStart=23 (lines 47–54); change dim to 22 and verify midnight/civil dawn. ClockFace called in both frame paths 4740–4771; remove clockAnchor, Director.anchor and clock avoidance only after checking references; keep internal time and shared math used elsewhere.
- Director.blit horizontal strips (around 4597–4644) use different row displacement; plausible cause of owner-reported diagonal distortion. Near-tree separate buffers already present; protect coherent objects, reproduce visually before acceptance. Vertical strips need audit too.
- FoothillDeer departure line ~3815 uses face=-this.from and lx += this.from*sp*dt. Entry uses direction toward target. Correct sign after verifying draw convention; test both directions. East walkers initialized around 2396; inspect spawn/update/draw paths and skiers elsewhere; remove visible people only.
- Ground lines 3193–3215 initializes snowT null then fabricates timestamp when absent; global isFinite(null) also coerces to zero. Present weather applied to capped 72h gap; snow preview pin currently wraps wet update. Fix provenance/validation/independent pins; preserve existing saved state.
- S.spawned dated IDs added in updateWorld ~4712–4719; East.sched dated IDs ~2735–2736. Audit retention; no pruning identified in snapshot. Avoid replay/duplicate active IDs.
- frame ~4740–4771 schedules rAF, updateWorld per rendered frame, Director/active view cache updates/actors/attention/sky/precip/clouds/fauna before fully black early return. Move expensive work behind decision; preserve elapsed state. Current target 30/10 FPS is config, not measured.
- lightRefresh ~4358 combines weather/illumination/ground into dirty key and calls refreshSome(2). Preserve cached layers and refine invalidation. Shared cloud masks/tints and Up projected forms already exist; avoid rewrite. Director resize allocates 3 land + 3 wide foreground + scratch buffers; estimate raw bytes using actual dimensions, not VRAM.
- Storage keys: `lookout.wx.v1`, `lookout.kp.v1`, `lookout.ground.v1`. Weather/Kp write guarded by !IS_PREVIEW; reads currently permitted, ground reads excluded in preview. Startup uses 5-minute interval callbacks with 30-minute freshness guards; failures need bounded retry. No offline shell or full persistent wildlife registry in snapshot. Validate current branch before assuming unchanged.

## Existing preview examples
`?view=north|up|west|east|south|down` (choose one); omit view for director; `director=1` starts chosen view then runs. `hour`, `date`, `speed`, `season`, `weather`, `temp`, `moon`, `moment`, `tilt`, `head`, `debug`, `res`, `seed`, `kp`, `dwell`, `pan`, `snow`, `wet`. Inspect forceMoment for exact supported events. Do not change established syntax casually. Any query parameter means preview; production state/cache writes forbidden.

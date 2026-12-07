# Code map — generated against the current implementation

Source: `index.html` at build **p1-09a-45** (`VERSION` in `sw.js`), 6533 lines, 760,332 bytes, SHA-256 `afb24ffc89d10186c405181eb65f3153c5176da976dc47dcef12aaa258acf44b`. Line numbers drift: **search the symbol names**. Regenerate after large edits with `python tools/codemap.py` (derived from top-level `const|let|function|class` declarations and the `  name(` methods of the major objects; the responsibility text is maintained in that script).

Only `index.html` and `sw.js` ship. `tools/` is test/doc-only (see TESTING.md). Single file, Canvas 2D, no libraries. Static checks: `node tools/lint.mjs`.

## Top-level map

| First line | Symbols | Responsibility |
|---:|---|---|
| 46 | HOME, TUNE, Q, PV, IS_PREVIEW, PERF, DIR_ON | Config, tuning, preview parameters (any query = preview: no production writes), opt-in perf counters |
| 75 | Writer, Quality, setTier, qualityDecide, qualityRec, storeIfNewer, QKEY | Single-writer lock (`lookout-ground-writer`), adaptive quality tiers (`lookout.quality.v1`), newer-wins storage helper |
| 112 | clamp, lerp, smooth, mix, scl, rgb, mulberry32, hashStr, rngFor, hash1, noise1, mk, lerpPts | Shared maths, colour, seeded PRNG and canvas factory (`mk`) |
| 164 | SimClock, sunCoords, moonCoords, horiz, findCrossing, STARS, MW, SHOWERS, updateAstro, nightState | Simulation clock, astronomy, star/Milky Way data, 22:00 dim / 23:00 near-black state |
| 313 | seasonOf, holidaysOf, SEASON_LOOK, lookFor, Wx, WX_KEY, wxTarget, Aur, KP_KEY, kpNow, frontNow | Season looks, weather/Kp/aurora feeds and caches (`lookout.wx.v1`, `lookout.kp.v1`) |
| 447 | S, planDay | Shared world state `S`; seeded daily plan of events (each carries `who`, the individual) |
| 525 | screenCv, screenCtx, guard, Faults, cv, camBasis, project, HOR, computeLight, L, shade, aer, castShadow, gShade | Render target, fault guard (`guard`, `Faults`, `window.__faults`), camera projection, shared lighting `L`, shading, cast shadows |
| 640 | Director | View director: scoring, dwell, pans/tilts, `renderMove` (pan feather `F`), attention hold/release hook (extended after `Attn`) |
| 671 | sprig, boughMass, buildClouds, buildBands, mtnProfile, DOCK | Evergreen foliage (tapered `sprig` clusters, `boughMass`), mountain and cloud builders, North dock geometry |
| 810 | North, VIEW | North view (lake clearing, cabin, dock, headland); `VIEW` aliases the active lake view |
| 1410 | Up, drawSceneUp | Up view: sky, clouds (sheet + formations, `sheetShift`), moon/stars, flyers, perched birds, `refreshSome` job queue |
| 2314 | West, drawSceneWest | West view: woodland, granite peaks, spit trees |
| 2698 | East, drawSceneEast | East view: town, roads, rail, routines (no visible people) |
| 3387 | South, drawSceneSouth | South view: plains, sagebrush, distant herds (`herd`, `drawHerds`, `herdAnimal`) |
| 3786 | GROUND_KEY, Ground, groundStep, groundCatchUp, groundSave, updateGround | Persistent snow/wet ground state (`lookout.ground.v1`), bounded catch-up |
| 3870 | D_WORLD, D_STAGES, dBase, drawSleeper, drawVole, Down, drawSceneDown | Down view: tiled cutaway, habitats and tunnels (`G.hab`, `tunnels`), sleeper sprites, `drawLife`, `traveller`, `swimmer`, `attnTargets` |
| 4692 | Actors, wildCount, animalCol, faceW, turnF, drawGround, drawGroundFront, drawBearRear, drawDeerFront, drawDeer, owlFlight, drawOwl, Owl, drawEaglePlan, Eagle, drawSwan, drawSwanFront, Swans, drawRaven, RavenFly, HawkSoar, DuskOwl, Santa, Fauna | Wildlife artwork and scheduled actors; shared turning helpers `turnF`/`faceW` |
| 5065 | Wild | Persistent wildlife registry: identities, seasonal presence, lifecycle, persistence (`lookout.wild.v1`), surface trips, deer simulation, nests, critters |
| 5535 | Ambient, Sky, Water, Precip, Smoke, SkyClouds, skyPass | Ambient effects, sky pass, water, precipitation, shared cloud masks |
| 5965 | setView, withView, lightRefresh, Attn | View switching, dirty-key light refresh, camera attention (glance/focus, zoom, release before a turn) |
| 6305 | resize, updateWorld, makeActor, forceMoment, frame, frameBody, drawScene, drawOverlay, drawDebug | Main loop (`frameBody`: guarded updates then guarded draw), lifecycle, forced previews, compositing |

## Methods of the major objects (name, line)

**Wild** (line 5065): spOf 5089, isDeer 5090, byId 5091, ageD 5092, stage 5093, mark 5094, grow 5095, sz 5096, young 5097, hawkSummer 5098, status 5099, memo 5106, lifeState 5107, lifeState0 5108, ids 5112, sight 5114, trait 5115, hydrate 5120, valid 5123, load 5138, save 5143, adopt 5157, reconcile 5158, init 5162, intent 5183, settle 5196, update 5197, actOf 5221, badWx 5226, trip 5227, stepOther 5247, mother 5252, nextId 5253, lifecycle 5254, beaver 5283, beaverPhase 5284, stepBeaver 5291, step 5296, pos 5345, coat 5350, critters 5351, kidsOf 5369, walkFrame 5370, bearFrame 5374, drawCritter 5378, coatTag 5416, coatSprite 5423, nestBack 5427, nestFront 5435, nest 5442, nests 5465, tripOf 5491, tripAl 5492, tripAl0 5493, deerAt 5494, draw 5498, attn 5513, herdSize 5526, count 5532

**Attn** (line 5978): settled 5983, busy 5984, reset 5985, amp 5986, maxX 5987, maxY 5988, apply 5989, applyUp 5990, zoomPass 5991, targets 5997, pick 6005, release 6016, update 6020, init 6074, dwellMs 6075, minDwellMs 6076, main 6077, active 6078, ready 6079, isSide 6080, ease 6081, ensureBuilt 6082, resized 6083, snapTo 6090, activity 6094, leadMs 6103, score 6108, evaluate 6157, downScroll 6175, go 6176, finish 6189, update 6193, snapCam 6211, applyCam 6214, drawLand 6215, blit 6221, renderMove 6224, debug 6298

**Director** (line 640): pick 642

**Down** (line 4020): markDirty 4029, refresh 4030, closed 4031, tilesReady 4032, build 4034, release 4084, curSig 4087, take 4088, tick 4089, paintStage 4104, pick 4114, camUpdate 4115, update 4122, stagePaint 4142, paintTunnel 4297, paintCave 4316, boulderAt 4335, paintMouths 4349, shrubAt 4393, paintSurfaceExtras 4398, paintEntrance 4404, sprite 4434, furStrokes 4435, bearSprite 4442, beaverSprite 4473, tailSprite 4506, sleeperSprite 4507, swimmer 4510, traveller 4530, attnTargets 4543, beaverAt 4550, chipAt 4562, drawLife 4576, drawClosed 4638

**Up** (line 1410): build 1418, markDirty 1430, refreshSome 1431, refreshAll 1439, camera 1445, attnTargets 1455, drawSky 1461, drawMilkyWay 1478, drawAurora 1493, drawSkyGrade 1525, buildCirrus 1542, tintCirrus 1551, drawCirrus 1558, birdFlight 1571, drawBirds 1578, treeSeason 1596, buildTrees 1597, paintTree 1616, refreshTrees 1651, drawGround 1676

**North** (line 810): build 816, markDirty 882, refreshSome 883, refreshAll 884, refresh 887, paintSky 919, paint_far 932, paint_mid 962, paint_shore 979, paint_spit 999, paint_near 1021, paint_point 1055, paint_stand 1094, paintBoat 1108, paintCabin 1119, dockSprite 1165, drawPoint 1190, occ 1211, drawCabinLive 1218, coniferSprite 1253, bushSprite 1269, birchSprite 1284, snagSprite 1301, camera 1307, shift 1314, sx 1315, layer 1316, drawSky 1318, drawStars 1327, drawSunMoon 1345, drawClouds 1375, drawBand 1395

**Faults** (line 528): note 530, total 531

## Where to look for common tasks
- **Wildlife identity, season, lifecycle, persistence:** `Wild.DEFS`, `Wild.YOUNG`, `Wild.SP`, `Wild.status`, `Wild.lifecycle`, `Wild.init`, `Wild.load/save/valid`, `Wild.nextId`, `Wild.MIN`. Ids are issued from the saved `mx` marks and species already founded are recorded in `fd` (a restart cannot recreate a retired individual).
- **Deer simulation and drawing:** `Wild.intent`, `Wild.step`, `Wild.deerAt`, `drawDeer`, `drawDeerFront`, `turnF`, `faceW`.
- **Burrowing/den animals (surface and underground):** `Wild.SURF`, `Wild.trip` (outing, tunnel stretch `tn`, return to shelter `ret`), `Wild.lifeState`, `Wild.critters`, `Wild.drawCritter`, `Wild.walkFrame`, `Wild.bearFrame`, `Down.drawLife`, `Down.traveller`, `Down.swimmer`, `Wild.beaverPhase`, `Down.beaverAt`.
- **Birds and nests:** `Wild.nest`, `Wild.nests`, `Eagle`, `RavenFly`, `HawkSoar`, `Owl`, `DuskOwl`, `owlFlight`, `drawRaven(c,x,y,s,face,fl,mk,amp,pitch)`, `Up.drawPerched`, `Fauna.spawn`, `planDay` events with `who`.
- **Attention and transitions:** `Attn.update/release/settled/zoomPass/targets`, `Director.go/update/renderMove/snapTo`, `Wild.attn`, `Down.attnTargets`.
- **Resilience:** `guard`, `Faults.note`, the guarded calls in `frameBody`, start-of-frame context reset.
- **Caches:** `North.refresh/refreshSome`, `Up.refreshSome` (job queue `rq`), `Down.sprite` (+ `Down.spr`), `Wild.memo`, `Up.sheetShift`.

## Storage keys and locks
`lookout.wx.v1`, `lookout.kp.v1`, `lookout.ground.v1`, `lookout.quality.v1`, `lookout.wild.v1` (+ `.bak`, schema v2: `animals`, `fd`, `mx`, `rev`; v1 `deer` still read; newer schemas read-only). Single writer: Web Lock `lookout-ground-writer` (`Writer.own`). Any query parameter = preview = no reads/writes of wildlife and ground state, no writes of any production key.

## Existing preview examples
`?view=north|up|west|east|south|down` (choose one); omit view for the director; `director=1` starts the chosen view then runs. `hour`, `date`, `speed`, `season`, `weather`, `temp`, `moon`, `moment`, `tilt`, `head`, `debug`, `res`, `seed`, `kp`, `dwell`, `pan`, `snow`, `wet`, `goto`, `hold`, `habitat`, `perf`. Inspect `forceMoment` for the supported events (`deer`, `deers`, `deerw`, `owl`, `owlw`, `eagle`, `swans`, `raven`, `hawk`, `perch`, `santa`, `fireball`, ...). Do not change established syntax casually.

## Findings from the original snapshot: status
Resolved in code (see Phase1.md ledger for evidence): clock removal and 22:00/23:00 timing, transition geometry, FoothillDeer sign errors (replaced by the `Wild` deer), ground provenance, `S.spawned`/`East.sched` pruning, near-black early path, offline shell and writer lock, adaptive quality. Still to re-verify on a real device: everything marked outstanding in Phase1.md/Phase2.md.

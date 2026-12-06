# Code map — generated against the current implementation

Source: `index.html` at build **p1-09a-41** (`VERSION` in `sw.js`), 6518 lines, 750,270 bytes, SHA-256 `553ae84387a8c9c2d897a3ede2d873ab756f6b5d085840b349b35c82a2a757ba`. Line numbers drift: **search the symbol names**. Regenerate after large edits with `python tools/codemap.py` (derived from top-level `const|let|function|class` declarations and the `  name(` methods of the major objects; the responsibility text is maintained in that script).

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
| 2311 | West, drawSceneWest | West view: woodland, granite peaks, spit trees |
| 2695 | East, drawSceneEast | East view: town, roads, rail, routines (no visible people) |
| 3384 | South, drawSceneSouth | South view: plains, sagebrush, distant herds (`herd`, `drawHerds`, `herdAnimal`) |
| 3783 | GROUND_KEY, Ground, groundStep, groundCatchUp, groundSave, updateGround | Persistent snow/wet ground state (`lookout.ground.v1`), bounded catch-up |
| 3867 | D_WORLD, D_STAGES, dBase, drawSleeper, drawVole, Down, drawSceneDown | Down view: tiled cutaway, habitats and tunnels (`G.hab`, `tunnels`), sleeper sprites, `drawLife`, `traveller`, `swimmer`, `attnTargets` |
| 4688 | Actors, wildCount, animalCol, faceW, turnF, drawGround, drawGroundFront, drawBearRear, drawDeerFront, drawDeer, owlFlight, drawOwl, Owl, drawEaglePlan, Eagle, drawSwan, drawSwanFront, Swans, drawRaven, RavenFly, HawkSoar, DuskOwl, Santa, Fauna | Wildlife artwork and scheduled actors; shared turning helpers `turnF`/`faceW` |
| 5058 | Wild | Persistent wildlife registry: identities, seasonal presence, lifecycle, persistence (`lookout.wild.v1`), surface trips, deer simulation, nests, critters |
| 5528 | Ambient, Sky, Water, Precip, Smoke, SkyClouds, skyPass | Ambient effects, sky pass, water, precipitation, shared cloud masks |
| 5958 | setView, withView, lightRefresh, Attn | View switching, dirty-key light refresh, camera attention (glance/focus, zoom, release before a turn) |
| 6290 | resize, updateWorld, makeActor, forceMoment, frame, frameBody, drawScene, drawOverlay, drawDebug | Main loop (`frameBody`: guarded updates then guarded draw), lifecycle, forced previews, compositing |

## Methods of the major objects (name, line)

**Wild** (line 5058): spOf 5082, isDeer 5083, byId 5084, ageD 5085, stage 5086, mark 5087, grow 5088, sz 5089, young 5090, hawkSummer 5091, status 5092, memo 5099, lifeState 5100, lifeState0 5101, ids 5105, sight 5107, trait 5108, hydrate 5113, valid 5116, load 5131, save 5136, adopt 5150, reconcile 5151, init 5155, intent 5176, settle 5189, update 5190, actOf 5214, badWx 5219, trip 5220, stepOther 5240, mother 5245, nextId 5246, lifecycle 5247, beaver 5276, beaverPhase 5277, stepBeaver 5284, step 5289, pos 5338, coat 5343, critters 5344, kidsOf 5362, walkFrame 5363, bearFrame 5367, drawCritter 5371, coatTag 5409, coatSprite 5416, nestBack 5420, nestFront 5428, nest 5435, nests 5458, tripOf 5484, tripAl 5485, tripAl0 5486, deerAt 5487, draw 5491, attn 5506, herdSize 5519, count 5525

**Attn** (line 5971): settled 5976, busy 5977, reset 5978, amp 5979, maxX 5980, maxY 5981, apply 5982, applyUp 5983, zoomPass 5984, targets 5990, pick 5998, release 6009, update 6013, init 6067, dwellMs 6068, minDwellMs 6069, main 6070, active 6071, ready 6072, isSide 6073, ease 6074, ensureBuilt 6075, resized 6076, snapTo 6083, activity 6087, leadMs 6096, score 6101, evaluate 6150, go 6168, finish 6181, update 6185, snapCam 6203, applyCam 6206, drawLand 6207, blit 6213, renderMove 6216, debug 6283

**Director** (line 640): pick 642

**Down** (line 4017): markDirty 4026, refresh 4027, closed 4028, build 4030, release 4080, curSig 4083, take 4084, tick 4085, paintStage 4100, pick 4110, camUpdate 4111, update 4118, stagePaint 4138, paintTunnel 4293, paintCave 4312, boulderAt 4331, paintMouths 4345, shrubAt 4389, paintSurfaceExtras 4394, paintEntrance 4400, sprite 4430, furStrokes 4431, bearSprite 4438, beaverSprite 4469, tailSprite 4502, sleeperSprite 4503, swimmer 4506, traveller 4526, attnTargets 4539, beaverAt 4546, chipAt 4558, drawLife 4572, drawClosed 4634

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

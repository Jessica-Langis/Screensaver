# Regenerates CODE_MAP.md from index.html (test/doc tool only): python tools/codemap.py
import re, hashlib
raw = open('index.html', 'rb').read(); s = raw.decode('utf-8'); L = s.split('\n')
sw = re.search(r"VERSION\s*=\s*'([^']+)'", open('sw.js', encoding='utf-8').read()).group(1)
top = [(i, m.group(2)) for i, l in enumerate(L, 1) for m in [re.match(r'^(const|let|var|function|class)\s+([A-Za-z_$][\w$]*)', l)] if m]
ln = {n: i for i, n in top}
def end_of(n):
    idx = [i for i, _ in top]; k = idx.index(ln[n]); return idx[k + 1] - 1 if k + 1 < len(idx) else len(L)
def methods(n, limit=120):
    out = []
    for i in range(ln[n], end_of(n) + 1):
        m = re.match(r'^  ([A-Za-z_]\w*)\(', L[i - 1])
        if m and m.group(1) not in ('if', 'for', 'while', 'switch', 'return'): out.append(f"{m.group(1)} {i}")
    return out[:limit]
G = [
 (['HOME','TUNE','Q','PV','IS_PREVIEW','PERF','DIR_ON'], "Config, tuning, preview parameters (any query = preview: no production writes), opt-in perf counters"),
 (['Writer','Quality','setTier','qualityDecide','qualityRec','storeIfNewer','QKEY'], "Single-writer lock (`lookout-ground-writer`), adaptive quality tiers (`lookout.quality.v1`), newer-wins storage helper"),
 (['clamp','lerp','smooth','mix','scl','rgb','mulberry32','hashStr','rngFor','hash1','noise1','mk','lerpPts'], "Shared maths, colour, seeded PRNG and canvas factory (`mk`)"),
 (['SimClock','sunCoords','moonCoords','horiz','findCrossing','STARS','MW','SHOWERS','updateAstro','nightState'], "Simulation clock, astronomy, star/Milky Way data, 22:00 dim / 23:00 near-black state"),
 (['seasonOf','holidaysOf','SEASON_LOOK','lookFor','Wx','WX_KEY','wxTarget','Aur','KP_KEY','kpNow','frontNow'], "Season looks, weather/Kp/aurora feeds and caches (`lookout.wx.v1`, `lookout.kp.v1`)"),
 (['S','planDay'], "Shared world state `S`; seeded daily plan of events (each carries `who`, the individual)"),
 (['screenCv','screenCtx','guard','Faults','cv','camBasis','project','HOR','computeLight','L','shade','aer','castShadow','gShade'], "Render target, fault guard (`guard`, `Faults`, `window.__faults`), camera projection, shared lighting `L`, shading, cast shadows"),
 (['Director'], "View director: scoring, dwell, pans/tilts, `renderMove` (pan feather `F`), attention hold/release hook (extended after `Attn`)"),
 (['sprig','boughMass','buildClouds','buildBands','mtnProfile','DOCK'], "Evergreen foliage (tapered `sprig` clusters, `boughMass`), mountain and cloud builders, North dock geometry"),
 (['North','VIEW'], "North view (lake clearing, cabin, dock, headland); `VIEW` aliases the active lake view"),
 (['Up','drawSceneUp'], "Up view: sky, clouds (sheet + formations, `sheetShift`), moon/stars, flyers, perched birds, `refreshSome` job queue"),
 (['West','drawSceneWest'], "West view: woodland, granite peaks, spit trees"),
 (['East','drawSceneEast'], "East view: town, roads, rail, routines (no visible people)"),
 (['South','drawSceneSouth'], "South view: plains, sagebrush, distant herds (`herd`, `drawHerds`, `herdAnimal`)"),
 (['GROUND_KEY','Ground','groundStep','groundCatchUp','groundSave','updateGround'], "Persistent snow/wet ground state (`lookout.ground.v1`), bounded catch-up"),
 (['D_WORLD','D_STAGES','dBase','drawSleeper','drawVole','Down','drawSceneDown'], "Down view: tiled cutaway, habitats and tunnels (`G.hab`, `tunnels`), sleeper sprites, `drawLife`, `traveller`, `swimmer`, `attnTargets`"),
 (['Actors','wildCount','animalCol','faceW','turnF','drawGround','drawGroundFront','drawBearRear','drawDeerFront','drawDeer','owlFlight','drawOwl','Owl','drawEaglePlan','Eagle','drawSwan','drawSwanFront','Swans','drawRaven','RavenFly','HawkSoar','DuskOwl','Santa','Fauna'], "Wildlife artwork and scheduled actors; shared turning helpers `turnF`/`faceW`"),
 (['Wild'], "Persistent wildlife registry: identities, seasonal presence, lifecycle, persistence (`lookout.wild.v1`), surface trips, deer simulation, nests, critters"),
 (['Ambient','Sky','Water','Precip','Smoke','SkyClouds','skyPass'], "Ambient effects, sky pass, water, precipitation, shared cloud masks"),
 (['setView','withView','lightRefresh','Attn'], "View switching, dirty-key light refresh, camera attention (glance/focus, zoom, release before a turn)"),
 (['resize','updateWorld','makeActor','forceMoment','frame','frameBody','drawScene','drawOverlay','drawDebug'], "Main loop (`frameBody`: guarded updates then guarded draw), lifecycle, forced previews, compositing"),
]
o = [f"# Code map — generated against the current implementation\n\nSource: `index.html` at build **{sw}** (`VERSION` in `sw.js`), {len(L)} lines, {len(raw):,} bytes, SHA-256 `{hashlib.sha256(raw).hexdigest()}`. Line numbers drift: **search the symbol names**. Regenerate after large edits with `python tools/codemap.py` (derived from top-level `const|let|function|class` declarations and the `  name(` methods of the major objects; the responsibility text is maintained in that script).\n\nOnly `index.html` and `sw.js` ship. `tools/` is test/doc-only (see TESTING.md). Single file, Canvas 2D, no libraries. Static checks: `node tools/lint.mjs`.\n\n## Top-level map\n\n| First line | Symbols | Responsibility |\n|---:|---|---|\n"]
for names, resp in G:
    p = [n for n in names if n in ln]
    if p: o.append(f"| {min(ln[n] for n in p)} | {', '.join(p)} | {resp} |\n")
o.append("\n## Methods of the major objects (name, line)\n")
for n in ['Wild', 'Attn', 'Director', 'Down', 'Up', 'North', 'Faults']:
    if n in ln: o.append(f"\n**{n}** (line {ln[n]}): " + ", ".join(methods(n)) + "\n")
o.append(open('CODE_MAP.md', encoding='utf-8').read().split('## Where to look for common tasks')[1].join(['\n## Where to look for common tasks', '']) if '## Where to look for common tasks' in open('CODE_MAP.md', encoding='utf-8').read() else '')
open('CODE_MAP.md', 'w', encoding='utf-8').write(''.join(o))
print(len(''.join(o)), 'chars')

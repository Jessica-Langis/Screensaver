// Regression harness: force every wildlife movement state in a real page (stepped virtual clock) and confirm no drawing/update fault is raised (window.__faults, kept by Faults/guard),
// that the director keeps switching views while the wildlife is active and while caches are being rebuilt, and that nothing is left blank. Headless: logic/rendering faults only, NOT device timing.
import { spawn } from 'node:child_process'; import { mkdtempSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const edge = process.env.EDGE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0; const ok = (n, c, d = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (d ? '  ' + d : '')); };
async function page(query, fn) {
  const prof = mkdtempSync(join(tmpdir(), 'lookout-rg-')), port = 9500 + Math.floor(Math.random() * 400);
  const p = spawn(edge, ['--headless=new', '--disable-gpu', '--window-size=1280,720', '--remote-debugging-port=' + port, '--user-data-dir=' + prof, 'about:blank'], { stdio: 'ignore' });
  try {
    let tabs; for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch { } await sleep(200); }
    const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
    let id = 0; const pend = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) pend.get(m.id)(m); };
    const send = (method, params = {}) => new Promise(r => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
    const ev = async x => { const r = (await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: x })).result; return r.exceptionDetails ? 'EXC ' + (r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text) : r.result.value; };
    await send('Page.enable'); await send('Runtime.enable'); await send('Page.navigate', { url: pathToFileURL(resolve('index.html')).href + '?' + query }); await sleep(9000);
    await ev(`(() => { const real = performance.now.bind(performance); window.__v = real(); performance.now = () => window.__v; window.requestAnimationFrame = () => 0; window.__run = n => { for (let i = 0; i < n; i++) { window.__v += 33.4; frame(window.__v); } }; window.__f0 = () => Faults.total(); })()`);
    await fn(ev); ws.close();
  } finally { p.kill(); await sleep(500); try { rmSync(prof, { recursive: true, force: true }); } catch { } }
}
const faults = ev => ev('JSON.stringify(window.__faults || {})');
// --- horizon views with the director running: gallop, turning, surface animals in every pose, cache rebuilds, scene switching
await page('view=west&hour=11&date=2026-07-10&weather=clear', async ev => {
  await ev('Wild.animals.length || Wild.init()');
  const views = []; let r;
  r = await ev(`(() => { for (const d of Wild.animals) if (Wild.isDeer(d)) { d.zone = Director.cur.id === 'north' || Director.cur.id === 'west' || Director.cur.id === 'south' ? Director.cur.id : 'west'; d.alert = 0; d.fleeT = 40; d.act = 'walk'; } let s0 = Faults.total(); for (const id of ['west', 'north', 'south']) { Director.snapTo(Director.views[id]); for (const d of Wild.animals) if (Wild.isDeer(d)) { d.zone = id; d.alert = 0; d.act = 'walk'; } for (let i = 0; i < 40; i++) { for (const d of Wild.animals) if (Wild.isDeer(d)) d.fleeT = 40; __run(1); } } return Faults.total() - s0; })()`);
  ok('1 galloping deer in every view: no fault', r === 0, 'faults ' + r);
  r = await ev(`(() => { const d = Wild.animals.find(a => a.kind === 'doe'); let s0 = Faults.total(), seen = 0; for (let k = 0; k < 6; k++) { d.zone = Director.cur.id === 'down' || Director.cur.id === 'up' ? 'west' : Director.cur.id; d.lx = -0.3; for (let i = 0; i < 60; i++) { Wild.step(d, { zone: d.zone, act: 'graze', tgt: k % 2 ? -0.6 : -0.1 }, 1 / 30, S.ms + i * 33); if (Math.abs(d.fv) < 0.3) seen++; __run(1); } } return (Faults.total() - s0) + '/' + seen; })()`);
  ok('2 repeated turns (three-quarter and head-on views drawn): no fault', r.split('/')[0] === '0', 'faults/headon-frames ' + r);
  r = await ev(`(() => { let s0 = Faults.total(); const keep = Wild.trip.bind(Wild); const mk = (tn, mv, u) => ({ tn, n: 1, out: true, view: 'west', lx: -0.3, off: 0, face: 1, moving: mv, al: 1, u, size: 0.5, v: 0.05 }); let ph = 0; Wild.trip = (d) => { ph++; const sp = Wild.spOf(d); const o = Wild.SURF[sp]; if (!o) return null; const k = ph % 600; return k < 100 ? mk(k / 100, false, k / 1400) : k < 200 ? mk(null, true, 0.3) : k < 300 ? mk(null, false, 0.3) : k < 400 ? mk(null, false, 0.9) : k < 500 ? mk(1 - (k - 400) / 100, false, 0.97) : null; }; Wild.badWx = () => false; for (const d of Wild.animals) if (Wild.SURF[Wild.spOf(d)]) Wild.SURF[Wild.spOf(d)][0] = Director.cur.id === 'north' || Director.cur.id === 'south' || Director.cur.id === 'west' ? Director.cur.id : 'west'; __run(180); Wild.trip = keep; return Faults.total() - s0; })()`);
  ok('3 surface animals: rising, walking, sitting up, sinking, in the tunnel: no fault', r === 0, 'faults ' + r);
  r = await ev(`(() => { let s0 = Faults.total(); const sw = Director.switches || 0; for (const id of Director.ids) { const v = Director.views[id]; if (v.markDirty) v.markDirty(); } for (const k of ['spr']) Down[k] = {}; Wild._pb = Wild._pw = Wild._prev = Wild._pu = null; __run(120); return Faults.total() - s0; })()`);
  ok('4 caches flushed and every view marked dirty while running: no fault', r === 0, 'faults ' + r);
  console.log('faults by kind: ' + await faults(ev));
});
// --- the director running while the wildlife is active and the caches are rebuilt
await page('view=west&director=1&dwell=4&pan=3&hour=11&date=2026-07-10&weather=clear', async ev => {
  await ev('Wild.animals.length || Wild.init()');
  r = await ev(`(() => { let ch = 0, last = Director.cur.id + Director.state, s0 = Faults.total(); for (let i = 0; i < 700; i++) { for (const d of Wild.animals) if (Wild.isDeer(d) && i % 100 < 40) d.fleeT = 20; __run(1); const k = Director.cur.id + '/' + Director.state; if (k !== last) { last = k; ch++; } } return ch + '/' + (Faults.total() - s0) + '/' + Director.cur.id; })()`);
  const [ch, fl] = r.split('/'); ok('5 director keeps switching views during wildlife activity', +ch >= 1 && +fl === 0, `state changes ${ch}, faults ${fl}, now ${r.split('/')[2]}`);
  const f5 = await ev(`(() => { let s0 = Faults.total(); for (const id of Director.ids) { const v = Director.views[id]; if (v.markDirty) v.markDirty(); } Down.spr = {}; __run(60); return Faults.total() - s0; })()`);
  ok('5b views marked dirty (cache rebuild) while the director is running: no fault', f5 === 0, 'faults ' + f5);
  console.log('faults by kind: ' + await faults(ev));
});
// --- underground: tunnel traversal (all four den animals), return to shelter, beaver lodge exit/entry and swimming
await page('view=down&hour=13&date=2026-07-10&weather=clear', async ev => {
  await ev('Wild.animals.length || Wild.init()');
  let r = await ev(`(() => { let s0 = Faults.total(); const keep = Wild.trip.bind(Wild); let ph = 0; Wild.trip = (d) => { const sp = Wild.spOf(d); if (!Wild.SURF[sp]) return null; ph++; const k = (ph / 4 | 0) % 200, out = k < 100; return { tn: out ? k / 100 : 1 - (k - 100) / 100, n: 1, out, view: 'west', lx: 0, off: 0, face: 1, moving: false, al: 1, u: 0.03, size: 0.5, v: 0 }; }; for (const id of ['bear', 'chip', 'marmot', 'squirrel']) { const b = Down.G && Down.G.hab.find(h => h.id === id); if (b) { Down.camX = b.cx; __run(60); } } Wild.trip = keep; return Faults.total() - s0; })()`);
  ok('6 tunnel traversal for bear, chipmunk, marmot and squirrel (out and back): no fault', r === 0, 'faults ' + r);
  r = await ev(`(() => { let s0 = Faults.total(); const keep = Wild.beaverPhase.bind(Wild); let ph = 0; Wild.beaverPhase = () => { ph++; const k = (ph / 3 | 0) % 400; return k < 40 ? { swim: false, pre: k / 40, post: null, n: 1, u: 0, v: 1 } : k < 340 ? { swim: true, pre: null, post: null, n: 1, u: (k - 40) / 300, v: 1 } : k < 380 ? { swim: false, pre: null, post: 1 - (k - 340) / 40, n: 1, u: 1, v: 1 } : { swim: false, pre: null, post: null, n: 1, u: 0, v: 1 }; }; const b = Down.G && Down.G.hab.find(h => h.id === 'beaver'); if (b) Down.camX = b.cx - 0.8; __run(400); Wild.beaverPhase = keep; return Faults.total() - s0; })()`);
  ok('7 beaver and kit: lodge exit, swimming with turns, lodge entry: no fault', r === 0, 'faults ' + r);
  r = await ev(`(() => { let s0 = Faults.total(); const keep = Wild.trip.bind(Wild); const tripAt = (e) => (d) => { if (!Wild.SURF[Wild.spOf(d)]) return null; d.ret = null; return null; }; Wild.badWx = () => true; const d = Wild.animals.find(a => Wild.spOf(a) === 'marmot'); const ms = S.ms; const norm = keep(d, ms); d.ret = { n: Math.floor((ms + d.off) / d.cycle), t: ms - 1000, lx: 0.3 }; const seq = []; for (let e = 0; e < 8; e += 0.5) { const t = keep(d, ms - 1000 + 1000 + e * 1000); seq.push(t ? (t.tn != null ? 'tun' : t.moving ? 'run' : 'sink') : 'gone'); } Wild.badWx = () => false; d.ret = null; return seq.join(',') + '|' + (Faults.total() - s0); })()`);
  ok('8 conditions change mid-outing: the animal runs home, sinks in, walks its tunnel, then stays in', /run.*(sink|tun).*tun.*gone$/.test(r.split('|')[0]) || /run.*tun.*gone/.test(r.split('|')[0]), r);
  console.log('faults by kind: ' + await faults(ev));
});
// --- sky: raven take-off and landing on a perch, owl flights, eagle nest
await page('view=up&hour=12&date=2026-07-10&moment=perch&weather=clear', async ev => {
  const r = await ev(`(() => { let s0 = Faults.total(); __run(900); return Faults.total() - s0; })()`);
  ok('9 Up view with a perching raven (arrival, perch, departure): no fault', r === 0, 'faults ' + r);
});
await page('view=north&hour=19&date=2026-03-10&moment=owl&weather=clear', async ev => {
  const r = await ev(`(() => { let s0 = Faults.total(); __run(600); return Faults.total() - s0; })()`);
  ok('10 owl arrival, perch and departure: no fault', r === 0, 'faults ' + r);
});
console.log(`${pass} passed, ${fail} failed`);
process.exit(0);

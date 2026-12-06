// P1-05A: two tabs of one profile (same origin) share localStorage: one writer, takeover adopts the newer record, stale feeds never overwrite.
import { spawn } from 'node:child_process'; import { mkdtempSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { pathToFileURL } from 'node:url';
const edge = process.env.EDGE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', sleep = ms => new Promise(r => setTimeout(r, ms));
const url = new URL('index.html', pathToFileURL(process.cwd() + '/')).href;
const prof = mkdtempSync(join(tmpdir(), 'lookout-tabs-')), dport = 9300 + Math.floor(Math.random() * 500), D = `http://127.0.0.1:${dport}`;
const p = spawn(edge, ['--headless=new', '--disable-gpu', '--remote-debugging-port=' + dport, '--user-data-dir=' + prof, 'about:blank'], { stdio: 'ignore' });
async function tab(u) { const t = await (await fetch(`${D}/json/new?${encodeURIComponent(u)}`, { method: 'PUT' })).json(); const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) pend.get(m.id)(m); };
  const send = (method, params = {}) => new Promise(r => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  await send('Emulation.setFocusEmulationEnabled', { enabled: true }); await send('Page.bringToFront');
  return { ev: async x => { const r = (await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true })).result; return r.exceptionDetails ? 'EXC ' + r.exceptionDetails.exception?.description : r.result.value; }, close: async () => { ws.close(); await fetch(`${D}/json/close/${t.id}`); } }; }
const ok = (n, c, extra = '') => console.log((c ? 'PASS ' : 'FAIL ') + n + (extra ? '  ' + extra : ''));
// jump this tab's clock 40 s ahead (once) and run one frame so the 30 s save interval elapses; returns the stored record
const bump = (t, snow) => t.ev(`(() => { if (!window.__off) { const r = performance.now.bind(performance); window.__off = 0; performance.now = () => r() + window.__off; } window.__off += 40000; ${snow != null ? `Ground.snow = ${snow};` : ''} Ground.saved = -999; frame(performance.now()); return localStorage.getItem('lookout.ground.v1'); })()`);
const snowOf = r => { try { return JSON.parse(r).snow; } catch { return r; } };
try {
  await sleep(1500);
  const A = await tab(url); await sleep(3500); const B = await tab(url); await sleep(3500);
  console.log('locks api:', await A.ev('typeof navigator.locks'), '| A own', await A.ev('Writer.own'), '| B own', await B.ev('Writer.own'));
  ok('1 first tab owns the writer, second does not', (await A.ev('Writer.own')) === true && (await B.ev('Writer.own')) === false);
  let r = await bump(A, 0.11); ok('2 writer tab saves', Math.abs(snowOf(r) - 0.11) < 0.02, r);
  r = await bump(B, 0.77); ok('3 secondary tab cannot overwrite (stored stays ~0.11)', Math.abs(snowOf(r) - 0.11) < 0.02, r);
  await A.close(); await sleep(1500);
  ok('4 secondary becomes writer after the owner closes', (await B.ev('Writer.own')) === true);
  r = await bump(B, 0.77); ok('5 takeover adopts the newer stored record instead of overwriting (B snow ~0.11)', Math.abs(await B.ev('Ground.snow') - 0.11) < 0.02 && Math.abs(snowOf(r) - 0.11) < 0.02, r);
  r = await bump(B); ok('6 next save writes normally from the adopted state', Math.abs(snowOf(r) - 0.11) < 0.05, r);
  ok('7 stale feed cannot replace a newer cached feed', (await B.ev(`localStorage.setItem('lookout.wx.v1', JSON.stringify({ data: { n: 'new' }, fetchedAt: 2000 })); const w = storeIfNewer('lookout.wx.v1', { data: { n: 'old' }, fetchedAt: 1000 }); const a = JSON.parse(localStorage.getItem('lookout.wx.v1')).data.n; const w2 = storeIfNewer('lookout.wx.v1', { data: { n: 'newer' }, fetchedAt: 3000 }); JSON.stringify([w, a, w2, JSON.parse(localStorage.getItem('lookout.wx.v1')).data.n])`)) === '[false,"new",true,"newer"]');
  const P = await tab(url + '?view=north&hour=12&snow=0.9'); await sleep(3000); const before = await B.ev(`localStorage.getItem('lookout.ground.v1')`);
  await P.ev(`(() => { const r = performance.now.bind(performance); performance.now = () => r() + 90000; Ground.saved = -999; frame(performance.now()); })()`);
  ok('8 preview tab never writes production state and takes no lock', (await B.ev(`localStorage.getItem('lookout.ground.v1')`)) === before && (await P.ev('Writer.own')) === false);
} finally { p.kill(); await sleep(800); try { rmSync(prof, { recursive: true, force: true }); } catch { } process.exit(0); }

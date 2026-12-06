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

const ids = t => t.ev('JSON.stringify(Wild.animals.map(d => d.id))').then(JSON.parse);
const stored = t => t.ev('localStorage.getItem("lookout.wild.v1")').then(r => { try { return JSON.parse(r); } catch { return null; } });
const prep = t => t.ev('(() => { if (!Wild.animals.length) Wild.init(); return Wild.animals.length; })()');
try {
  await sleep(1500);
  const A = await tab(url); await sleep(3500); const B = await tab(url); await sleep(3500);
  await prep(A); await prep(B);
  ok('W1 first tab owns the writer, second does not', (await A.ev('Writer.own')) === true && (await B.ev('Writer.own')) === false);
  await A.ev('Wild.save(S.ms + 1e5, true)'); let r0 = await stored(A);
  ok('W2 writer tab stores a founding record', r0 && r0.fd && r0.animals.length >= 20, r0 ? 'rev ' + r0.rev + ' n=' + r0.animals.length : 'none');
  await A.ev('Wild.animals = Wild.animals.filter(d => d.id !== "deer-02"); Wild.save(S.ms + 2e5, true)'); const rA = await stored(A);
  ok('W3 owner retires deer-02 and the change is stored (rev up)', rA.rev > r0.rev && !rA.animals.some(d => d.id === 'deer-02'), 'rev ' + rA.rev);
  await B.ev('Wild.save(S.ms + 3e5, true)'); const rB = await stored(B);
  ok('W4 secondary tab cannot overwrite (rev and roster unchanged)', rB.rev === rA.rev && !rB.animals.some(d => d.id === 'deer-02'));
  await A.close(); await sleep(1500);
  ok('W5 secondary becomes writer after the owner closes', (await B.ev('Writer.own')) === true);
  await B.ev('Wild.save(S.ms + 4e5, true)'); const bIds = await ids(B), rC = await stored(B);
  ok('W6 takeover adopts the newer record: deer-02 is not resurrected from the stale copy', !bIds.includes('deer-02') && !rC.animals.some(d => d.id === 'deer-02') && rC.rev >= rA.rev, 'rev ' + rC.rev);
  await B.ev('Wild.animals = Wild.animals.filter(d => !/^bear/.test(d.id)); Wild.save(S.ms + 6e5, true)'); const rD = await stored(B);
  ok('W7 next save from the new owner writes normally and keeps both retirements', rD.rev > rC.rev && !rD.animals.some(d => d.id === 'deer-02' || /^bear/.test(d.id)) && rD.fd.includes('bear'), 'rev ' + rD.rev);
  const P = await tab(url + '?view=north&hour=12'); await sleep(3000); const before = await B.ev('localStorage.getItem("lookout.wild.v1")');
  await P.ev('Wild.init(); Wild.save(S.ms + 9e6, true)');
  ok('W8 preview tab never writes wildlife state', (await B.ev('localStorage.getItem("lookout.wild.v1")')) === before);
} finally { p.kill(); await sleep(800); try { rmSync(prof, { recursive: true, force: true }); } catch { } process.exit(0); }

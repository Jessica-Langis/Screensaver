// P1-05A: service-worker shell + two-tab writer tests. Local HTTP server on a subpath (simulates GitHub Pages project path), throwaway Edge profile.
import { spawn } from 'node:child_process'; import { pathToFileURL } from 'node:url'; import { createServer } from 'node:http'; import { mkdtempSync, rmSync, readFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
const edge = process.env.EDGE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', sleep = ms => new Promise(r => setTimeout(r, ms));
const PORT = 8100 + Math.floor(Math.random() * 800), base = `http://127.0.0.1:${PORT}/lookout/`;
let server, mode = { rel: 1, swv: 'p1-09a-63', failIndex: false };
const start = () => new Promise(r => { server = createServer((q, s) => {
  const path = new URL(q.url, base).pathname; let body, type = 'text/html';
  if (path === '/lookout/' || path === '/lookout/index.html') { if (mode.failIndex) { s.writeHead(500); return s.end('boom'); } body = readFileSync('index.html', 'utf8') + `\n<!-- REL${mode.rel} -->`; }
  else if (path === '/lookout/sw.js') { type = 'text/javascript'; body = readFileSync('sw.js', 'utf8').replace("'p1-09a-63'", `'${mode.swv}'`); }
  else { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' }); s.end(body); }).listen(PORT, '127.0.0.1', r); });
const stop = () => new Promise(r => { server.closeAllConnections?.(); server.close(r); });
const prof = mkdtempSync(join(tmpdir(), 'lookout-sw-')), dport = 9300 + Math.floor(Math.random() * 500);
const p = spawn(edge, ['--headless=new', '--disable-gpu', '--remote-debugging-port=' + dport, '--user-data-dir=' + prof, '--disable-renderer-backgrounding', '--disable-background-timer-throttling', 'about:blank'], { stdio: 'ignore' });
const D = `http://127.0.0.1:${dport}`;
async function tab(url) { const t = await (await fetch(`${D}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' })).json(); const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) pend.get(m.id)(m); };
  const send = (method, params = {}) => new Promise(r => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  await send('Emulation.setFocusEmulationEnabled', { enabled: true }); await send('Page.bringToFront');
  return { id: t.id, send, ev: async x => { const r = (await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true })).result; return r.exceptionDetails ? 'EXC ' + r.exceptionDetails.exception?.description : r.result.value; }, nav: u => send('Page.navigate', { url: u }), close: async () => { ws.close(); await fetch(`${D}/json/close/${t.id}`); } }; }
const ok = (n, c, extra = '') => console.log((c ? 'PASS ' : 'FAIL ') + n + (extra ? '  ' + extra : ''));
const state = t => t.ev(`(async () => { const r = await navigator.serviceWorker.getRegistration(); const ks = await caches.keys(); const ents = []; for (const k of ks) ents.push(k + ':' + (await (await caches.open(k)).keys()).length);
  return JSON.stringify({ rendering: typeof S !== 'undefined' && !!document.querySelector('canvas') && S.ms > 0, rel: [...document.childNodes].some(n => n.nodeType === 8 && n.data.includes('REL2')) ? 2 : [...document.childNodes].some(n => n.nodeType === 8 && n.data.includes('REL1')) ? 1 : 0, controlled: !!navigator.serviceWorker.controller, active: r && r.active ? r.active.scriptURL.split('/').pop() : null, waiting: !!(r && r.waiting), installing: !!(r && r.installing), caches: ents }); })()`);
try {
  await sleep(1500); await start();
  // 1 first online visit primes the shell
  let t = await tab(base); await sleep(5000); await t.ev(`navigator.serviceWorker.ready.then(() => 1)`); await sleep(1000);
  let s = JSON.parse(await state(t)); ok('1 online first visit: worker active + shell cached (2 entries, 1 cache)', s.active === 'sw.js' && s.caches.length === 1 && s.caches[0].endsWith(':2'), JSON.stringify(s));
  // 2 offline reload + query preview + close/reopen
  await stop(); await t.nav(base); await sleep(4000); s = JSON.parse(await state(t)); ok('2 offline reload renders from cache', s.rendering, JSON.stringify(s));
  await t.nav(base + '?view=east&hour=12&weather=clear'); await sleep(4000); s = JSON.parse(await state(t)); ok('2b offline query preview renders', s.rendering);
  await t.close(); t = await tab(base + 'index.html'); await sleep(4000); s = JSON.parse(await state(t)); ok('2c offline close/reopen /index.html renders', s.rendering);
  // 3 successful update: new release is installed, waits, running page is not swapped
  await start(); mode = { rel: 2, swv: 'p1-05a-2', failIndex: false }; await t.nav(base); await sleep(3000); await t.ev('navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => 0)');       // ask for the update check explicitly, then wait for the install (up to 30 s): the browser's own check can lag under load, which made this case flaky
  for (let i = 0; i < 30; i++) { s = JSON.parse(await state(t)); if (s.waiting) break; await sleep(1000); }
  ok('3 update installs and WAITS; this page still REL1, no forced reload', s.waiting && s.rel === 1 && s.active === 'sw.js', JSON.stringify(s));
  await t.close(); await sleep(2500); t = await tab(base); await sleep(6000); s = JSON.parse(await state(t));
  ok('3b after every tab closed, next launch runs REL2 and old cache is deleted', s.rel === 2 && s.caches.length === 1 && s.caches[0].startsWith('lookout-shell-p1-05a-2'), JSON.stringify(s));
  // 4 failed update (index 500 during install): old release stays usable
  mode = { rel: 3, swv: 'p1-05a-3', failIndex: true }; await t.nav(base); await sleep(6000); s = JSON.parse(await state(t));
  ok('4 failed update: not waiting, still REL2 from cache', !s.waiting && s.rel === 2 && s.caches.length === 1, JSON.stringify(s));
  await stop(); await t.nav(base); await sleep(4000); s = JSON.parse(await state(t)); ok('4b offline after failed update still renders REL2', s.rendering && s.rel === 2);
  await t.close();
  // 5 file:// standalone: no worker registration, renders
  const f = await tab(new URL('index.html', pathToFileURL(process.cwd() + '/')).href); await sleep(4000);
  const fr = await f.ev(`JSON.stringify({ r: typeof S !== 'undefined' && !!document.querySelector('canvas') && S.ms > 0, sw: navigator.serviceWorker ? 'api' : 'none', proto: location.protocol })`); ok('5 standalone file:// renders with no worker', JSON.parse(fr).r, fr);
  await f.close();
} finally { p.kill(); try { await stop(); } catch { } await sleep(800); try { rmSync(prof, { recursive: true, force: true }); } catch { } process.exit(0); }

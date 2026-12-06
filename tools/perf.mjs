// Lookout main-thread cost harness (opt-in ?perf=1 diagnostics).
// Usage: node tools/perf.mjs "<query>" [warmSteps=900] [sampleSteps=1800] [headless=1]
// Loads the page in a throwaway Edge profile, then drives frame() synchronously on a virtual 30 FPS clock (33.34 ms/step) and times
// each call with the real clock. Measures main-thread JS + canvas command issue only: NOT GPU/raster, NOT real frame cadence
// (headless/automation rAF is throttled to ~1 Hz after ~10 s, so cadence cannot be measured here). Never quote it as TV FPS.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const [query = 'view=north&hour=13&weather=clear&snow=0.5', warm = '900', sample = '1800', headless = '1'] = process.argv.slice(2);
const edge = process.env.EDGE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const url = pathToFileURL(resolve('index.html')).href + '?perf=1&' + query;
const prof = mkdtempSync(join(tmpdir(), 'lookout-prof-')), port = 9300 + Math.floor(Math.random() * 500);
const p = spawn(edge, [...(headless === '1' ? ['--headless=new'] : []), '--window-size=1920,1080', '--remote-debugging-port=' + port, '--user-data-dir=' + prof,
  '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--disable-backgrounding-occluded-windows', '--disable-features=CalculateNativeWinOcclusion', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
try {
  let tabs; for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch { } await sleep(200); }
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = new Map(), errs = [];
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) pend.get(m.id)(m); else if (m.method === 'Runtime.exceptionThrown') errs.push((m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text || '').split(/\r?\n/)[0]); };
  const send = (method, params = {}) => new Promise(r => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const ev = async x => { const r = (await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true })).result; return r.exceptionDetails ? 'EXC ' + r.exceptionDetails.text : r.result.value; };
  await send('Page.enable'); await send('Runtime.enable'); await send('Emulation.setFocusEmulationEnabled', { enabled: true }); await send('Page.bringToFront');
  await send('Page.navigate', { url });
  await sleep(9000);                                                    // let startup and the headless window's one-off resize settle
  const out = await ev(`(() => {
    const real = performance.now.bind(performance); let v = real(); performance.now = () => v; window.requestAnimationFrame = () => 0;   // virtual clock; the app's own rAF loop is frozen
    const step = () => { v += 1000 / 30 + 0.01; const t = real(); frame(v); return real() - t; };
    for (let i = 0; i < ${+warm}; i++) step();
    __perf.reset(); const before = __perf(), ts = [];
    for (let i = 0; i < ${+sample}; i++) ts.push(step());
    const s = [...ts].sort((a, b) => a - b), n = s.length, mean = s.reduce((a, b) => a + b, 0) / n;
    return JSON.stringify({ steps: n, virtualSec: +(n / 30).toFixed(0), msMean: +mean.toFixed(2), msP50: +s[n >> 1].toFixed(2), msP95: +s[Math.floor(n * 0.95)].toFixed(2), msP99: +s[Math.floor(n * 0.99)].toFixed(2), msMax: +s[n - 1].toFixed(2),
      over25: ts.filter(x => x > 25).length, over33: ts.filter(x => x > 33.3).length, before, after: __perf() });
  })()`);
  let res; try { res = JSON.parse(out); } catch { res = { raw: out }; }
  console.log(JSON.stringify({ query, warmSteps: +warm, ua: await ev('navigator.userAgent'), errors: [...new Set(errs)].slice(0, 5), ...res }));
  ws.close();
} finally { p.kill(); await sleep(500); try { rmSync(prof, { recursive: true, force: true }); } catch { } }

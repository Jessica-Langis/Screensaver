// Deterministic still: node tools/shot.mjs "<query>" <steps> <out.png>  (steps = frames at a virtual 30 FPS clock before capture; rAF loop frozen)
import { spawn } from 'node:child_process'; import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const [query, steps = '300', out = 'shot.png'] = process.argv.slice(2), edge = process.env.EDGE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const prof = mkdtempSync(join(tmpdir(), 'lookout-sh-')), port = 9300 + Math.floor(Math.random() * 500);
const p = spawn(edge, ['--headless=new', '--disable-gpu', '--window-size=1920,1080', '--remote-debugging-port=' + port, '--user-data-dir=' + prof, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
try {
  let tabs; for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch { } await sleep(200); }
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = new Map(), errs = []; ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) pend.get(m.id)(m); else if (m.method === 'Runtime.exceptionThrown') errs.push((m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text || '').split(/\r?\n/)[0]); };
  const send = (method, params = {}) => new Promise(r => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  await send('Page.enable'); await send('Runtime.enable'); await send('Page.navigate', { url: pathToFileURL(resolve('index.html')).href + '?' + query }); await sleep(9000);
  const r = (await send('Runtime.evaluate', { returnByValue: true, expression: `(() => { const real = performance.now.bind(performance); let v = real(); performance.now = () => v; window.requestAnimationFrame = () => 0; ${process.env.PRE || ''};
    for (let i = 0; i < ${+steps}; i++) { v += 1000 / 30 + 0.01; frame(v); } return [typeof Director !== 'undefined' ? Director.debug() : '', ${process.env.EXPR || "''"}].join(' | '); })()` })).result;
  const shot = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
  console.log(r.exceptionDetails ? 'EXC ' + r.exceptionDetails.text : r.result.value, errs.length ? 'ERRORS ' + errs.join('|') : '');
  ws.close();
} finally { p.kill(); await sleep(500); try { rmSync(prof, { recursive: true, force: true }); } catch { } }

// Evaluate a JS expression inside a loaded Lookout preview. Usage: node tools/eval.mjs "<query>" "<expression>"
import { spawn } from 'node:child_process'; import { mkdtempSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const [query, expr] = process.argv.slice(2), edge = process.env.EDGE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const prof = mkdtempSync(join(tmpdir(), 'lookout-ev-')), port = 9300 + Math.floor(Math.random() * 500);
const p = spawn(edge, ['--headless=new', '--disable-gpu', '--remote-debugging-port=' + port, '--user-data-dir=' + prof, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
try {
  let tabs; for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch { } await sleep(200); }
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) pend.get(m.id)(m); };
  const send = (method, params = {}) => new Promise(r => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  await send('Page.enable'); await send('Page.navigate', { url: pathToFileURL(resolve('index.html')).href + '?' + query }); await sleep(4000);
  const r = (await send('Runtime.evaluate', { expression: expr, returnByValue: true })).result; console.log(r.exceptionDetails ? 'EXC ' + JSON.stringify(r.exceptionDetails.exception?.description) : r.result.value); ws.close();
} finally { p.kill(); await sleep(500); try { rmSync(prof, { recursive: true, force: true }); } catch { } }

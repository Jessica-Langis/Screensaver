// Sentinel test: seed lookout.* localStorage keys on a file:// origin in a throwaway profile, load a preview URL, confirm keys unchanged.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const query = process.argv[2] || 'view=north&hour=13&snow=0.5&wet=0.2', secs = +(process.argv[3] || 40);
const edge = process.env.EDGE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const base = pathToFileURL(resolve('index.html')).href;
const prof = mkdtempSync(join(tmpdir(), 'lookout-iso-')), port = 9800 + Math.floor(Math.random() * 100);
const p = spawn(edge, ['--headless=new', '--disable-gpu', '--remote-debugging-port=' + port, '--user-data-dir=' + prof, '--allow-file-access-from-files', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
try {
  let tabs; for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch { } await sleep(200); }
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) pend.get(m.id)(m); };
  const send = (method, params = {}) => new Promise(r => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const ev = async x => (await send('Runtime.evaluate', { expression: x, returnByValue: true })).result.result.value;
  await send('Page.enable'); await send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await send('Page.navigate', { url: base }); await sleep(8000);                         // production load seeds its own keys
  await ev(`localStorage.setItem('lookout.wx.v1','{"sentinel":1}');localStorage.setItem('lookout.kp.v1','{"sentinel":2}');localStorage.setItem('lookout.ground.v1','{"snow":0.9,"wet":0.9,"t":1,"snowT":1,"sentinel":3}')`);
  const snap = () => ev(`JSON.stringify(['wx','kp','ground'].map(k=>localStorage.getItem('lookout.'+k+'.v1')))`);
  const before = await snap();
  await send('Page.navigate', { url: base + '?' + query }); await sleep(secs * 1000);
  const after = await snap();
  console.log(JSON.stringify({ query, secs, unchanged: before === after, before, after }));
  ws.close();
} finally { p.kill(); await sleep(500); try { rmSync(prof, { recursive: true, force: true }); } catch { } }

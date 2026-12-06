// Wildlife persistence test (file:// origin, throwaway Edge profile): founding record, retired ids never recreated, long absence, newer-schema read-only, corrupt primary with good backup.
import { spawn } from 'node:child_process'; import { mkdtempSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const edge = process.env.EDGE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', sleep = ms => new Promise(r => setTimeout(r, ms));
const prof = mkdtempSync(join(tmpdir(), 'lookout-wt-')), port = 9800 + Math.floor(Math.random() * 100), url = pathToFileURL(resolve('index.html')).href;
const p = spawn(edge, ['--headless=new', '--disable-gpu', '--window-size=1280,720', '--remote-debugging-port=' + port, '--user-data-dir=' + prof, 'about:blank'], { stdio: 'ignore' });
const errs = []; let pass = 0, fail = 0; const ok = (n, c, d = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (d ? '  ' + d : '')); };
try {
  let tabs; for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch { } await sleep(200); }
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) pend.get(m.id)(m); else if (m.method === 'Runtime.exceptionThrown') errs.push(String((m.params.exceptionDetails.exception && m.params.exceptionDetails.exception.description) || m.params.exceptionDetails.text).slice(0, 200)); };
  const send = (method, params = {}) => new Promise(r => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const ev = async x => { const r = await send('Runtime.evaluate', { returnByValue: true, expression: x }); return r.result.result ? r.result.result.value : r.result; };
  const nav = async () => { await send('Page.navigate', { url }); await sleep(7000); await ev('if (!Wild.animals.length) Wild.init()'); };       // (the registry initialises on its first tick, which is skipped in the near-black hours: initialise it explicitly)
  await send('Page.enable'); await send('Runtime.enable');
  await nav(); await ev('Wild.save(S.ms, true)');
  let rec = JSON.parse(await ev('localStorage.getItem("lookout.wild.v1")') || 'null');
  ok('1 first run writes a founding record (fd, mx, roster)', rec && rec.v === 2 && rec.fd && rec.fd.length >= 13 && rec.mx && rec.animals.length >= 20, rec ? `n=${rec.animals.length} fd=${rec.fd.length}` : 'none');
  // retire deer-01 and a bear, as if they had died or dispersed; reload: nothing recreates them
  rec.animals = rec.animals.filter(d => d.id !== 'deer-01' && d.id !== 'bear-01'); rec.rev += 1; rec.t = Date.now();
  await ev(`localStorage.setItem("lookout.wild.v1", ${JSON.stringify(JSON.stringify(rec))})`); await nav();
  let ids = JSON.parse(await ev('JSON.stringify(Wild.animals.map(d=>d.id))'));
  ok('2 retired individuals are not recreated after a restart', !ids.includes('deer-01') && !ids.includes('bear-01'), `n=${ids.length}`);
  ok('2b ids are never reused', await ev('Wild.nextId("deer")') !== 'deer-01');
  // long absence: the record is a year and a half old; the roster stays bounded and valid
  rec = JSON.parse(await ev('localStorage.getItem("lookout.wild.v1")')); rec.t = Date.now() - 550 * 864e5; rec.rev += 1;
  for (const d of rec.animals) d.born = Math.min(d.born, rec.t - 1);
  await ev(`localStorage.setItem("lookout.wild.v1", ${JSON.stringify(JSON.stringify(rec))})`); await nav();
  const n2 = await ev('Wild.animals.length'); ok('3 long absence: roster bounded and valid', n2 > 5 && n2 <= 64, `n=${n2}`);
  // a newer schema is never overwritten
  rec = JSON.parse(await ev('localStorage.getItem("lookout.wild.v1")')); rec.v = 3; const raw = JSON.stringify(rec);
  await ev(`localStorage.setItem("lookout.wild.v1", ${JSON.stringify(raw)})`); await nav(); await ev('Wild.save(S.ms + 1e6, true)');
  ok('4 newer schema is read-only and left untouched', (await ev('Wild.readOnly')) === true && (await ev('localStorage.getItem("lookout.wild.v1")')) === raw);
  // corrupt primary, good backup
  rec.v = 2; const good = JSON.stringify(rec);
  await ev(`localStorage.setItem("lookout.wild.v1", "{{garbage"); localStorage.setItem("lookout.wild.v1.bak", ${JSON.stringify(good)})`); await nav();
  ok('5 corrupt primary falls back to the backup', (await ev('Wild.animals.length')) > 5 && (await ev('Wild.readOnly')) === false);
  ws.close();
} finally { p.kill(); await sleep(500); try { rmSync(prof, { recursive: true, force: true }); } catch { } }
if (errs.length) console.log('page errors: ' + [...new Set(errs)].slice(0, 4).join(' | '));
  console.log(`${pass} passed, ${fail} failed`);

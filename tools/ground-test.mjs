// P1-04 fixtures for the Ground model. Throwaway profile; node tools/ground-test.mjs
import { spawn } from 'node:child_process'; import { mkdtempSync, rmSync, readFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const edge = process.env.EDGE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', base = pathToFileURL(resolve('index.html')).href;
const prof = mkdtempSync(join(tmpdir(), 'lookout-gt-')), port = 9300 + Math.floor(Math.random() * 500);
const p = spawn(edge, ['--headless=new', '--disable-gpu', '--remote-debugging-port=' + port, '--user-data-dir=' + prof, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
try {
  let tabs; for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch { } await sleep(200); }
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) pend.get(m.id)(m); };
  const send = (method, params = {}) => new Promise(r => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const ev = async x => { const r = (await send('Runtime.evaluate', { expression: x, returnByValue: true })).result; return r.exceptionDetails ? 'EXC ' + r.exceptionDetails.exception?.description : r.result.value; };
  await send('Page.enable'); await send('Emulation.setFocusEmulationEnabled', { enabled: true }); await send('Page.bringToFront');
  const go = async q => { await send('Page.navigate', { url: base + q }); await sleep(3500); };
  // ---- A. pure model fixtures (preview page, no storage involved)
  await go('?view=north&hour=13');
  console.log(await ev(readFileSync(new URL('./ground-fixtures.js', import.meta.url), 'utf8')));
  // ---- B. load validation (non-preview page, seeded storage on this throwaway origin)
  const cases = { 'valid': '{"snow":0.7,"wet":0.4,"t":TNOW,"snowT":null}', 'null snow': '{"snow":null,"wet":0.4,"t":TNOW,"snowT":null}', 'string wet': '{"snow":0.5,"wet":"x","t":TNOW}', 'out of range': '{"snow":7,"wet":0.4,"t":TNOW}', 'corrupt json': '{"snow":0.5,', 'future snowT': '{"snow":0.5,"wet":0.4,"t":TNOW,"snowT":9999999999999}', 'missing t': '{"snow":0.5,"wet":0.4}', 'legacy snowT 0': '{"snow":0.5,"wet":0.4,"t":TNOW,"snowT":0}' };
  await go('');
  for (const [name, raw] of Object.entries(cases)) {
    await ev(`localStorage.setItem('lookout.ground.v1', ${JSON.stringify(raw)}.replace('TNOW', Date.now() - 1000))`);
    await send('Page.navigate', { url: base }); await sleep(3000);
    console.log('B', name.padEnd(14), await ev(`JSON.stringify({ snow: +Ground.snow.toFixed(2), wet: +Ground.wet.toFixed(2), snowT: Ground.snowT, tValid: Number.isFinite(Ground.t) })`));
  }
  // ---- C. real restart gap through updateGround: cached feed, network offline, ground last saved 24 h ago
  await send('Network.enable'); await send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
  await ev(`(() => { const HR = 3.6e6, now = Date.now(), T = Math.floor(now / HR) * HR, iso = t => new Date(t).toISOString().slice(0, 16), rows = []; for (let k = 24; k >= 1; k--) rows.push([T - k * HR, k >= 8 && k <= 13 ? 0.8 : 0, 0, 20]);
    localStorage.setItem('lookout.wx.v1', JSON.stringify({ fetchedAt: now - 5 * 60e3, data: { utc_offset_seconds: 0, current: { time: iso(now), temperature_2m: 20, weather_code: 0, cloud_cover: 10, wind_speed_10m: 3, wind_direction_10m: 250 }, hourly: { time: rows.map(r => iso(r[0])), snowfall: rows.map(r => r[1]), rain: rows.map(r => r[2]), temperature_2m: rows.map(r => r[3]) } } }));
    localStorage.setItem('lookout.ground.v1', JSON.stringify({ snow: 0.2, wet: 0.1, t: now - 24 * HR, snowT: null })); })()`);
  await send('Page.navigate', { url: base }); await sleep(8000);
  console.log('C at 8 s (held waiting for feed)', await ev(`JSON.stringify({ snow: +Ground.snow.toFixed(3), gapT: Ground.gapT != null, tAgoH: Ground.t == null ? null : +((Date.now() - Ground.t) / 3.6e6).toFixed(2), stored: localStorage.getItem('lookout.ground.v1'), prev: IS_PREVIEW, lastFrame: Math.round(lastFrame), now: Math.round(performance.now()), err: S.err, vis: document.visibilityState })`));
  await sleep(16000);
  console.log('C at 24 s (replayed cached history)', await ev(`JSON.stringify({ snow: +Ground.snow.toFixed(3), snowHoursAgo: Ground.snowT == null ? null : +((Date.now() - Ground.snowT) / 3.6e6).toFixed(1), tracks: +S.tracks.toFixed(2), gapT: Ground.gapT != null, wxStatus: Wx.status })`));
  ws.close();
} finally { p.kill(); await sleep(500); try { rmSync(prof, { recursive: true, force: true }); } catch { } }

// evaluated inside a loaded Lookout preview by ground-test.mjs
(() => { const o = [], HR = 3.6e6, T = Date.UTC(2026, 11, 5, 18) , iso = t => new Date(t).toISOString().slice(0, 16), fx = (rows) => ({ utc_offset_seconds: 0, current: { time: iso(T) }, hourly: { time: rows.map(r => iso(r[0])), snowfall: rows.map(r => r[1]), rain: rows.map(r => r[2]), temperature_2m: rows.map(r => r[3]) } });
    const reset = (snow, wet, snowT) => { Ground.snow = snow; Ground.wet = wet; Ground.snowT = snowT; };
    // 1 null snowT => no tracks, not "4 hours ago"
    reset(0.5, 0.2, null); Wx.data = null; S.wx.precip = 'none'; Ground.t = T; updateGround(T + 33, 100); o.push('1 null snowT: tracks=' + S.tracks + ' snowT=' + Ground.snowT);
    // 2 snowT = 0 stays distinct from null (long ago => no tracks, value kept)
    reset(0.5, 0.2, 0); Ground.t = T; updateGround(T + 66, 100); o.push('2 snowT=0 kept: ' + (Ground.snowT === 0) + ' tracks=' + S.tracks);
    // 3 24h gap with real hourly history: 6 hours of snow at 0.8cm then cold
    const rows = []; for (let k = 24; k >= 1; k--) rows.push([T - k * HR, k >= 8 && k <= 13 ? 0.8 : 0, 0, 20]);
    Wx.data = fx(rows); reset(0.2, 0.1, null); groundCatchUp(T - 24 * HR, T); o.push('3 history replay: snow 0.20 -> ' + Ground.snow.toFixed(3) + ' snowT hoursAgo=' + ((T - Ground.snowT) / HR) + ' (expect ~8)');
    // 4 same gap but NO history: decay only, no snowT, no tracks
    Wx.data = null; reset(0.5, 0.5, null); groundCatchUp(T - 24 * HR, T); o.push('4 no history 24h: snow 0.5 -> ' + Ground.snow.toFixed(4) + ' wet 0.5 -> ' + Ground.wet.toFixed(3) + ' snowT=' + Ground.snowT);
    // 5 >72h and 30d and 1y gaps: finite, bounded, same input => same output
    const run = d => { reset(0.5, 0.3, null); const t0 = performance.now(); groundCatchUp(T - d * 24 * HR, T); return [Ground.snow, Ground.wet, performance.now() - t0]; };
    for (const d of [4, 30, 365]) { const a = run(d), b = run(d); o.push('5 gap ' + d + 'd: snow ' + a[0].toFixed(3) + ' wet ' + a[1].toFixed(3) + ' deterministic=' + (a[0] === b[0] && a[1] === b[1]) + ' ms=' + a[2].toFixed(2)); }
    // 6 history overlapping/duplicate rows and rows after the gap start
    Wx.data = fx(rows.concat(rows)); reset(0.2, 0.1, null); groundCatchUp(T - 10 * HR, T); o.push('6 dup rows + partial window: snow ' + Ground.snow.toFixed(3) + ' finite=' + Number.isFinite(Ground.snow));
    // 7 forecast hours must not count: future rows only
    Wx.data = fx([[T + HR, 5, 0, 20], [T + 2 * HR, 5, 0, 20]]); reset(0.2, 0.1, null); groundCatchUp(T - 5 * HR, T); o.push('7 forecast-only: snow ' + Ground.snow.toFixed(3) + ' snowT=' + Ground.snowT + ' (expect ~0.2, null)');
    // 8 clock backwards: state kept, future stamps dropped
    reset(0.4, 0.2, T + 5 * HR); Wx.data = null; Ground.t = T + 6 * HR; updateGround(T, 100); o.push('8 clock back: snow=' + Ground.snow.toFixed(2) + ' snowT=' + Ground.snowT);
    // 9 pins independent: snow pinned, rain should still wet the ground
    PV.snow = 1; PV.wet = null; reset(0.5, 0.0, null); Ground.t = T; S.wx.precip = 'rain'; S.wx.intensity = 1; S.wx.temp = 40; for (let i = 1; i <= 600; i++) updateGround(T + i * 60000, 100); o.push('9 snow pin=1 snow=' + Ground.snow + ' wet moved=' + (Ground.wet > 0.05) + ' (' + Ground.wet.toFixed(2) + ')');
    PV.snow = null; PV.wet = 0.9; reset(0.5, 0.0, null); Ground.t = T; for (let i = 1; i <= 100; i++) updateGround(T + i * 60000, 100); o.push('9b wet pin=0.9 wet=' + Ground.wet + ' snow moved=' + (Ground.snow !== 0.5));
    return o.join(' | '); })()

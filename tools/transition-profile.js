// Frame-to-frame change profile of one camera transition (evaluate in a loaded director preview via shot.mjs EXPR; replace __TARGET__ with the view id first):
//   sed "s/__TARGET__/down/" tools/transition-profile.js > /tmp/tp.js ; EXPR="$(cat /tmp/tp.js)" node tools/shot.mjs "view=north&director=1&dwell=999&hour=13&weather=clear&snow=0.8" 5 out.png
// Starts the move to the target with a 6 s duration, samples the screen at 96x54 every frame and reports the mean per-frame change.
// A smooth transition ramps up and down with no isolated spike (flicker, a layer appearing or vanishing, a wipe) and zero Faults. Headless only.
(() => {
  const sm = document.createElement('canvas'); sm.width = 96; sm.height = 54; const sc = sm.getContext('2d', { willReadFrequently: true });
  for (let i = 0; i < 20; i++) { v += 33.4; frame(v); }
  Director.go(Director.views['__TARGET__'], 'test'); Director.dur = 6;
  let prev = null; const rows = []; let started = false;
  for (let i = 0; i < 1200; i++) {
    v += 33.4; frame(v); if (Director.state === 'move') started = true;
    if (started) { sc.drawImage(screenCv, 0, 0, 96, 54); const d = sc.getImageData(0, 0, 96, 54).data;
      if (prev) { let s = 0; for (let k = 0; k < d.length; k += 4) s += Math.abs(d[k] - prev[k]) + Math.abs(d[k + 1] - prev[k + 1]) + Math.abs(d[k + 2] - prev[k + 2]); rows.push([Director.state === 'move' ? Director.p : 1, s / (96 * 54 * 3)]); }
      prev = d.slice(); if (Director.state === 'idle') break; }
  }
  const mx = Math.max(...rows.map(r => r[1])), sp = [];
  for (let i = 2; i < rows.length; i++) { const base = (rows[i - 1][1] + rows[i - 2][1]) / 2; if (rows[i][1] > 2.5 * Math.max(1, base)) sp.push(i + ':' + rows[i][0].toFixed(2) + ':' + rows[i][1].toFixed(1)); }
  return 'frames ' + rows.length + ' max ' + mx.toFixed(1) + ' faults ' + Faults.total() + ' spikes [' + sp.join(' ') + '] end ' + Director.cur.id;
})()

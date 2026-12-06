(() => {
  const real = performance.now.bind(performance); let v = real(); performance.now = () => v; window.requestAnimationFrame = () => 0;
  const o = [], errs = []; const step = n => { for (let i = 0; i < n; i++) { v += 1000 / 30 + 0.01; try { frame(v); } catch (e) { errs.push(e.message); } } };
  const st = () => `black=${S.night.black.toFixed(2)} dim=${S.night.dim.toFixed(2)} sun=${S.sun.alt.toFixed(1)} view=${VIEW.id} dir=${Director.on ? Director.state + '/' + Director.cur.id : 'pinned'} actors=${Actors.list.length} ids=${S.spawned.size}`;
  o.push('start      ' + st());
  for (let k = 1; k <= 9; k++) { step(100); o.push('t+' + (k * 100) + ' frames ' + st()); }
  // resize while dark/dawn
  const mk0 = PERF.mk; resize(); step(3); o.push('after resize: ' + st() + ' canvases built ' + (PERF.mk - mk0));
  // suspend/resume: a 2 h jump in one step, then time the first frames
  v += 2 * 3.6e6; let t = real(); frame(v); const first = real() - t; step(5); o.push('after 2h suspend: first frame ' + first.toFixed(1) + ' ms; ' + st());
  return o.join('\n') + (errs.length ? '\nERRORS ' + [...new Set(errs)].join('|') : '\nno errors');
})()

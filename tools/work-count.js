(() => {
  const real = performance.now.bind(performance); let v = real(); performance.now = () => v; window.requestAnimationFrame = () => 0;
  const counts = {}; const wrap = (o, k, name) => { const f = o[k]; o[k] = function (...a) { counts[name] = (counts[name] || 0) + 1; return f.apply(this, a); }; };
  wrap(window, 'computeLight', 'computeLight'); wrap(window, 'lightRefresh', 'lightRefresh'); wrap(window, 'drawScene', 'drawScene'); wrap(window, 'drawOverlay', 'drawOverlay');
  wrap(Attn, 'update', 'Attn.update'); wrap(Sky, 'update', 'Sky.update'); wrap(Precip, 'update', 'Precip.update'); wrap(SkyClouds, 'update', 'SkyClouds.update'); wrap(Fauna, 'update', 'Fauna.update'); wrap(Wild, 'update', 'Wild.update'); wrap(Director, 'update', 'Director.update');
  wrap(Director, 'renderMove', 'renderMove'); wrap(window, 'updateWorld', 'updateWorld'); wrap(window, 'updateGround', 'updateGround');
  for (const k of Director.ids) { const vw = Director.views[k]; if (vw.update) wrap(vw, 'update', 'view.update'); }
  const mk0 = PERF.mk; let ms = 0;
  for (let i = 0; i < 300; i++) { v += 1000 / 30 + 0.01; const t = real(); frame(v); ms += real() - t; }
  return JSON.stringify({ black: S.night.black, view: VIEW.id, director: Director.on ? Director.state + '/' + Director.cur.id : 'pinned', frames: __perf().frames, canvasBuilt: PERF.mk - mk0, actors: Actors.list.length, fauna: Fauna.list.length, msPerFrame: +(ms / 300).toFixed(2), counts });
})()

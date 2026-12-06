(() => {
  const real = performance.now.bind(performance); let v = real(); performance.now = () => v; window.requestAnimationFrame = () => 0;
  const o = [], errs = []; let maxIds = 0, maxSched = 0, maxAct = 0, maxFauna = 0, maxVeh = 0;
  const t0 = SimClock.now();
  for (let i = 1; i <= 24000; i++) { v += 1000 / 30 + 0.01; try { frame(v); } catch (e) { errs.push(e.message); }
    maxIds = Math.max(maxIds, S.spawned.size); maxSched = Math.max(maxSched, East.sched ? East.sched.size : 0); maxAct = Math.max(maxAct, Actors.list.length); maxFauna = Math.max(maxFauna, Fauna.list.length); maxVeh = Math.max(maxVeh, East.vehicles ? East.vehicles.length : 0);
    if (i % 6000 === 0) o.push('frame ' + i + ' simDay ' + ((SimClock.now() - t0) / 864e5).toFixed(1) + 'd date ' + S.day + ' spawned ' + S.spawned.size + ' eastSched ' + (East.sched ? East.sched.size : 0) + ' events ' + S.events.length + ' actors ' + Actors.list.length + ' fauna ' + Fauna.list.length); }
  o.push('max spawned ' + maxIds + ' sched ' + maxSched + ' actors ' + maxAct + ' fauna ' + maxFauna + ' vehicles ' + maxVeh + ' precip ' + Precip.parts.length + ' meteors ' + Sky.meteors.length);
  return o.join('\n') + (errs.length ? '\nERRORS ' + [...new Set(errs)].slice(0, 3).join('|') : '\nno errors');
})()

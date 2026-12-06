(() => {
  const real = performance.now.bind(performance); let v = real(); performance.now = () => v; window.requestAnimationFrame = () => 0;
  const o = []; const adv = s => { v += s * 1000; };
  const tierSeq = []; const win = (mp, miss) => { adv(10); qualityDecide(mp, miss); tierSeq.push(Quality.tier); };
  o.push('auto=' + Quality.auto + ' start tier ' + Quality.tier);
  // 1 sustained heavy: 3 windows => one step down; further heavy inside cooldown => no change
  Quality.last = -1e9; win(30, 0.2); win(30, 0.2); o.push('after 2 heavy windows tier ' + Quality.tier + ' (expect 0)'); win(30, 0.2); o.push('after 3 heavy windows tier ' + Quality.tier + ' (expect 1)');
  for (let i = 0; i < 9; i++) win(30, 0.2); o.push('9 more heavy windows (90 s) inside cooldown tier ' + Quality.tier + ' (expect 1)');
  // 2 cooldown over + still heavy => next step
  adv(60); win(30, 0.2); o.push('cooldown over, heavy: tier ' + Quality.tier + ' (expect 2)');
  // 3 a single good/bad blip does not change anything
  adv(130); win(5, 0); win(40, 0.3); win(5, 0); o.push('blips: tier ' + Quality.tier + ' (expect 2)');
  // 4 sustained light => step up one at a time only after upNeed windows and cooldown
  adv(130); for (let i = 0; i < 10; i++) win(5, 0); o.push('10 light windows (+1 from the blip test = 11) tier ' + Quality.tier + ' (expect 2)'); win(5, 0); o.push('12th consecutive light window tier ' + Quality.tier + ' (expect 1), upNeed ' + Quality.upNeed);       // the blip test ends on a light window, which counts as the first
  // 5 oscillation guard: step up, then heavy again within 20 min => upNeed doubles
  adv(130); win(30, 0.2); win(30, 0.2); win(30, 0.2); o.push('heavy right after step up: tier ' + Quality.tier + ' upNeed ' + Quality.upNeed + ' (expect 2, 24)');
  // 6 heavy forever: floor at tier 3 and stays
  for (let k = 0; k < 6; k++) { adv(130); win(40, 0.3); win(40, 0.3); win(40, 0.3); } o.push('floor: tier ' + Quality.tier + ' H=' + H + ' changes ' + Quality.ch);
  return o.join('\n');
})()

// node read-results.js console.txt   Works out backlash from the [PRB:...] lines in a saved console log.
const { readFileSync } = require('fs');
function backlash(text) {
  const p = [...text.matchAll(/\[PRB:([-\d.,]+):([01])\]/g)].map(m => ({ v: m[1].split(',').map(Number), ok: m[2] === '1' }));
  if (p.length !== 22) throw Error(`Expected 22 probe results from one run, found ${p.length}. Save one full run on its own.`);
  if (p.some(x => !x.ok)) throw Error('A probe move missed. Run it again.');
  const span = a => { const c = p.map(x => x.v[a]); return Math.max(...c) - Math.min(...c); };
  const axis = [0, 1, 2].reduce((b, a) => span(a) > span(b) ? a : b);
  const d = [];
  for (let i = 2; i < p.length; i += 2) d.push(Math.abs(p[i].v[axis] - p[i + 1].v[axis])); // pair 0 is only the search
  const mean = d.reduce((s, x) => s + x) / d.length;
  return { axis: 'XYZ'[axis], mean, min: Math.min(...d), max: Math.max(...d), pairs: d };
}
module.exports = { backlash };
if (require.main === module) {
  const r = backlash(readFileSync(process.argv[2], 'utf8')), f = x => x.toFixed(3);
  console.log(`${r.axis}: ${f(r.mean)} mm (lowest ${f(r.min)}, highest ${f(r.max)}). This includes the probe's own switching gap.`);
}

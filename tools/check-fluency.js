// Checks the fluency sprint: every question has 4 different options including the answer,
// and the answers are right (checked independently where they are numbers).
const fs = require('fs'), path = require('path');
global.window = global; global.document = { getElementById: () => null };
global.localStorage = { getItem: () => null, setItem() {} };
eval(fs.readFileSync(path.join(__dirname, '..', 'js', 'fluency.js'), 'utf8').replace("var root = document.getElementById('fluency'); if (!root) return;", "var root = null;").replace('  menu();\n})();', '})();'));
const D = window.BS_FLUENCY; let bad = 0, n = 0;
const unsup = s => s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻ᐟˣ]/g, c => ({'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-','ᐟ':'/','ˣ':'x'})[c]);
const unsupInv = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
const val = s => { s = s.replace(/−/g, '-').replace('%', ''); if (/^-?\d+(\.\d+)?$/.test(s)) return +s; const m = s.match(/^(-?\d+)\/(\d+)$/); return m ? m[1] / m[2] : NaN; };
for (const k of Object.keys(D)) for (let i = 0; i < 4000; i++) {
  const q = D[k].gen(); n++;
  const fail = m => { if (bad++ < 25) console.log(k, m, JSON.stringify(q)); };
  if (q.opts.length !== 4 || new Set(q.opts).size !== 4 || q.opts.indexOf(q.a) < 0) { fail('options'); continue; }
  if (/NaN|undefined|Infinity|\+ -|- -|\+ 0\b/.test(q.q + q.opts.join('|'))) fail('format');
  const Q = unsup(q.q).replace(/−/g, '-');
  let m;
  const sq = q.q.replace(/−/g, '-');
  if ((m = sq.match(/^(\d+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+) × (\d+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/))) { if (q.a !== m[1] + unsupInv(+unsup(m[2]) + +unsup(m[4]))) fail('index law'); }
  else if ((m = Q.match(/^(\d+) × (\d+)$/))) { if (val(q.a) !== m[1] * m[2]) fail('times'); }
  else if ((m = Q.match(/^√(\d+)$/))) { if (val(q.a) ** 2 !== +m[1]) fail('sqrt'); }
  else if ((m = Q.match(/^(\d+)% of (\d+)$/))) { if (Math.abs(val(q.a) - m[1] * m[2] / 100) > 1e-9) fail('pc'); }
  else if ((m = Q.match(/^([\d.]+) × ([\d.]+)$/))) { if (Math.abs(val(q.a) - m[1] * m[2]) > 1e-9) fail('dec'); }
  else if ((m = Q.match(/^(\d+) ÷ (\d+)$/))) { if (val(q.a) !== m[1] / m[2]) fail('div'); }
  else if ((m = Q.match(/^(\d+)\/(\d+) ([+×÷]) (\d+)\/(\d+)$/))) { const a = m[1] / m[2], b = m[4] / m[5], r = m[3] === '+' ? a + b : m[3] === '×' ? a * b : a / b; if (Math.abs(val(q.a) - r) > 1e-9) fail('frac'); }
  else if ((m = Q.match(/^(\d+)\/(\d+) as a (decimal|percentage)$/))) { if (Math.abs(val(q.a) - m[1] / m[2] * (m[3] === 'decimal' ? 1 : 100)) > 1e-9) fail('conv'); }
  else if ((m = Q.match(/^(\d+)(-?\d+)(?:\/(\d+))?$/))) { const r = Math.pow(+m[1], m[3] ? m[2] / m[3] : +m[2]); if (Math.abs(val(q.a) - r) > 1e-9) fail('pow'); }
  else if ((m = Q.match(/^Simplify √(\d+)$/))) { const t = q.a.match(/^(\d*)√(\d+)$/); if ((+(t[1] || 1)) ** 2 * t[2] !== +m[1]) fail('surd'); }
  else if ((m = Q.match(/^Solve (\d+)x ([+-]) (\d+) = (-?\d+)$/))) { const x = val(q.a.slice(4)); if (m[1] * x + (m[2] === '+' ? 1 : -1) * m[3] !== +m[4]) fail('solve'); }
  else if ((m = Q.match(/^x = (-?\d+): find (\d+)x2 ([+-]) (\d+)$/))) { if (val(q.a) !== m[2] * m[1] * m[1] + (m[3] === '+' ? 1 : -1) * m[4]) fail('sub'); }
}
console.log('questions', n, 'problems', bad);

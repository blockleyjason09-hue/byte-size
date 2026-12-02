/* Fluency sprint: 60 seconds of quick-fire, calculator-free questions with four options each.
   Your best score for each deck is kept only in this browser on this device. */
(function () {
  var root = document.getElementById('fluency'); if (!root) return;
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a; }
  function frac(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n).replace('-', '−') : (n < 0 ? '−' : '') + Math.abs(n) + '/' + d; }
  function num(x) { return String(+x.toFixed(6)).replace('-', '−'); }
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '/': 'ᐟ', 'x': 'ˣ' };
  function sup(s) { return String(s).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function surd(k, n) { return (k === 1 ? '' : k) + '√' + n; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // Make a question from the right answer and a pool of likely mistakes
  function Q(q, a, wrong) {
    a = String(a); var opts = [a];
    wrong.forEach(function (w) { if (opts.length < 4 && w !== undefined && opts.indexOf(String(w)) < 0) opts.push(String(w)); });
    var guard = 0; while (opts.length < 4 && guard++ < 50) { var f = String(a).replace(/\d+/, function (d) { return String(+d + ri(1, 9)); }); if (opts.indexOf(f) < 0) opts.push(f); }
    return { q: q, a: String(a), opts: shuffle(opts) };
  }

  var DECKS = {
    number: { name: 'Number', blurb: 'Tables, mental arithmetic, squares and percentages', gen: function () {
      var k = ri(0, 4), a, b;
      if (k === 0) { a = ri(6, 12); b = ri(6, 12); return Q(a + ' × ' + b, a * b, [a * b + a, a * b - b, a * (b + 1), a * b + 10]); }
      if (k === 1) { a = ri(4, 15); b = a * a; return Q('√' + b, a, [a + 1, a - 1, b / 2, 2 * a]); }
      if (k === 2) { a = pick([10, 15, 20, 25, 30, 40, 75]); b = pick([40, 60, 80, 120, 200, 240, 360]); var v = a * b / 100; return Q(a + '% of ' + b, num(v), [num(v * 10), num(v / 10), num(v + a), num(b - v)]); }
      if (k === 3) { a = ri(2, 9) / 10; b = ri(2, 9) / 10; return Q(num(a) + ' × ' + num(b), num(a * b), [num(a * b * 10), num(a * b / 10), num(a + b), num(a * b + 0.1)]); }
      a = ri(120, 480); b = pick([4, 5, 6, 8]); a = a - a % b; return Q(a + ' ÷ ' + b, a / b, [a / b + 1, a / b - 2, a / b + 10, Math.round(a / (b + 1))]);
    } },
    fdp: { name: 'Fractions and decimals', blurb: 'Add, multiply and divide fractions; convert to decimals and percentages', gen: function () {
      var k = ri(0, 3), a, b, c, d;
      if (k === 0) { a = ri(1, 4); b = ri(a + 1, 7); c = ri(1, 4); d = ri(c + 1, 7); if (b === d) d++; return Q(a + '/' + b + ' + ' + c + '/' + d, frac(a * d + b * c, b * d), [frac(a + c, b + d), frac(a * d + b * c, b + d), frac(a + c, b * d), frac(a * c, b * d)]); }
      if (k === 1) { a = ri(1, 5); b = ri(2, 9); c = ri(1, 5); d = ri(2, 9); return Q(a + '/' + b + ' × ' + c + '/' + d, frac(a * c, b * d), [frac(a * d, b * c), frac(a * c, b + d), frac(a + c, b + d), frac(a * c * 2, b * d)]); }
      if (k === 2) { a = ri(1, 5); b = ri(2, 9); c = ri(1, 5); d = ri(2, 9); return Q(a + '/' + b + ' ÷ ' + c + '/' + d, frac(a * d, b * c), [frac(a * c, b * d), frac(b * c, a * d), frac(a, b * c), frac(a * d, b * c * 2)]); }
      var f = pick([[1, 8], [3, 8], [5, 8], [1, 5], [2, 5], [3, 4], [1, 20], [7, 20], [3, 25], [1, 40]]);
      if (Math.random() < 0.5) return Q(f[0] + '/' + f[1] + ' as a decimal', num(f[0] / f[1]), [num(f[0] / f[1] * 10), num(f[1] / f[0] / 10), '0.' + f[0] + f[1], num(f[0] / f[1] + 0.05)]);
      return Q(f[0] + '/' + f[1] + ' as a percentage', num(100 * f[0] / f[1]) + '%', [num(1000 * f[0] / f[1]) + '%', num(10 * f[0] / f[1]) + '%', f[0] + f[1] + '%', num(100 * f[0] / f[1] + 5) + '%']);
    } },
    powers: { name: 'Indices and surds', blurb: 'Negative and fractional powers, simplifying surds', gen: function () {
      var k = ri(0, 3), b, e, n, s;
      if (k === 0) { b = ri(2, 5); e = ri(1, 3); return Q(b + sup('-' + e), '1/' + Math.pow(b, e), ['−' + Math.pow(b, e), '−' + b * e, '1/' + b * e, String(Math.pow(b, e))]); }
      if (k === 1) { var r = pick([[8, 3], [27, 3], [64, 3], [16, 4], [32, 5], [4, 2], [9, 2], [25, 2], [81, 4], [125, 3]]); var root = Math.round(Math.pow(r[0], 1 / r[1])); e = ri(1, Math.min(3, r[1] + 1)); if (e === r[1]) e = r[1] - 1 || 2; var ans = Math.pow(root, e);
        return Q(r[0] + sup(e + '/' + r[1]), ans, [Math.round(r[0] * e / r[1]), Math.pow(root, e + 1), root * e, ans + root]); }
      if (k === 2) { s = pick([2, 3, 5, 6, 7]); var m = ri(2, 5); n = m * m * s; return Q('Simplify √' + n, surd(m, s), [surd(s, m * m), surd(m * m, s), surd(m + 1, s), surd(m, s * 2)]); }
      b = ri(2, 7); var p = ri(2, 6), q = ri(2, 6); return Q(b + sup(p) + ' × ' + b + sup(q), b + sup(p + q), [b + sup(p * q), (b * b) + sup(p + q), b + sup(Math.abs(p - q) || 1), (b * b) + sup(p * q)]);
    } },
    algebra: { name: 'Algebra', blurb: 'Expand, factorise, solve and substitute', gen: function () {
      var k = ri(0, 3), a, b, x;
      function lin(p, q) { return 'x' + (q < 0 ? ' − ' + -q : q ? ' + ' + q : ''); }
      function quad(bq, cq) { return 'x² ' + (bq < 0 ? '− ' + (bq === -1 ? '' : -bq) : '+ ' + (bq === 1 ? '' : bq)) + 'x ' + (cq < 0 ? '− ' + -cq : '+ ' + cq); }
      if (k === 0) { do { a = ri(-7, 7); b = ri(-7, 7); } while (!a || !b || !(a + b)); return Q('Expand (' + lin(1, a) + ')(' + lin(1, b) + ')', quad(a + b, a * b), [quad(a * b, a + b), quad(a + b, a + b), (a * b > 0 ? quad(-(a + b), a * b) : quad(a + b, -a * b)), 'x² ' + (a * b < 0 ? '− ' + -a * b : '+ ' + a * b)]); }
      if (k === 1) { do { a = ri(-7, 7); b = ri(-7, 7); } while (!a || !b || !(a + b) || a === b); var f = function (p, q) { return '(' + lin(1, p) + ')(' + lin(1, q) + ')'; };
        return Q('Factorise ' + quad(a + b, a * b), f(Math.min(a, b), Math.max(a, b)), [f(-Math.min(a, b), -Math.max(a, b)), f(Math.min(a, b) + 1, Math.max(a, b) - 1), f(1, a * b), f(-a, b)]); }
      if (k === 2) { x = ri(-6, 9); a = ri(2, 7); do { b = ri(-12, 12); } while (!b); var c = a * x + b; return Q('Solve ' + a + 'x ' + (b < 0 ? '− ' + -b : '+ ' + b) + ' = ' + num(c), 'x = ' + num(x), ['x = ' + num((c + b) / a), 'x = ' + num(c - b - a), 'x = ' + num(-x), 'x = ' + num(x + 1)]); }
      x = ri(-4, 5); a = ri(2, 5); do { b = ri(-9, 9); } while (!b); return Q('x = ' + num(x) + ': find ' + a + 'x² ' + (b < 0 ? '− ' + -b : '+ ' + b), num(a * x * x + b), [num((a * x) * (a * x) + b), num(a * x * 2 + b), num(-a * x * x + b), num(a * x * x - b)]);
    } },
    trig: { name: 'Exact trig values', blurb: 'sin, cos and tan of special angles, in degrees and radians', gen: function () {
      var A = [[0, '0', '0', '1', '0'], [30, 'π/6', '1/2', '√3/2', '1/√3'], [45, 'π/4', '√2/2', '√2/2', '1'], [60, 'π/3', '√3/2', '1/2', '√3'], [90, 'π/2', '1', '0', 'undefined'], [120, '2π/3', '√3/2', '−1/2', '−√3'], [135, '3π/4', '√2/2', '−√2/2', '−1'], [150, '5π/6', '1/2', '−√3/2', '−1/√3'], [180, 'π', '0', '−1', '0']];
      var row = pick(A), f = ri(0, 2), rad = Math.random() < 0.4, fn = ['sin', 'cos', 'tan'][f], ans = row[2 + f];
      if (ans === 'undefined') return DECKS.trig.gen();
      var pool = ['0', '1/2', '√2/2', '√3/2', '1', '−1/2', '−√3/2', '√3', '1/√3', '−1', '−√3', '−√2/2'];
      var near = pool.filter(function (v) { return v !== ans; });
      return Q(fn + ' ' + (rad ? row[1] : row[0] + '°'), ans, shuffle(near).slice(0, 3));
    } },
    calculus: { name: 'Calculus', blurb: 'A level: differentiate and integrate the standard functions', gen: function () {
      var k = ri(0, 3), a = ri(2, 9), n = ri(2, 6), m = ri(2, 5);
      function coef(c) { return c === 1 ? '' : c === -1 ? '−' : String(c).replace('-', '−'); }
      if (k === 0) return Q('d/dx (' + a + 'x' + sup(n) + ')', coef(a * n) + 'x' + (n - 1 === 1 ? '' : sup(n - 1)), [coef(a) + 'x' + sup(n - 1), coef(a * n) + 'x' + sup(n), coef(a * (n - 1)) + 'x' + sup(n - 1), coef(a * n) + 'x' + sup(n + 1)]);
      if (k === 1) { var g = pick([['e' + sup(m + 'x'), coef(m) + 'e' + sup(m + 'x'), ['e' + sup(m + 'x'), m + 'e' + sup('x'), 'e' + sup(m + 'x') + '/' + m]], ['sin ' + m + 'x', coef(m) + 'cos ' + m + 'x', ['cos ' + m + 'x', '−' + m + 'cos ' + m + 'x', coef(m) + 'sin ' + m + 'x']], ['cos ' + m + 'x', '−' + m + 'sin ' + m + 'x', [coef(m) + 'sin ' + m + 'x', '−sin ' + m + 'x', '−' + m + 'cos ' + m + 'x']], ['ln ' + m + 'x', '1/x', [m + '/x', '1/' + m + 'x', 'ln ' + m]]]);
        return Q('d/dx (' + g[0] + ')', g[1], g[2]); }
      if (k === 2) { var c = a * (n + 1); return Q('∫ ' + c + 'x' + sup(n) + ' dx', coef(a) + 'x' + sup(n + 1) + ' + c', [coef(c * n) + 'x' + sup(n - 1) + ' + c', coef(c) + 'x' + sup(n + 1) + ' + c', coef(a) + 'x' + sup(n) + ' + c', frac(c, n) + 'x' + sup(n + 1) + ' + c']); }
      var h = pick([['e' + sup(m + 'x'), 'e' + sup(m + 'x') + '/' + m + ' + c', [coef(m) + 'e' + sup(m + 'x') + ' + c', 'e' + sup(m + 'x') + ' + c', 'e' + sup((m + 1) + 'x') + ' + c']], ['cos ' + m + 'x', '(sin ' + m + 'x)/' + m + ' + c', [coef(m) + 'sin ' + m + 'x + c', '−(sin ' + m + 'x)/' + m + ' + c', 'sin ' + m + 'x + c']], ['sin ' + m + 'x', '−(cos ' + m + 'x)/' + m + ' + c', ['(cos ' + m + 'x)/' + m + ' + c', '−' + m + 'cos ' + m + 'x + c', 'cos ' + m + 'x + c']], ['1/x', 'ln|x| + c', ['−1/x² + c', 'x⁻² + c', '1/x² + c']]]);
      return Q('∫ ' + h[0] + ' dx', h[1], h[2]);
    } }
  };

  var deck = 'number', best = {};
  try { best = JSON.parse(localStorage.getItem('bsc-fluency-best') || '{}') || {}; } catch (e) {}
  var timer = null;

  function menu() {
    clearInterval(timer);
    root.innerHTML = '<ul class="fl-decks">' + Object.keys(DECKS).map(function (k) {
      return '<li><button type="button" data-deck="' + k + '" aria-pressed="' + (k === deck) + '"><b>' + DECKS[k].name + '</b><span>' + DECKS[k].blurb + '</span>' + (best[k] ? '<span>Your best: ' + best[k] + '</span>' : '') + '</button></li>';
    }).join('') + '</ul>' +
      '<div class="fl-stage"><p style="margin:0">You have <b>60 seconds</b>. Tap the right answer, or press 1, 2, 3 or 4. A wrong answer costs nothing but time.</p><div><button type="button" class="btn" id="fl-go">Start: ' + DECKS[deck].name + '</button></div></div>';
    root.querySelectorAll('[data-deck]').forEach(function (b) { b.addEventListener('click', function () { deck = b.dataset.deck; menu(); }); });
    document.getElementById('fl-go').addEventListener('click', play);
  }

  function play() {
    var end = Date.now() + 60000, score = 0, tried = 0, miss = [], cur = null, locked = false;
    root.innerHTML = '<div class="fl-stage" id="fl-stage"><div class="fl-top"><span>' + DECKS[deck].name + '</span><span id="fl-sc">0 correct</span><span class="fl-clock" id="fl-clock">60</span></div><div class="fl-q" id="fl-q" aria-live="polite"></div><div class="fl-opts" id="fl-opts"></div><div><button type="button" class="btn ghost" id="fl-stop">Stop</button></div></div>';
    var $q = document.getElementById('fl-q'), $o = document.getElementById('fl-opts'), $c = document.getElementById('fl-clock'), $s = document.getElementById('fl-sc');
    function next() {
      var last = cur && cur.q, guard = 0;
      do { cur = DECKS[deck].gen(); } while (cur.q === last && guard++ < 5);
      locked = false; $q.textContent = cur.q;
      $o.innerHTML = cur.opts.map(function (o, i) { return '<button type="button" data-i="' + i + '"><kbd>' + (i + 1) + '</kbd>' + o + '</button>'; }).join('');
    }
    function answer(i) {
      if (locked || !cur) return; locked = true; tried++;
      var btns = $o.querySelectorAll('button'), ok = cur.opts[i] === cur.a;
      if (ok) { score++; btns[i].classList.add('right'); }
      else { btns[i].classList.add('wrong'); btns[cur.opts.indexOf(cur.a)].classList.add('right'); miss.push([cur.q, cur.opts[i], cur.a]); }
      $s.textContent = score + ' correct';
      setTimeout(next, ok ? 250 : 900);
    }
    $o.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) answer(+b.dataset.i); });
    function key(e) { if (/^[1-4]$/.test(e.key)) answer(+e.key - 1); }
    document.addEventListener('keydown', key);
    function finish() {
      clearInterval(timer); document.removeEventListener('keydown', key);
      var newBest = score > (best[deck] || 0); if (newBest) { best[deck] = score; try { localStorage.setItem('bsc-fluency-best', JSON.stringify(best)); } catch (e) {} }
      root.innerHTML = '<div class="fl-stage fl-end"><div class="fl-top"><span>' + DECKS[deck].name + '</span></div><div class="fl-score">' + score + ' correct</div>' +
        '<p style="margin:0">' + tried + ' answered' + (tried ? ', ' + Math.round(100 * score / tried) + '% right' : '') + '. ' + (newBest ? 'That’s your best yet.' : 'Your best: ' + best[deck] + '.') + '</p>' +
        (miss.length ? '<h3 style="margin:6px 0 0">Check these</h3><ul class="fl-miss">' + miss.map(function (m) { return '<li><span class="q">' + m[0] + '</span><span>You chose ' + m[1] + '</span><span class="ok">Answer: ' + m[2] + '</span></li>'; }).join('') + '</ul>' : '') +
        '<div class="tt-row"><button type="button" class="btn" id="fl-again">Go again</button><button type="button" class="btn ghost" id="fl-menu">Choose another</button></div></div>';
      document.getElementById('fl-again').addEventListener('click', play);
      document.getElementById('fl-menu').addEventListener('click', menu);
    }
    document.getElementById('fl-stop').addEventListener('click', finish);
    timer = setInterval(function () { var left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); $c.textContent = left; $c.classList.toggle('low', left <= 10); if (!left) finish(); }, 200);
    next();
  }
  window.BS_FLUENCY = DECKS; // used by the checks in tools/
  menu();
})();

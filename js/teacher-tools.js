/* Teacher tools: exam timer, lesson timer, random name picker and group maker.
   Nothing is saved or sent anywhere; names stay in this page until it is closed. */
(function () {
  var root = document.getElementById('teacher-tools'); if (!root) return;
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function clock(d) { return two(d.getHours()) + ':' + two(d.getMinutes()); }
  function hms(ms) { var s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); s = s % 60; return (h ? h + ':' + two(m) : m) + ':' + two(s); }
  function full(el) { if (document.fullscreenElement) document.exitFullscreen().catch(function () {}); else if (el.requestFullscreen) el.requestFullscreen().catch(function () {}); }
  var audio = null;
  function beep() {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.35, 0.7].forEach(function (t) { var o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = 880; o.connect(g); g.connect(audio.destination); g.gain.setValueAtTime(0.25, audio.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + t + 0.3); o.start(audio.currentTime + t); o.stop(audio.currentTime + t + 0.3); });
    } catch (e) {}
  }

  /* ----- tabs ----- */
  var TABS = { exam: 'Exam timer', timer: 'Lesson timer', names: 'Name picker', groups: 'Group maker' };
  function showTab() {
    var t = (location.hash || '').slice(1); if (!TABS[t]) t = 'exam';
    root.querySelectorAll('.tt-tabs a').forEach(function (a) { if (a.getAttribute('href') === '#' + t) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    root.querySelectorAll('.tt-panel').forEach(function (p) { p.hidden = p.id !== 'tt-' + t; });
  }
  window.addEventListener('hashchange', showTab);

  /* ----- exam timer ----- */
  var exam = null, examTick = null;
  function examView() {
    var now = new Date();
    if (!exam) { $('ex-now').textContent = clock(now); return; }
    var left = exam.end - now, leftX = exam.endX ? exam.endX - now : null;
    $('ex-now').textContent = clock(now);
    var big = $('ex-left');
    if (left > 0) { big.textContent = hms(left); big.className = 'tt-big' + (left <= 5 * 60000 ? ' low' : left <= 10 * 60000 ? ' warn' : ''); $('ex-msg').textContent = left <= 5 * 60000 ? 'Five minutes or less to go.' : left <= 10 * 60000 ? 'Ten minutes or less to go.' : 'Time remaining'; }
    else if (leftX > 0) { big.textContent = hms(leftX); big.className = 'tt-big warn'; $('ex-msg').textContent = 'Main time is over. Extra time remaining'; }
    else { big.textContent = 'Time’s up'; big.className = 'tt-big done'; $('ex-msg').textContent = 'Stop writing.'; if (!exam.rang) { exam.rang = true; beep(); } }
  }
  function examStart() {
    var h = +$('ex-h').value || 0, m = +$('ex-m').value || 0, mins = h * 60 + m, x = +$('ex-x').value;
    if (mins <= 0) { $('ex-msg').textContent = 'Enter how long the exam lasts.'; return; }
    var start = new Date(), st = $('ex-start').value;
    if (st) { var p = st.split(':'); start.setHours(+p[0], +p[1], 0, 0); }
    exam = { start: start, end: new Date(+start + mins * 60000), endX: x ? new Date(+start + mins * 60000 * (1 + x / 100)) : null };
    $('ex-title').textContent = $('ex-name').value || 'Exam';
    $('ex-s').textContent = clock(exam.start); $('ex-e').textContent = clock(exam.end);
    $('ex-ex').parentNode.hidden = !exam.endX; if (exam.endX) { $('ex-ex').textContent = clock(exam.endX); $('ex-xl').textContent = 'Finish with ' + x + '% extra time'; }
    examView();
  }

  /* ----- lesson timer ----- */
  var tLeft = 300000, tEnd = null, tTick = null;
  function tShow() {
    var ms = tEnd ? tEnd - Date.now() : tLeft, big = $('lt-big');
    if (tEnd && ms <= 0) { clearInterval(tTick); tEnd = null; tLeft = 0; big.textContent = '0:00'; big.className = 'tt-big done'; $('lt-go').textContent = 'Start'; if ($('lt-sound').checked) beep(); return; }
    big.textContent = hms(ms); big.className = 'tt-big' + (ms <= 10000 && ms > 0 && tEnd ? ' low' : '');
  }
  function tSet(sec) { clearInterval(tTick); tEnd = null; tLeft = sec * 1000; $('lt-go').textContent = 'Start'; tShow(); }

  /* ----- names ----- */
  var pool = [], lastNames = '';
  function names() { return $('nm-list').value.split(/\n|,/).map(function (s) { return s.trim(); }).filter(Boolean); }

  root.innerHTML =
    '<nav class="tt-tabs" aria-label="Teacher tools">' + Object.keys(TABS).map(function (k) { return '<a href="#' + k + '">' + TABS[k] + '</a>'; }).join('') + '</nav>' +

    '<section class="tt-panel" id="tt-exam" aria-label="Exam timer">' +
      '<div class="tt-form"><label>Exam<input id="ex-name" placeholder="e.g. Paper 1 (non-calculator)"></label>' +
      '<label>Hours<input type="number" id="ex-h" min="0" max="5" value="1"></label><label>Minutes<input type="number" id="ex-m" min="0" max="59" value="30"></label>' +
      '<label>Extra time<select id="ex-x"><option value="0">None</option><option value="10">10%</option><option value="25">25%</option><option value="50">50%</option></select></label>' +
      '<label>Start time<input type="time" id="ex-start"></label>' +
      '<button type="button" class="btn" id="ex-go">Start</button><button type="button" class="btn ghost" id="ex-fs">Full screen</button></div>' +
      '<p class="note tt-hide-fs" style="margin:0">Leave the start time blank to start now. Pupils with extra time see their own finish time.</p>' +
      '<div class="tt-board"><h2 id="ex-title" style="margin:0;text-align:center">Exam</h2><p id="ex-msg" style="margin:0;text-align:center" class="note">Set the length and press Start.</p><div class="tt-big" id="ex-left">–:––</div>' +
      '<div class="tt-times"><div><span>Time now</span><b id="ex-now">–</b></div><div><span>Started</span><b id="ex-s">–</b></div><div><span>Finish</span><b id="ex-e">–</b></div><div hidden><span id="ex-xl">Finish with extra time</span><b id="ex-ex">–</b></div></div></div>' +
    '</section>' +

    '<section class="tt-panel" id="tt-timer" aria-label="Lesson timer" hidden>' +
      '<div class="tt-form">' + [[30, '30 s'], [60, '1 min'], [120, '2 min'], [180, '3 min'], [300, '5 min'], [600, '10 min']].map(function (p) { return '<button type="button" class="chip" data-sec="' + p[0] + '">' + p[1] + '</button>'; }).join('') +
      '<label>Minutes<input type="number" id="lt-min" min="0" max="120" step="0.5" value="5"></label><button type="button" class="btn ghost" id="lt-set">Set</button>' +
      '<label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="lt-sound" checked> Sound at the end</label></div>' +
      '<div class="tt-board"><div class="tt-big" id="lt-big">5:00</div><div class="tt-row" style="justify-content:center"><button type="button" class="btn" id="lt-go">Start</button><button type="button" class="btn ghost" id="lt-reset">Reset</button><button type="button" class="btn ghost" id="lt-fs">Full screen</button></div></div>' +
    '</section>' +

    '<section class="tt-panel" id="tt-names" aria-label="Name picker" hidden>' +
      '<label for="nm-list"><b>Names</b>, one per line or separated by commas</label><textarea class="tt-names" id="nm-list" placeholder="Amara&#10;Ben&#10;Chloe"></textarea>' +
      '<div class="tt-form"><label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="nm-norep" checked> Don’t repeat until everyone has been picked</label></div>' +
      '<div class="tt-board"><div class="tt-name" id="nm-out" aria-live="polite"></div><p class="note" id="nm-left" style="margin:0;text-align:center"></p><div class="tt-row" style="justify-content:center"><button type="button" class="btn" id="nm-go">Pick a name</button><button type="button" class="btn ghost" id="nm-fs">Full screen</button></div></div>' +
      '<p class="note" style="margin:0">Names are not saved: they stay in this page until you close it.</p>' +
    '</section>' +

    '<section class="tt-panel" id="tt-groups" aria-label="Group maker" hidden>' +
      '<label for="gr-list"><b>Names</b>, one per line or separated by commas</label><textarea class="tt-names" id="gr-list" placeholder="Amara&#10;Ben&#10;Chloe"></textarea>' +
      '<div class="tt-form"><label>Make<select id="gr-mode"><option value="size">groups of</option><option value="count">this many groups</option></select></label><label>Number<input type="number" id="gr-n" min="2" max="30" value="3"></label><button type="button" class="btn" id="gr-go">Make groups</button><button type="button" class="btn ghost" id="gr-fs">Full screen</button></div>' +
      '<div class="tt-groups" id="gr-out" aria-live="polite"></div>' +
      '<p class="note" style="margin:0">Names are not saved: they stay in this page until you close it.</p>' +
    '</section>';

  // exam
  $('ex-go').addEventListener('click', function () { examStart(); clearInterval(examTick); examTick = setInterval(examView, 250); });
  $('ex-fs').addEventListener('click', function () { full($('tt-exam')); });
  examView(); setInterval(function () { if (!exam) examView(); }, 1000);
  // lesson timer
  root.querySelectorAll('[data-sec]').forEach(function (b) { b.addEventListener('click', function () { tSet(+b.dataset.sec); }); });
  $('lt-set').addEventListener('click', function () { tSet(Math.round((+$('lt-min').value || 0) * 60)); });
  $('lt-go').addEventListener('click', function () {
    if (audio && audio.state === 'suspended') audio.resume();
    if (tEnd) { tLeft = tEnd - Date.now(); tEnd = null; clearInterval(tTick); this.textContent = 'Start'; tShow(); return; }
    if (tLeft <= 0) return;
    tEnd = Date.now() + tLeft; this.textContent = 'Pause'; tTick = setInterval(tShow, 200); tShow();
  });
  $('lt-reset').addEventListener('click', function () { tSet(Math.round((+$('lt-min').value || 5) * 60)); });
  $('lt-fs').addEventListener('click', function () { full($('tt-timer')); });
  // names: the two lists share what is typed
  $('nm-list').addEventListener('input', function () { $('gr-list').value = this.value; });
  $('gr-list').addEventListener('input', function () { $('nm-list').value = this.value; });
  $('nm-go').addEventListener('click', function () {
    var all = names(); if (!all.length) { $('nm-out').textContent = ''; $('nm-left').textContent = 'Type some names first.'; return; }
    var key = all.join('|'); if (key !== lastNames || !pool.length) { pool = all.slice(); lastNames = key; }
    var i = Math.floor(Math.random() * pool.length), name = pool[i];
    if ($('nm-norep').checked) pool.splice(i, 1);
    var out = $('nm-out'), spins = 8, k = 0;
    var spin = setInterval(function () { out.textContent = all[Math.floor(Math.random() * all.length)]; if (++k >= spins) { clearInterval(spin); out.textContent = name; } }, 60);
    $('nm-left').textContent = $('nm-norep').checked ? (pool.length ? pool.length + ' still to be picked' : 'Everyone has been picked. The next pick starts again.') : '';
  });
  $('nm-fs').addEventListener('click', function () { full($('tt-names')); });
  // groups
  $('gr-go').addEventListener('click', function () {
    var all = names().sort(function () { return Math.random() - 0.5; }), n = Math.max(1, +$('gr-n').value || 2), out = $('gr-out');
    for (var i = all.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = all[i]; all[i] = all[j]; all[j] = t; }
    if (!all.length) { out.innerHTML = '<p class="note">Type some names first.</p>'; return; }
    var count = $('gr-mode').value === 'size' ? Math.max(1, Math.round(all.length / n)) : Math.min(n, all.length), gs = [];
    for (i = 0; i < count; i++) gs.push([]);
    all.forEach(function (nm, k) { gs[k % count].push(nm); });
    out.innerHTML = gs.map(function (g, k) { return '<section><h3>Group ' + (k + 1) + '</h3><ul>' + g.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>'; }).join('');
  });
  $('gr-fs').addEventListener('click', function () { full($('tt-groups')); });
  showTab();
})();

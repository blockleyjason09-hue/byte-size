/* Find a topic: searches every course's topics and links straight to that topic.
   Teachers land on a Do Now for the topic, pupils on Practise. Uses js/topic-index.js. */
(function () {
  var IDX = window.BS_INDEX; if (!IDX) return;
  var LEVELS = [['all', 'All'], ['gcse', 'GCSE'], ['al', 'A level'], ['fm', 'Further Maths'], ['ib', 'IB'], ['cs', 'Computer Science']];
  var LEVEL_OF = { 'GCSE and International GCSE': 'gcse', 'A Level Maths': 'al', 'A Level Further Maths': 'fm', 'IB Diploma': 'ib', 'Computer Science': 'cs' };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function role() { try { return localStorage.getItem('bsc-role'); } catch (e) { return null; } }

  // One entry per topic: its name, the group it sits in, and every course that has it
  var topics = {}, order = [];
  IDX.courses.forEach(function (c) {
    c.groups.forEach(function (g) {
      g[1].forEach(function (t) {
        var e = topics[t[0]];
        if (!e) { e = topics[t[0]] = { id: t[0], name: t[1], group: g[0], courses: [], levels: {} }; order.push(e); }
        e.courses.push(c); e.levels[LEVEL_OF[c.group] || 'other'] = 1;
      });
    });
  });

  document.querySelectorAll('[data-finder]').forEach(function (box, n) {
    var subject = box.dataset.finder || 'all', id = 'finder-' + n;
    var levels = LEVELS.filter(function (l) { return subject === 'all' || (subject === 'maths' ? l[0] !== 'cs' : l[0] === 'all' || l[0] === 'cs'); });
    var level = 'all';
    box.innerHTML =
      '<label class="finder-label" for="' + id + '">Find a topic</label>' +
      '<input class="finder-input" type="search" id="' + id + '" autocomplete="off" placeholder="Try “completing the square”, “binomial” or “vectors”">' +
      (levels.length > 2 ? '<div class="finder-levels" role="group" aria-label="Level">' + levels.map(function (l) { return '<button type="button" class="chip" data-level="' + l[0] + '" aria-pressed="' + (l[0] === 'all') + '">' + l[1] + '</button>'; }).join('') + '</div>' : '') +
      '<p class="finder-status note" aria-live="polite"></p><ul class="finder-results"></ul>';
    var input = box.querySelector('input'), out = box.querySelector('.finder-results'), status = box.querySelector('.finder-status');

    function run() {
      var words = input.value.toLowerCase().replace(/[“”"]/g, '').split(/\s+/).filter(Boolean);
      if (!words.length) { out.innerHTML = ''; status.textContent = ''; return; }
      var r = role(), m = r === 'pupil' ? 'practise' : r === 'teacher' ? 'donow' : '';
      var hits = order.filter(function (e) {
        if (level !== 'all' && !e.levels[level]) return false;
        if (subject === 'maths' && !Object.keys(e.levels).some(function (k) { return k !== 'cs'; })) return false;
        if (subject === 'cs' && !e.levels.cs) return false;
        var text = (e.name + ' ' + e.group).toLowerCase();
        return words.every(function (w) { return text.indexOf(w) > -1; });
      });
      // Topics whose name starts with the search come first
      hits.sort(function (a, b) { return (b.name.toLowerCase().indexOf(words[0]) === 0) - (a.name.toLowerCase().indexOf(words[0]) === 0); });
      status.textContent = hits.length ? hits.length + (hits.length === 1 ? ' topic' : ' topics') + (hits.length > 25 ? ', showing the first 25' : '') : 'No topics match. Try a shorter word, or choose All levels.';
      out.innerHTML = hits.slice(0, 25).map(function (e) {
        var cs = e.courses.filter(function (c) { return level === 'all' || LEVEL_OF[c.group] === level; });
        return '<li><div class="fr-name"><b>' + esc(e.name) + '</b><span>' + esc(e.group) + '</span></div><div class="fr-courses">' +
          cs.map(function (c) { return '<a href="course.html' + (m ? '?m=' + m : '') + '#course=' + c.id + '&t=' + e.id + '">' + esc(c.title) + '</a>'; }).join('') + '</div></li>';
      }).join('');
    }
    input.addEventListener('input', run);
    box.querySelectorAll('.finder-levels .chip').forEach(function (b) {
      b.addEventListener('click', function () {
        level = b.dataset.level;
        box.querySelectorAll('.finder-levels .chip').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        run();
      });
    });
  });
})();

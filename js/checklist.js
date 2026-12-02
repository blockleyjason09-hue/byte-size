/* Revision checklists: every topic in a course, rated red, amber or green by the pupil.
   Ratings are kept only in this browser on this device (localStorage). Nothing is sent anywhere. */
(function () {
  var IDX = window.BS_INDEX, root = document.getElementById('checklist');
  if (!IDX || !root) return;
  var KEY = 'bsc-checklist', RATES = [['r', 'Red', 'Not yet'], ['a', 'Amber', 'Getting there'], ['g', 'Green', 'Confident']];
  var data = {}; try { data = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { data = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function course(id) { return IDX.courses.filter(function (c) { return c.id === id; })[0]; }
  var show = 'all';

  function current() {
    var m = (location.hash.match(/course=([\w-]+)/) || [])[1];
    if (m && course(m)) return m;
    try { var p = JSON.parse(localStorage.getItem('bytesize-prefs') || '{}'); if (p.course && course(p.course)) return p.course; } catch (e) {}
    return IDX.courses[0].id;
  }

  function render() {
    var c = course(current()), mine = data[c.id] || {}, all = [];
    c.groups.forEach(function (g) { g[1].forEach(function (t) { all.push(t[0]); }); });
    var n = { r: 0, a: 0, g: 0 }; all.forEach(function (t) { if (mine[t]) n[mine[t]]++; });
    var none = all.length - n.r - n.a - n.g, pc = function (k) { return (100 * k / all.length).toFixed(2) + '%'; };
    var groups = {}; IDX.courses.forEach(function (x) { (groups[x.group] = groups[x.group] || []).push(x); });
    root.innerHTML =
      '<div class="cl-pick"><label>Course<select id="cl-course">' + Object.keys(groups).map(function (gname) {
        return '<optgroup label="' + esc(gname) + '">' + groups[gname].map(function (x) { return '<option value="' + x.id + '"' + (x.id === c.id ? ' selected' : '') + '>' + esc(x.title) + '</option>'; }).join('') + '</optgroup>';
      }).join('') + '</select></label></div>' +
      '<div class="cl-summary"><b>' + esc(c.title) + '</b>' +
        '<div class="cl-bar" role="img" aria-label="' + n.g + ' green, ' + n.a + ' amber, ' + n.r + ' red, ' + none + ' not rated"><span class="g" style="width:' + pc(n.g) + '"></span><span class="a" style="width:' + pc(n.a) + '"></span><span class="r" style="width:' + pc(n.r) + '"></span></div>' +
        '<ul class="cl-key"><li class="g">' + n.g + ' confident</li><li class="a">' + n.a + ' getting there</li><li class="r">' + n.r + ' not yet</li><li class="n">' + none + ' not rated</li></ul>' +
        '<div class="cl-row-tools"><span class="note">Show:</span>' + [['all', 'All topics'], ['r', 'Red'], ['a', 'Amber'], ['g', 'Green'], ['none', 'Not rated']].map(function (f) {
          return '<button type="button" class="chip" data-show="' + f[0] + '" aria-pressed="' + (show === f[0]) + '">' + f[1] + '</button>';
        }).join('') + '<span style="flex:1"></span><button type="button" class="btn ghost" id="cl-print">Print</button><button type="button" class="btn ghost" id="cl-clear">Clear ratings</button></div>' +
      '</div>' +
      c.groups.map(function (g) {
        var rows = g[1].filter(function (t) { var r = mine[t[0]]; return show === 'all' || (show === 'none' ? !r : r === show); });
        if (!rows.length) return '';
        return '<section class="cl-group"><h3>' + esc(g[0]) + '</h3><ul class="cl-list">' + rows.map(function (t) {
          var r = mine[t[0]] || '';
          return '<li data-r="' + r + '"><div class="cl-topic"><span>' + esc(t[1]) + '</span><a href="course.html?m=practise#course=' + c.id + '&t=' + t[0] + '">Practise this topic</a></div>' +
            '<div class="cl-rate" role="group" aria-label="How confident are you with ' + esc(t[1]) + '?">' + RATES.map(function (x) {
              return '<button type="button" data-t="' + t[0] + '" data-v="' + x[0] + '" aria-pressed="' + (r === x[0]) + '" title="' + x[2] + '">' + x[1] + '</button>';
            }).join('') + '</div></li>';
        }).join('') + '</ul></section>';
      }).join('') +
      (show !== 'all' && !c.groups.some(function (g) { return g[1].some(function (t) { var r = mine[t[0]]; return show === 'none' ? !r : r === show; }); }) ? '<p class="note">No topics here yet.</p>' : '') +
      '<p class="note">Your ratings are saved only in this browser on this device. Nothing is sent anywhere.</p>';

    document.getElementById('cl-course').addEventListener('change', function (e) { show = 'all'; location.hash = 'course=' + e.target.value; });
    root.querySelectorAll('[data-show]').forEach(function (b) { b.addEventListener('click', function () { show = b.dataset.show; render(); }); });
    root.querySelectorAll('.cl-rate button').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = data[c.id] = data[c.id] || {};
        if (m[b.dataset.t] === b.dataset.v) delete m[b.dataset.t]; else m[b.dataset.t] = b.dataset.v;
        save(); var y = window.scrollY; render(); window.scrollTo(0, y);
      });
    });
    document.getElementById('cl-print').addEventListener('click', function () { window.print(); });
    var clr = document.getElementById('cl-clear');
    clr.addEventListener('click', function () {
      if (clr.dataset.sure) { delete data[c.id]; save(); render(); return; }
      clr.dataset.sure = '1'; clr.textContent = 'Click again to clear';
      setTimeout(function () { if (clr.isConnected) { delete clr.dataset.sure; clr.textContent = 'Clear ratings'; } }, 4000);
    });
  }
  window.addEventListener('hashchange', render);
  render();
})();

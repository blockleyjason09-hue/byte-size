"""Builds the resource pages and keeps the menu and footer the same on every page.

Run from the repository folder:  python3 tools/pages.py
It uses maths.html as the template for the header and footer, so change those there.
Set VER below to a new value whenever CSS or JavaScript files change, so browsers fetch the new copies.
"""
import os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from formulas_content import SHEETS, TRIG_TABLE

ROOT = os.path.join(os.path.dirname(__file__), "..")
VER = "20261202a"
SKIP = {"privacy.html", "terms.html"}  # not part of this site's menu

def read(name):
    with open(os.path.join(ROOT, name), encoding="utf-8") as f:
        return f.read()

def write(name, text):
    with open(os.path.join(ROOT, name), "w", encoding="utf-8") as f:
        f.write(text)

NAV_ITEMS = [("index.html", "Home"), ("maths.html", "Maths"), ("computer-science.html", "Computer Science"),
             ("tmua-esat.html", "TMUA &amp; ESAT"), ("resources.html", "Resources")]
FOOT = """<footer class="site">
  <div class="wrap">
    <nav class="foot-links" aria-label="More from Byte Size">
      <a href="maths.html">Maths courses</a>
      <a href="resources.html">Resources</a>
      <a href="formulas.html">Formula sheets</a>
      <a href="checklist.html">Revision checklists</a>
      <a href="fluency.html">Fluency sprint</a>
      <a href="teacher-tools.html">Teacher tools</a>
      <a href="maths-arena.html">Maths Arena</a>
    </nav>
    <span>&copy; 2026 Byte Size Classroom. Free to use in your own classroom.</span>
  </div>
</footer>"""

def nav(current):
    items = "\n".join(f'        <li><a href="{h}"{" aria-current=\"page\"" if h == current else ""}>{t}</a></li>' for h, t in NAV_ITEMS)
    return f'<nav aria-label="Main">\n      <ul>\n{items}\n      </ul>\n    </nav>'

def update_shell(html, current=None):
    """Swap in the shared menu, footer and file versions, keeping which item is current."""
    if current is None:
        m = re.search(r'<li><a href="([^"]+)" aria-current="page">', html)
        current = m.group(1) if m else None
    html = re.sub(r'<nav aria-label="Main">.*?</nav>', lambda _: nav(current), html, count=1, flags=re.S)
    html = re.sub(r'<footer class="site">.*?</footer>', lambda _: FOOT, html, count=1, flags=re.S)
    html = re.sub(r'\?v=\d{8}[a-z]', '?v=' + VER, html)
    return html

TEMPLATE = read("maths.html")
HEAD_END = TEMPLATE.index("<main>")
FOOT_START = TEMPLATE.index("</main>") + len("</main>")

def page(name, title, desc, body, current="resources.html", parent="resources.html", head_extra="", scripts=()):
    head = TEMPLATE[:HEAD_END]
    head = re.sub(r"<title>.*?</title>", f"<title>{title} | Byte Size Classroom</title>", head)
    head = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{desc}">', head)
    head = head.replace('data-parent="index.html"', f'data-parent="{parent}"')
    head = head.replace("</head>", head_extra + "</head>")
    tail = TEMPLATE[FOOT_START:]
    js = "".join(f'<script defer src="js/{s}?v={VER}"></script>\n' for s in scripts)
    html = head + "<main>\n  <div class=\"wrap\">\n" + body + "\n  </div>\n</main>\n" + js + tail.lstrip("\n")
    write(name, update_shell(html, current))

def hero(h1, lede):
    return f'    <section class="hero">\n      <h1>{h1}</h1>\n      <p class="lede">{lede}</p>\n    </section>\n'

MATHJAX = """<script>window.MathJax = { tex: { inlineMath: [['\\\\(', '\\\\)']] }, svg: { fontCache: 'global' } };</script>
<script defer src="https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js"></script>
"""

# ---------- Resources hub ----------
RES = [
    ("For pupils", "Revise and practise on your own.", [
        ("checklist.html", "✓", "Revision checklists", "Rate every topic in your course red, amber or green, then practise the ones that need it."),
        ("formulas.html", "∑", "Formula sheets", "The key formulas and facts for GCSE, A level and Further Maths, ready to print."),
        ("fluency.html", "≫", "Fluency sprint", "Sixty seconds of quick-fire, calculator-free questions. Beat your best score."),
        ("maths.html", "π", "Practise by course", "Exam-style questions with answers and videos, and timed practice papers."),
        ("large-data-set.html", "≈", "Large data set", "The stations, variables and units to know for A level statistics."),
        ("maths-arena.html", "★", "Maths Arena", "Classwork and homework for the TMUA and ESAT course."),
    ]),
    ("For teachers", "Ready for the board.", [
        ("teacher-tools.html#exam", "⏱", "Exam timer", "Finish times for the whole room, including 10%, 25% or 50% extra time."),
        ("teacher-tools.html#timer", "◴", "Lesson timer", "A big countdown for starters and tasks, with a sound at the end."),
        ("teacher-tools.html#names", "?", "Name picker", "Pick pupils at random, with no repeats until everyone has had a turn."),
        ("teacher-tools.html#groups", "⁂", "Group maker", "Split a class into random groups by size or number of groups."),
        ("seatingplan/", "▦", "Seating plans", "Set out your classroom, add your class list and print a seating plan. Names stay on your computer."),
        ("maths.html", "≡", "Do Now, exit tickets and worksheets", "Made for your course and topic, at three levels of difficulty."),
    ]),
]
def res_list(items):
    return '<ul class="res-list">' + "".join(
        f'<li><a href="{h}"><span class="sym" aria-hidden="true">{s}</span><b>{t}</b><span>{d}</span></a></li>' for h, s, t, d in items) + "</ul>"

page("resources.html", "Resources", "Formula sheets, revision checklists, a fluency sprint and classroom tools for maths.",
     hero("Resources", "Everything beyond the courses: formula sheets, revision checklists, quick-fire practice and tools for the classroom.") +
     '    <section>\n      <div class="finder" data-finder="all"></div>\n    </section>\n' +
     '    <section>\n      <div class="res-cols">' + "".join(
         f'<div><div class="section-head"><h2>{h}</h2><p>{p}</p></div>{res_list(items)}</div>' for h, p, items in RES) + "</div>\n    </section>",
     parent="index.html", scripts=("topic-index.js", "finder.js"))

# ---------- Formula sheets ----------
def sheet(sid, title, note, boxes):
    out = [f'<section class="fx-sheet" id="{sid}"><header><h2>{title}</h2><button type="button" class="btn ghost" data-print="{sid}">Print this sheet</button></header><p class="note">{note}</p><div class="fx-grid">']
    for name, rows in boxes:
        if name == "TRIG":
            out.append(f'<div class="fx-box"><h3>Exact trig values</h3>{TRIG_TABLE}</div>')
            continue
        out.append(f'<div class="fx-box"><h3>{name}</h3><dl>' + "".join(f"<dt>{l}</dt><dd>{f}</dd>" for l, f in rows) + "</dl></div>")
    out.append("</div></section>")
    return "".join(out)

page("formulas.html", "Formula sheets", "Key maths formulas and facts for GCSE, A level Maths and Further Maths, ready to print.",
     hero("Formula sheets", "The formulas and facts you need to know, by level. Print one, or use it as you revise.") +
     '    <nav class="fx-nav" aria-label="Choose a level">' + "".join(f'<a class="chip" href="#{s[0]}">{s[1]}</a>' for s in SHEETS) + "</nav>\n" +
     "".join(sheet(*s) for s in SHEETS) +
     """\n<script>
document.querySelectorAll('[data-print]').forEach(function (b) {
  b.addEventListener('click', function () {
    document.querySelectorAll('.fx-sheet').forEach(function (s) { s.classList.toggle('print-me', s.id === b.dataset.print); });
    document.body.setAttribute('data-print', b.dataset.print); window.print();
    setTimeout(function () { document.body.removeAttribute('data-print'); }, 500);
  });
});
</script>""",
     head_extra=MATHJAX)

# ---------- Revision checklists ----------
page("checklist.html", "Revision checklists", "Rate every topic in your maths course red, amber or green and practise the ones that need work.",
     hero("Revision checklists", "Choose your course and rate each topic: red for not yet, amber for getting there, green for confident. Then practise your reds.") +
     '    <section>\n      <div id="checklist"><p class="note">Loading the checklist&hellip;</p></div>\n    </section>',
     scripts=("topic-index.js", "checklist.js"))

# ---------- Fluency sprint ----------
page("fluency.html", "Fluency sprint", "Sixty seconds of quick-fire, calculator-free maths questions. Beat your best score.",
     hero("Fluency sprint", "Sixty seconds, no calculator. Choose a deck and see how many you can get right.") +
     '    <section>\n      <div id="fluency"><p class="note">Loading&hellip;</p></div>\n      <p class="note">Your best score for each deck is kept only in this browser on this device.</p>\n    </section>',
     scripts=("fluency.js",))

# ---------- Teacher tools ----------
page("teacher-tools.html", "Teacher tools", "An exam timer with extra time, a lesson countdown, a random name picker, a group maker and a seating plan designer.",
     hero("Teacher tools", "Timers, a name picker, a group maker and seating plans, ready for the classroom.") +
     '    <section>\n      ' + res_list([("seatingplan/", "▦", "Seating plans", "Set out your classroom, add your class list and print a seating plan. Names stay on your computer.")]) + '\n    </section>\n' +
     '    <section>\n      <div id="teacher-tools"><p class="note">Loading&hellip;</p></div>\n    </section>',
     scripts=("teacher-tools.js",))

# ---------- Every existing page: same menu, footer and file versions ----------
for name in sorted(os.listdir(ROOT)):
    if not name.endswith(".html") or name in SKIP:
        continue
    html = read(name)
    if '<footer class="site">' not in html:
        continue  # redirect pages
    new = update_shell(html)
    if new != html:
        write(name, new)
        print("updated", name)

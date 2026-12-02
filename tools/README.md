# Site tools

Run these from the repository folder.

- `python3 design.py`: rebuilds `theme.css` from the colours, fonts and shapes at the top of `design.py`.
- `python3 tools/pages.py`: rebuilds the Resources, Formula sheets, Revision checklists, Fluency sprint and Teacher tools pages, and puts the same menu, footer and file versions on every page. Change `VER` in it whenever CSS or JavaScript changes.
- `node tools/build-index.js`: rebuilds `js/topic-index.js` (used by Find a topic and the checklists) after courses or topics change.
- `node tools/check-fluency.js`: checks thousands of Fluency sprint questions for wrong answers or repeated options.

The formula sheets' content is in `tools/formulas_content.py`.

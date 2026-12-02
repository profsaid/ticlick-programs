# Table chat — test tools

Scripts used by the table chat ("كومبوننت الجدول"). Paths point to `/home/claude/work/` — adjust when running elsewhere.

- `build.py <src> <out>` — offline build (Tailwind + Flowbite + Poppins inlined, Clarity removed).
- `crawl.js`, `cols.js`, `probe*.js` — inventory of every table (see `claude/ticlick-table-component.md`).
- `verify.js` — acceptance tests of the table notes (T-003, T-005, T-008, T-010); `regress.js` — every route, JS errors.

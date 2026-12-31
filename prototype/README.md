# Prototype snapshot — 2 Dec 2026

Not deployed. `public/` (the live domain) is untouched on this branch.

- `index.html` — prototype source (notes a–ah + round 2 notes).
- `tools/` — build + test scripts. `npm install` then `python3 build.py` builds `build.html`; `node lt.js <scenario>` runs a Playwright test (scenarios: `b1b`…`b7j`, `r2`, `r2c`, `t_n`, `t_s`, `sc7`, `sc8`). Paths in the scripts point to `/home/claude/ex/` — adjust when running elsewhere.
- `docs/ticlick-notes-register.md` — the notes register (what was asked, decided, built).

## Program Finder + Catalog Setup (31 Dec 2026)
Normal page code in `index.html`: styles in one `<style>` block scoped to `#sa-host`, libraries in `saLibs()`, data, components and screens in `saApp()`. No JSON copy of an app, no `eval`, no shadow root — edit them like the rest of the file.
Inner screens have addresses: `#sa/finder/compare`, `/builder`, `/preview`, `/program-<id>`, `#sa/catalog/setup`, `/school-<id>`.
CRM-wide rules stop at `#sa-host` (reset at the top of its `<style>`); page-wide DOM helpers skip it because React draws it.

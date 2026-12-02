# Prototype snapshot — 2 Dec 2026

Not deployed. `public/` (the live domain) is untouched on this branch.

- `index.html` — prototype source (notes a–ah + round 2 notes).
- `tools/` — build + test scripts. `npm install` then `python3 build.py` builds `build.html`; `node lt.js <scenario>` runs a Playwright test (scenarios: `b1b`…`b7j`, `r2`, `r2c`, `t_n`, `t_s`, `sc7`, `sc8`). Paths in the scripts point to `/home/claude/ex/` — adjust when running elsewhere.
- `docs/ticlick-notes-register.md` — the notes register (what was asked, decided, built).

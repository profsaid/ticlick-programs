# Ticlick prototype — stable version v1.0.0 (frozen)

Frozen on 7 Dec 2026 by Saeed: "دا الفيرجن الـ stable والمطلوب".

## What v1.0.0 is
| Item | Value |
|---|---|
| Version | **v1.0.0** — stable |
| Claude artifact (live prototype) version | `1796581492-970b` (approved + deployed 6 Dec 20:31) |
| Domain | https://ticlick-programs0.saeed.design/ |
| `main` (deployed `public/index.html`) | commit `68fa731` → tag **`v1.0.0`** (to create — see below) |
| Source branch `proto-2026-12-02` | commit `89b3036` → tag **`v1.0.0-source`** (to create — see below) |
| `index.html` sha256 (both) | `7e4b01803bbc5981179309470d6938566adac2ffa2ea3e800061d493b70a2141` |

Create the tags (once, from a clone of the repo — Claude's session could not push tags):
```
git fetch origin
git tag -a v1.0.0 68fa731 -m "Ticlick prototype v1.0.0 — stable (artifact 1796581492-970b)"
git tag -a v1.0.0-source 89b3036 -m "Source of v1.0.0"
git push origin v1.0.0 v1.0.0-source
```
Or on GitHub: Releases → Draft a new release → tag `v1.0.0`, target = commit `68fa731`.

Get it back at any time: `git checkout v1.0.0 -- public/index.html` (or `v1.0.0-source -- prototype/index.html`). Until the tags exist, use the commit ids..

## Frozen components
Two components are locked at v1.0.0. They are used everywhere in the prototype, so a change to them changes every page.

1. **Table** — toolbar (search, Filter, Columns, Group by), filter panel + column filters + filter tags, header (sort, pin, column menu), rows, every editable cell (`fc*`) and shared cell (assignee, notes, labels, stage, application ring, placement, invoice, dates, documents), bulk bar, pager, empty state, Columns drawer, saved views, scroll shadows, and the table CSS (`.tbl*`, `.fc*`, `.pager`, `.bulk`, `.col-drawer`).
2. **Side Profile** — the right drawer opened from a row (`pv*`): header, prev / next, Assigned to, Status • Rank row, program tags, cards and sections, screening interview card, drag-and-drop card order, and its CSS (`.pv-*`).

The exact list of blocks is in `frozen_check.py` (`COMPONENTS`); their hashes are in `frozen-lock.json` (137 + 153 table blocks, 19 + 10 side-profile blocks).

## Rule
- No change to a frozen component without Saeed saying "فك التثبيت" (unfreeze) for that component.
- Before every publish or commit of the prototype, run:
  ```
  python3 prototype/frozen/frozen_check.py prototype/index.html
  ```
  `OK` = continue. Any listed change = stop and ask Saeed.
- After an approved change to a frozen component: new version number (v1.1.0 …), new tag, then `--write` to re-lock.
- Shared helpers outside these lists (`modal`, `openMenu`, event handler `H`, page functions `pg*`) are not locked; a change there can still affect the components, so test the table and the side profile after it.

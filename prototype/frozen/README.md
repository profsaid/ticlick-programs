# Ticlick prototype — stable version v1.0.0 (frozen)

Frozen on 7 Dec 2026 by Saeed: "دا الفيرجن الـ stable والمطلوب".

## Update of 7 Dec 2026, 22:23 (Saeed: "خليهم في نفس الفيرجن" — option 1)
v1.0.0 was updated in place; the version number stays v1.0.0. The table was unfrozen for this change only and is locked again.
Changes: date + time look (`dtView`), Arrival Flight / Return Flight columns in every Cultural Exchange table (cell, hover card, drawer), Follow-ups: Follow-up Date before Program, CE Tracker and CE Placements Group by lists, CE Applications back to the 2 Dec columns + new All Participants page (title switcher only), Application ring arc fixed.
The values below (artifact, commits, sha256) are the updated v1.0.0; the first v1.0.0 stays reachable at `main` 68fa731 / source 89b3036.

## What v1.0.0 is
| Item | Value |
|---|---|
| Version | **v1.0.0** — stable |
| Claude artifact (live prototype) version | `1796581492-970b` (approved + deployed 6 Dec 20:31) |
| Domain | https://ticlick-programs0.saeed.design/ |
| `main` (deployed `public/index.html`) | commit `68fa731` → tag **`v1.0.0`** + GitHub Release "v1.0.0 Stable" (7 Dec) |
| Source branch `proto-2026-12-02` | commit `89b3036` (no tag — the commit id is the reference) |
| `index.html` sha256 (both) | `7e4b01803bbc5981179309470d6938566adac2ffa2ea3e800061d493b70a2141` |

Get it back at any time: `git checkout v1.0.0 -- public/index.html` (source: `git checkout 89b3036 -- prototype/index.html`)..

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

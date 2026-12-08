# Ticlick prototype — stable version v1.2.0 (frozen)

## v1.2.0 — 8 Dec 2026, 21:37 (Saeed: "نفذ" → "اعتماد Tia")
Ask Tia docked assistant (one module at the end of `prototype/index.html`): real Tia 3D model, full-height column with drag-resize, context chips, confirm cards + Undo, Knowledge Base, "Hey Tia" voice + screen-edge glow, composer (Tia light, rotating hints, dictation + waveform, "/" commands, sounds).
Table unfrozen for it by Saeed (20:20 "فك واشتغل"): the table toolbar never wraps — it compacts in steps (`tbxFit`, `.tbx` CSS). Re-locked at v1.2.0.
- Not deployed to `main` (needs "اعتمد وارفع"). v1.1.0 stays reachable at source 4cb1a0c / `main` 60177e4.

---

# Previous: v1.1.0

## v1.1.0 — 8 Dec 2026, 15:22 (Saeed: "اعتمد وارفع ع الدومين")
Exit feature (participant status per program): Active / Completed / Exited with exit reasons, status tag + chevron, CE Tracker tabs Completed / Exited / Archived after the stage tabs, row 3-dots by status, Move back to active, withdrawal requests in the bell (Notifications / Tasks / Withdrawals tabs, cycling icon), animated dialogs + sound, side profile header (stage read-only, chevrons on hover), profile tabs = live list, Next Follow Up, Application statuses Withdraw + Archive removed.
Table (`filterFields0`) and Side Profile (`pvHtml`) were unfrozen for this feature by Saeed (7 Dec 22:30) and are locked again at v1.1.0 (`frozen-lock.json`, 319 blocks).
- Artifact version: `1796735569-d830`
- Source: branch `proto-2026-12-02` (commit in the deploy message on `main`)
- Deployed `public/index.html` sha256: `93a4f3c6f2136e37822d5d33e20f3b6e09e8837a2fc6e8fe2a174398e669f36d`
- v1.0.0 stays reachable at `main` bf55c74 / source 664f525.

---

# Previous: v1.0.0

Frozen on 7 Dec 2026 by Saeed: "دا الفيرجن الـ stable والمطلوب".

## Update of 7 Dec 2026, 22:23 (Saeed: "خليهم في نفس الفيرجن" — option 1)
v1.0.0 was updated in place; the version number stays v1.0.0. The table was unfrozen for this change only and is locked again.
Changes: date + time look (`dtView`), Arrival Flight / Return Flight columns in every Cultural Exchange table (cell, hover card, drawer), Follow-ups: Follow-up Date before Program, CE Tracker and CE Placements Group by lists, CE Applications back to the 2 Dec columns + new All Participants page (title switcher only), Application ring arc fixed.
The values below (artifact, commits, sha256) are the updated v1.0.0; the first v1.0.0 stays reachable at `main` 68fa731 / source 89b3036.

## What v1.0.0 is
| Item | Value |
|---|---|
| Version | **v1.0.0** — stable |
| Claude artifact (live prototype) version | `1796675573-dc5b` (updated 7 Dec 22:23; first v1.0.0 = `1796581492-970b`) |
| Domain | https://ticlick-programs0.saeed.design/ |
| `main` (deployed `public/index.html`) | commit `bf55c74` (first v1.0.0: `68fa731`) → tag **`v1.0.0`** — to be moved to `bf55c74` by Saeed (the session could not force-push tags) + GitHub Release "v1.0.0 Stable" (7 Dec) |
| Source branch `proto-2026-12-02` | commit `2a3724d` (first v1.0.0: `89b3036`; no tag — the commit id is the reference) |
| `index.html` sha256 (both) | `596fcd8438e471f697082fb9749c2a8fb2daed123c622882139b25963816949c` (first v1.0.0: `7e4b0180…`) |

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

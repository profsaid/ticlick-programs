# Ticlick prototype — notes register (2 Dec 2026 round, notes a–ah)

**The only source for building this round.** Each note: what Saeed said · what is decided · where it applies · how we know it is done.
- **Stated** = Saeed's own words or his answer. **Assumed** = a default he was offered and did not answer; can change at review.
- "Everywhere" = change the shared component so every place that already uses it follows. Never copy one module's columns or data into another.
- A note is done only when its acceptance line passes through the UI (real clicks) and the screenshot looks right.
- Status: ✅ built and passed Saeed's batch review ("كمل") · 🟣 built, waiting for Saeed's review · ⚠️ built differently, fix in its batch · ❌ not built.

## Summary (2 Dec, after batch 7 — every note built)
| Batch | Notes | State |
|---|---|---|
| 1 Filters + notes filters | c, d, e, g | ✅ |
| 2 Notes component | af, ag, q, f | ✅ |
| 3 Table cells | r, ad, s, y, z, w, ae | ✅ |
| 4 Side panel + lead profile | k, l, m, n, o | ✅ |
| 5 Schedule Appointment | p | 🟣 (Saeed said "كمل بدون توقف" — batches 5–7 built back to back, one review for all) |
| 6 Navigation + orders | a, ab, ac, b, x, u, v, aa | ab, ac, x, u, v ✅ · a, b, aa 🟣 |
| 7 Columns drawer, tooltip, phone, re-checks | ah, i, j, h, t | t ✅ · ah, i, j, h 🟣 |

Totals: 26 ✅ · 8 🟣 (a, b, aa, p, ah, i, j, h) · 0 ⚠️ · 0 ❌. Artifact 1796203499-5411.

## Batch 1 — Filter dropdown + notes filters (artifact 1796172634-2ecd — passed)
| # | Note (Saeed) | Decided | Applies to | Done when | Now |
|---|---|---|---|---|---|
| c | Meetings Note and Lead Notes filter differently; unify system-wide on the first behaviour | Stated: the date filter (Today … No date) is the one behaviour | Every notes column in every table (column filter + filter panel) | Meetings Note column filter shows the same date list as Lead Notes | ✅ one rule in the table component (`noteColSpec`) |
| d | `Select all` when nothing is ticked; `Clear Selection` when something is | Assumed: with a search term, `Select all` ticks the visible results only | Every checkbox filter dropdown (panel + column filter) | Footer toggles | ✅ |
| e | Unify filter dropdowns; search bar if more than 5 options | Assumed: `None` counts as an option. Supersedes "search always shown" (28 Nov) | Every filter dropdown | 5 options → no search; 6 → search | ✅ |
| g | Filter by number of notes | Assumed: Exactly / At least / At most + number; AND with the date filter | Every notes column filter + filter panel | "Exactly 5" → only rows with 5 notes | ✅ column filter + panel field, one shared state |

## Batch 2 — Notes component (artifact 1796173705-78da — passed)
| # | Note | Decided | Applies to | Done when | Now |
|---|---|---|---|---|---|
| af | Remove search and the "Note by" filter from the meeting notes panel | Assumed: all notes panels | Notes pop-up / drawer | No search row | ✅ |
| ag | Differentiate admin notes from partner notes | Assumed: `Admin` / `Partner` badge; partner notes read-only | Every place a note is listed | Badge everywhere; partner note has no edit/delete; partner = the record's partner company | ✅ role-based (`role:'partner'`) |
| q | Screening interview has its own notes | Assumed: separate list, per interview | Screening interview card | Notes only there, author + date, edit/delete + Undo, shared notes component | ✅ "Interview notes" pop-up, no follow-up |
| f | Leads: remove Follow-up Status; red dot = Overdue, blue = Upcoming on the notes cell | Assumed: both → red; due today → blue; Follow-up status stays as a filter | The notes cell component | Dots match the data | ✅ |

Sample-data changes (flagged): some leads have a partner; some follow-ups are overdue; 3 sample partner note texts.

## Batch 3 — Table cells (artifact 1796174414-a52a — passed)
| # | Note | Decided | Applies to | Done when | Now |
|---|---|---|---|---|---|
| r | Documents: icons instead of text; tooltip; click opens the pop-up as is | Assumed: Notified = bell, Not uploaded = dashed dash | Every document cell | One cell component; tooltip = status; click = existing pop-up | ✅ |
| ad | Tracker document columns behave like the Documents tab | Stated | CE Tracker document columns | Same icon cell + pop-up | ✅ |
| s | Reject reasons: `Needs translation`; chips write into the text box; DS checkbox | Assumed: one line per reason; typed text kept | Doc reject dialog; every checkbox | No browser-default checkbox anywhere | ✅ checkbox audit done |
| y | Invoice: "paid 600 of $1,000", no chips; colour = status | **Stated 2 Dec: `+` button to add a payment.** | Invoice cell (CE Tracker) + side panel Payments card | `+` opens Add payment; amount + colour update; Undo | ✅ Add payment dialog (Amount ≤ remaining, Paid on, Method, Note), status recalculated, Undo |
| z | Actual start & end date: approve / reject; orange / green / red; reason required on reject | **Stated 2 Dec: one decision for the pair.** Pop-over from Saeed's screenshot | Start + End date cells (CE Tracker, side panel Placements card) | Both dates share one status; pop-over; reject needs a reason | ✅ |
| w | Placement column: Unassigned · Searching or selecting · Waiting approval (3 chosen + each status) · Approved (1 Placement) (City) · Rejected (all were rejected) | Assumed: approve / reject one from the cell; after all rejected the admin assigns new ones | CE Tracker + Placements page (same component) | 5 states; approve one → Approved + city; reject all → Rejected | ✅ |
| ae | Multi-select → More → assign placements | Assumed: dialog to choose placements, shows how many are skipped | Bulk bar › More (CE Tracker + Placements) | Dialog; confirm → Searching or selecting + big toast + Undo | ✅ |

Batch 3 sample-data changes (flagged): one placement list (`PL_LIST`) from "View Placements" + cities from "Host Companies"; some Waiting-approval rows have one rejected line.
Batch 3 gaps: Add payment doesn't create an Accounting › Payments row; "Paid on" uses the browser date field.

## Batch 4 — Lead side panel and lead profile (artifact 1796201575-60ba — passed)
| # | Note | Decided | Applies to | Done when | Now |
|---|---|---|---|---|---|
| k | Copy: name, phone, email | Assumed: same everywhere | Side panel header (leads + participants) + lead full profile header | Tooltip + clipboard | ✅ (lead full profile copy replaces "Copy ID") |
| l | Status and rank tags clickable | Assumed: click on the tag | Side panel header (lead status + rank; participant stage) | Affordance, list with tick, table + profile update, Undo | ✅ tags sit side by side under the code as bordered buttons with a chevron always visible (hover/focus = primary border); list with tick; changing it updates the table at once + small toast with Undo. Participant panel: stage the same way |
| m | Third button `Enroll`; never disabled; several programs | Assumed: enrolled programs marked and can't be picked twice | Side panel button row; lead full profile | Three buttons in one row; Enroll works again after enrolling | ✅ Send message · Open full profile · Enroll in one row (480 px panel, no label cut); tooltip lists the programs already enrolled in; the program list marks "Enrolled". Lead full profile: Enroll always shown, "Enrolled" badge beside it |
| n | Programs Interested assign / unassign; enrolled locked | Stated | Card + lead full profile tab | Locked with tooltip | ✅ (lead full profile tab: enrolled rows show "Enrolled", no delete) |
| o | Majors Interested (major main, school beside) | Stated | Side panel card + lead full profile tab "Majors Interested" | "Major · School" row; add / remove with Undo | ✅ fixed the empty rows (the card listed ids instead of majors). Row = major (bold) · school, truncated with a tooltip; × removes with Undo; "Add major" opens the searchable majors list. Same data in the lead full profile tab |

Batch 4 also fixed (note h): the status dropdown options were coloured (a separate palette from the table) — options now use the same neutral tag as the table cell, for every single-choice field that has its own tag style.

## Batch 5 — Schedule Appointment (one dialog) (built 2 Dec, artifact 1796202149-3b6f)
| # | Note | Decided | Applies to | Done when | Now |
|---|---|---|---|---|---|
| p | Screening interview appointment: Online / On-site, title, description, date, time, timezone; Online: link + platform + interviewer (choose / add); On-site: location link | **Stated: Country + City on On-site only.** Interviewer flows from Saeed's screenshots. Assumed: Member tab = System Users; interviewer on Online only (as worded) | One dialog for the side panel screening interview AND the lead profile Add / Reschedule appointment | One dialog in the code; DS dropdowns; inline required marks; switching type keeps shared values; the card shows all fields | 🟣 the old lead-profile dialog (`#apd`/`#apl`, native select, "Address") was removed — `apptDlg` now opens the same `siDlg` with the appointment's values and saves back to the appointment list (title on the card, Online → Google Meet / Zoom + link + interviewer, On-site → "Country, City" + location link, Undo). On-site: Country + City (city list follows the country, from `COUNTRIES`) + Location link, all required. Timezone / Country / City use the shared dropdown (search above 5, tick on current). Required stars sit inline with the label. Errors under each field; switching Online ↔ On-site keeps title, description, date, time. Screening card shows "Place: City, Country" |

Batch 5 gaps: Date and Time stay the browser's date/time fields (as everywhere in the prototype — no DS date picker exists); the appointment card's "Visa Appointment" title was hard-coded — now shows the saved title.

## Batch 6 — Navigation, column orders, filter orders
| # | Note | Decided | Applies to | Done when | Now |
|---|---|---|---|---|---|
| a | Switch sub-pages from the page title | **Stated (corrected): one up/down icon marks the title as a dropdown** | Every page with sibling sub-pages | Title dropdown, tick on current, open + collapsed menu | 🟣 built (artifact 1796172991-b625), re-tested in batch 7 |
| ab | CE order: Tracker, Documents, Placements, Applications | Stated | Side menu + title dropdown | Order | ✅ |
| ac | SA order: Tracker, Documents, Schools applications, Applications | **Stated 2 Dec: Schools applications = its own page** | Side menu + title dropdown | Order + page | ✅ |
| b | CE Applications: Participant, Email, Number, Assigned to, Partner, Age, Stage, Applications Status, Applications Age, Notes, Labels, Enrolled Date | Assumed: Age = participant's age (from date of birth, editable); "Number" = the shared Phone Number cell | CE Applications | Exactly these + Actions | 🟣 exactly this order + Actions. Age = the shared Age field (DOB → years). Stage = stage tag. "Applications Age" = days since applied (sample, from the record — the column was "—" for every row). Nationality hidden by default (still in Table settings). Headers use Saeed's words: "Applications Status", "Applications Age" |
| x | Remove English Level, Lead Source, Screening Interview from the Tracker | Stated (CE Tracker) | CE Tracker | Gone there only | ✅ |
| u | CE Documents filter order | Assumed: first filter multi-select | CE Documents panel | Order | ✅ |
| v | CE Placements filter order | Assumed: Documents / Payment / Participant status removed | CE Placements panel | Order | ✅ |
| aa | CE Tracker filter order: Assignee, Stages, Partner, Sponsor, Placement Status, Label, Invoice, Visa status, Enrolled date, Reached at, Last update, then stage filters | Assumed: Ready to move / Documents / Payment / Participant status removed; picking stages shows those stages across the tabs; changing tab clears the stage filters | CE Tracker panel | Stages second; real step names | 🟣 exact order. Stages filter (multi): rows from the chosen stages, no tab highlighted; clicking a tab clears it (toast). Stage filters use the stage's real step names (Profile: Application form, Passport copy, Photo; Interview: Interview booked, Interview passed …) — Application form was missing, "Passports / Photos" fixed; switching stage clears them with a toast. Then Start / End date, Note created date, Number of notes, Note by |

## Batch 7 — Columns drawer, tooltip, phone, re-checks
| # | Note | Decided | Applies to | Done when | Now |
|---|---|---|---|---|---|
| ah | Save view after reorder / pin / rename; built-in columns renamable per view | **Stated 2 Dec: "fixed columns" = built-in system columns** | Columns drawer, every table | Rename on every built-in column; footer only after a change | 🟣 pencil on every built-in column (custom columns keep their own edit; Actions and the first column excluded). Renamed row shows "Original: <name>" under it + a reset-name button. Footer (Save view / Save to view / Save as new view) only after a change. Rename applies to this view only |
| i | 3 programs → 3-line tooltip | Assumed: all multi-value tooltips | Multi-value cells | One value per line | 🟣 every multi-choice cell (Programs, Labels, …) with more than one value: hovering anywhere on it shows all values, one per line; the tooltip component now keeps line breaks; "Enrolled in" / "Also in" tooltips list one per line too |
| j | Phone: delete and type the country code | Assumed: picker stays; flag follows | Phone cell editor (every phone cell) | Code typeable | 🟣 editor = flag button (opens the searchable list) + code field + number. Code field: delete and type (+ added by itself, max 4 digits), the flag follows a known code (e.g. +966 → 🇸🇦); an unknown code saves as typed without a flag; empty code → "Enter the country code". Pasting +… into the number still moves the code |
| h | Lead statuses have no colours | Stated | Cell, dropdown, filter, side panel, profile | Neutral everywhere | 🟣 all five checked: table cell, dropdown options, column filter, side panel tags, lead full profile status pipe (brand steps, no per-status colour) |
| t | Group-by title hidden on scroll | Assumed: empty group = `None` | Every table | Visible both ways | ✅ |

## Decisions that replace older lines in `ticlick-prototype-rules.md` (update after "اعتمد")
- Dropdown search only above 5 options (was always shown, 28 Nov).
- Document cells icon only (was tag only, 30 Nov).
- Screening Interviews column removed from the CE Tracker (was on both Trackers) — stays on the SA Tracker.
- Side panel Screening interview: full appointment + its own notes (was date only).
- Study Abroad: Schools applications is its own page (was one Applications tab, 29 Nov).
- Notes columns: one filter everywhere — note dates + number of notes.
- Sub-page switching: the page title is a dropdown, one up/down icon.
- Notes: Admin / Partner badge, partner notes read-only; notes cell carries a follow-up dot; Leads has no Follow-up Status column (filter only).
- Start / End date: one approval decision for the pair, pop-over with Reject / Approve, reason required.
- Placement: the admin assigns placements (→ Searching or selecting), the participant chooses 3 (→ Waiting approval), the admin approves one from the cell.
- Invoice: amount text + colour + `+` add payment.
- Side panel header: status / rank / stage are bordered tags with a chevron; three actions in one row for leads (Send message, Open full profile, Enroll).
- Appointments: one Schedule Appointment dialog everywhere (Online: platform + link + interviewer; On-site: Country + City + location link).
- CE Applications column order (b); CE Tracker filter order with a Stages filter (aa).
- Columns drawer: every built-in column can be renamed per view (shows the original name + reset).
- Multi-value tooltips: one value per line.
- Phone editor: typeable country code.

## State of the prototype
- Rolled back (decision 1): SA Tracker, SA Applications order / pin / Partner, SA Documents "Last update". Kept: Schools applications page.
- Backups in `/home/claude/ex/v2`: `index.bak_b1.html`, `index.bak_ddl.html`, `index.bak_b2.html`, `index.bak_b3.html`, `index.bak_b4.html`, `index.bak_b5.html`, `index.bak_b6.html`, `index.bak_b7.html` (before each batch).
- Artifact `ad5c0c09-d8d9-40f8-9674-e62532c1a189`, version 1796203499-5411 (batch 7 — all notes). Domain untouched (30 Nov).

## How each batch runs
1. Edit the shared component in the source; remove the duplicates the batch touches (done: `apptDlg` → `siDlg`; still to do: `trackPage` / `paxPage`, `DOC_CLS` / `DOC_PILL` / `DOC_ICO`).
2. Check every "Done when" line through the UI + one screenshot per state.
3. Publish with a per-note report; Saeed reviews before the next batch.

## Round 2 — 2 Dec (12:05), 8 notes on the 34-note build

| # | Note | Done |
|---|---|---|
| r1 | Phone: code and number looked like one field; an empty number could be saved | 🟣 code (flag + code) and number are two separate boxes; Enter with an empty number shows "Enter the phone number" and keeps the editor open; Esc cancels |
| r2 | Side panel status / rank dropdowns: alignment, no stroke | 🟣 no border; chevron centred on the pill; hover = light fill |
| r3 | Enroll: earlier behaviour was better | 🟣 back to its own full-width row with "· in N programs" |
| r4 | Copyable text: no underline / colour change on hover | 🟣 tooltip "Copy" only |
| r5 | Programs / Majors Interested cards: use the table behaviour, no Assign button, no × on tags | 🟣 the card is the table cell: click → same multi-select (search, Apply, Clear); all values wrap; one list shared with the Programs column. Enrolled programs can't be removed (kept + toast). Majors use a new field `majs` with the same editor |
| r6 | Screening interview card: full appointment; adding from the table cell opens the dialog | 🟣 the Screening Interviews cell and the card date open the Schedule Appointment dialog; the card shows type, time, link / place, interviewer. Sample data: leads with a date get a seeded appointment |
| r7 | Stage: done icon alignment | 🟣 (12:30, corrected) the ready tick sits right after the stage tag, 6px gap, same on every row (the right-edge version was rejected) |
| r8 | Placement column needs enhancements | 🟣 one compact cell: status pill + one line under it (dots per choice + "3 chosen · 2 pending · 1 rejected"). "Waiting approval" opens a review popover: the 3 placements (position, host · city) with Approve / Reject per pending one, Undo. Unassigned / Rejected open Assign. Labels from note w kept |
| r8b | (12:29) Placement cell: no captions | 🟣 Unassigned / Waiting approval / Rejected = tag only (Rejected replaces "Rejected (all were rejected)"); Approved = no tag, the placement itself ("City · Host") in green with a pin. Waiting approval tag still opens the review popover; Unassigned / Rejected still open Assign. Searching or selecting unchanged. Supersedes note w labels |
| r8c | (12:30) "Searching or selecting" → one word, tag only | 🟣 renamed "Selecting" everywhere (cell, filter panel, column filter, assign result); no line under the tag |

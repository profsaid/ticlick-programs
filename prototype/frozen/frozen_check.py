#!/usr/bin/env python3
"""Ticlick prototype — frozen components guard.

Usage:
  python3 prototype/frozen/frozen_check.py prototype/index.html            # check against the lock
  python3 prototype/frozen/frozen_check.py prototype/index.html --write    # (re)write the lock — only after Saeed says "فك التثبيت" / approves a new version

The lock (frozen-lock.json) holds a sha256 for every frozen code block of the
Table and Side Profile components, as they are in the stable version.
A block = one top-level JS declaration (from its line to the line before the
next top-level declaration) or one CSS line whose selector belongs to the
component. Exit code 1 = a frozen block changed, was removed, or is missing.
"""
import hashlib, json, re, sys, pathlib

HERE = pathlib.Path(__file__).resolve().parent
LOCK = HERE / "frozen-lock.json"

COMPONENTS = {
    "table": {
        "js": [
            # toolbar, bulk bar, column header helpers
            "toolbar", "colIco", "calcVal", "bulkBar", "ROW_AFTER", "cellText", "colFCount",
            "colFilterRows", "colFilterRows0", "colFBtn",
            # filters (panel, column filters, date / notes filters, chips)
            "FS_COMMON", "FSPEC", "RT_LIST", "FSPEC_MANUAL", "SKIP_F", "autoSpec", "ensureSpec",
            "xfOn", "xfFields", "xfCount", "xfClear", "xfRows", "colDatePop", "filterFields",
            "ncField", "filterFields1", "filterFields0", "NOTE_F", "nfOn", "nfRows", "filterBody",
            "filterChips", "filterCount", "filterClear", "ffAfter", "ffSearch", "filterWire",
            "FEXP", "FCOL", "filterFoot", "fHead", "filterPanel", "filterModal", "colFiltPop",
            # body, pins, copy, export, notes column
            "pinLayout", "copyText", "cpBtn", "cpTxt", "VIS", "exportCsv", "DVC", "noteColSpec",
            "NC_OPS", "ncSeg", "ncLab", "ncMatch", "ncOpts", "ncLabel", "tableHtml", "applyRows",
            "actions", "nameCell", "fitList", "fitLists", "lblPill",
            # editable cells (fc*)
            "FC_ICO", "fcIcon", "FC_LOCK", "FC_PEN", "FC_FLAG", "FC_CODES", "FC_PILL", "fcPill",
            "FC_DEF", "fcPrt", "fcOpts", "fcFld", "fcGet", "fcPut", "phParse", "fcSeed", "fcL",
            "fcell", "fcFmtDate", "fcAge", "fcView", "t12", "fc", "FCE", "fcClose", "fcOut",
            "fcSet", "fcNext", "fcOpen",
            # shared cell renderers
            "tRows", "dashC", "plusC", "asgC", "prtC", "txtC", "mnNotes", "mnProxy", "mnC",
            "fuDotOf", "noteC", "lblAdd", "rowLabels", "lblC", "stgC", "ccC", "flagsC", "cntC",
            "stC", "nmC", "schC", "appRing", "appCell", "plCell", "plPop", "invCell", "dateCell",
            "pdCell", "datePop", "docCell",
            # frame: toolbar row, pager, empty, columns drawer, saved views, scroll shadows
            "tbar", "pager", "emptyT", "table", "colSettings", "saveViews", "snapView",
            "applyView", "resetView", "viewsPop", "vForm", "viewEdit", "tblShadows",
        ],
        "css": [r"\.tbl\b", r"\.tbl-", r"\.fc\b", r"\.fc-", r"\.col-drawer", r"\.pager", r"\.bulk"],
    },
    "side_profile": {
        "js": [
            "pvList", "pvRec", "pvLeadOf", "pvGroup", "pvTabs", "pvBody2", "asgAv", "pvF",
            "pvSec", "PVC", "siCard", "pvCard", "PV_X", "pvOrd", "pvHtml", "pvMark", "pvDnD",
            "pvRender", "PV_TAB",
        ],
        "css": [r"\.pv-", r"pv-on", r"pv-shown", r"@keyframes pv"],
    },
}

DECL = re.compile(r"^(?:async\s+)?(?:function\s+([A-Za-z_$][\w$]*)\s*\(|(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=)")


def sha(s):
    return hashlib.sha256(s.encode("utf-8")).hexdigest()


def blocks(text):
    lines = text.split("\n")
    # main stylesheet = first <style> … </style>; main script = after it
    s0 = next(i for i, l in enumerate(lines) if l.strip().startswith("<style"))
    s1 = next(i for i, l in enumerate(lines) if i > s0 and l.strip().startswith("</style>"))
    css = lines[s0 + 1 : s1]
    decls = []
    for i, l in enumerate(lines):
        if i <= s1:
            continue
        m = DECL.match(l)
        if m:
            decls.append((i, m.group(1) or m.group(2)))
    js = {}
    seen = {}
    for n, (i, name) in enumerate(decls):
        end = decls[n + 1][0] if n + 1 < len(decls) else len(lines)
        seen[name] = seen.get(name, 0) + 1
        key = name if seen[name] == 1 else f"{name}#{seen[name]}"
        js[key] = "\n".join(lines[i:end])
    return css, js


def collect(text):
    css, js = blocks(text)
    out = {}
    for comp, spec in COMPONENTS.items():
        d = {"js": {}, "css": {}}
        for name in spec["js"]:
            d["js"][name] = sha(js[name]) if name in js else None
        pats = [re.compile(p) for p in spec["css"]]
        for line in css:
            sel = line.strip().split("{", 1)[0]
            if sel and any(p.search(sel) for p in pats):
                d["css"][sha(line.strip())] = line.strip()[:120]
        out[comp] = d
    return out


VERSION = "v1.2.0"


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(2)
    text = pathlib.Path(sys.argv[1]).read_text(encoding="utf-8")
    cur = collect(text)
    if "--write" in sys.argv:
        lock = {
            "version": VERSION,
            "source_sha256": sha(text),
            "components": {c: {"js": v["js"], "css": sorted(v["css"].keys())} for c, v in cur.items()},
            "css_preview": {c: v["css"] for c, v in cur.items()},
        }
        missing = [f"{c}:{n}" for c, v in cur.items() for n, h in v["js"].items() if h is None]
        if missing:
            print("Not found in the source:", ", ".join(missing))
            sys.exit(1)
        LOCK.write_text(json.dumps(lock, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
        n = sum(len(v["js"]) + len(v["css"]) for v in cur.values())
        print(f"Lock written: {n} blocks ({LOCK.name})")
        return
    lock = json.loads(LOCK.read_text(encoding="utf-8"))
    bad = []
    for comp, spec in lock["components"].items():
        for name, h in spec["js"].items():
            now = cur[comp]["js"].get(name)
            if now is None:
                bad.append(f"[{comp}] JS {name}: missing")
            elif now != h:
                bad.append(f"[{comp}] JS {name}: changed")
        locked_css = set(spec["css"])
        now_css = set(cur[comp]["css"].keys())
        for h in sorted(locked_css - now_css):
            bad.append(f"[{comp}] CSS changed/removed: {lock['css_preview'][comp].get(h, h)}")
        for h in sorted(now_css - locked_css):
            bad.append(f"[{comp}] CSS added: {cur[comp]['css'][h]}")
    if bad:
        print(f"FROZEN {lock['version']} — {len(bad)} change(s) in frozen components. Stop and ask Saeed:")
        print("\n".join(" - " + b for b in bad))
        sys.exit(1)
    print(f"OK — Table and Side Profile match frozen {lock['version']}.")


if __name__ == "__main__":
    main()

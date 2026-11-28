#!/usr/bin/env python3
"""Validate the academic-skills finder: ranks, mirror, generated pages and links.

    python tests/validate_academic_skills.py               run every check
    python tests/validate_academic_skills.py --self-test   prove that the rank checks can fail

tests/validate_content.py runs this too, so it is part of CI. The search and
Markdown tests (tests/academic_skills.test.mjs) run when Node is installed.
"""

from __future__ import annotations

import copy
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "claude-code-encyclopedia" / "academic-skills"
LIB = BASE / "library"
KB = 1024
BUDGETS = {
    "index.html": 48 * KB, "assets/app.js": 48 * KB, "assets/core.js": 28 * KB, "assets/markdown.js": 16 * KB,
    "assets/ui.js": 14 * KB, "assets/venue.js": 2 * KB, "assets/boot.js": 1 * KB, "assets/finder.css": 40 * KB,
    "data/index.json": 320 * KB, "data/encyclopedia.json": 40 * KB, "data/venues.json": 90 * KB,
}
VENUE_PAGE = 24 * KB


def rank_errors(data: dict) -> list[str]:
    """Compare venues.json with the rank each pack README states, and with by-rank."""
    errors = []
    by_rank = (LIB / "packs" / "by-rank" / "README.md").read_text(encoding="utf-8")
    sections = {m.group(1): set(re.findall(r"^\| [^|]+ \| \[([a-z0-9-]+)\]", m.group(2), re.M))
                for m in re.finditer(r"^## (A\*|A)\n(.*?)(?=^## |\Z)", by_rank, re.S | re.M)}
    for venue in data["venues"]:
        vid, core, ccf = venue["id"], venue["core"], venue["ccf"]
        text = (LIB / "packs" / vid / "README.md").read_text(encoding="utf-8")
        line = re.search(r"^CORE 2026 rank: (?:`([^`]+)`|unranked|not A\*)", text, re.M)
        stated = line.group(1) if line else None
        if stated != core.get("rank"):
            errors.append(f"{vid}: pack README says {stated}, venues.json says {core.get('rank')}")
        for rank, members in sections.items():
            if (vid in members) != (core.get("rank") == rank):
                errors.append(f"{vid}: by-rank and venues.json disagree about {rank}")
        if core.get("rank"):
            if core["status"] != "ranked" or core["history"].get("ICORE2026") != core["rank"]:
                errors.append(f"{vid}: rank and ICORE2026 history disagree")
        elif not core.get("why"):
            errors.append(f"{vid}: an unranked venue has to say why")
        if ccf.get("rank") and (ccf["rank"] not in "ABC" or not isinstance(ccf.get("page"), int)):
            errors.append(f"{vid}: a CCF class needs A, B or C and the page it was read from")
        if not re.match(r"^https?://", venue.get("call") or ""):
            errors.append(f"{vid}: call is not a web address")
        elif venue["call"] not in text:
            errors.append(f"{vid}: call address is not the one in the pack README")
    counts = [v["core"].get("rank") for v in data["venues"]]
    if counts.count("A*") != 62 or counts.count("A") != 11:
        errors.append(f"expected 62 A* and 11 A, found {counts.count('A*')} and {counts.count('A')}")
    names = [n.lower() for v in data["venues"] for n in [v["id"], *({v["name"]} - {v["id"]})]]
    ids = [v["id"] for v in data["venues"]]
    if len(ids) != len(set(ids)) or len(data["venues"]) != 82 or not names:
        errors.append("venue ids must be unique, one per pack")
    areas = {a["id"] for a in data["areas"]}
    errors += [f"{v['id']}: unknown area {v['area']}" for v in data["venues"] if v["area"] not in areas]
    return errors


def page_errors() -> list[str]:
    errors = []
    pages = [BASE / "index.html", *sorted(BASE.glob("venues/*/index.html"))]
    for page in pages:
        name = page.relative_to(ROOT)
        text = page.read_text(encoding="utf-8")
        if len(re.findall(r"<h1[ >]", text)) != 1:
            errors.append(f"{name}: needs exactly one h1")
        if re.search(r"<script(?![^>]*(?:src=|type=\"application/))", text):
            errors.append(f"{name}: inline script is blocked by the page's own policy")
        if "script-src 'self';" not in text:
            errors.append(f"{name}: content policy must not allow inline scripts")
        ids = re.findall(r'\sid="([^"]+)"', text)
        errors += [f"{name}: duplicate id {i}" for i in {i for i in ids if ids.count(i) > 1}]
        for href in re.findall(r'(?:href|src)="([^"]+)"', text):
            parts = urlsplit(href.replace("&amp;", "&"))
            if parts.scheme or parts.netloc or not parts.path:
                continue
            target = (page.parent / unquote(parts.path)).resolve()
            if parts.path.endswith("/"):
                target = target / "index.html"
            if not target.is_file():
                errors.append(f"{name}: broken link {href}")
        for block in re.findall(r'<script type="application/(?:ld\+)?json"[^>]*>(.*?)</script>', text, re.S):
            json.loads(block)
        if page != pages[0] and page.stat().st_size > VENUE_PAGE:
            errors.append(f"{name}: {page.stat().st_size // KB} KB is over the {VENUE_PAGE // KB} KB budget")
    for relative, limit in BUDGETS.items():
        size = (BASE / relative).stat().st_size
        if size > limit:
            errors.append(f"{relative}: {size // KB} KB is over the {limit // KB} KB budget")
    return errors


def site_errors() -> list[str]:
    errors = []
    encyclopedia = (ROOT / "claude-code-encyclopedia" / "index.html").read_text(encoding="utf-8")
    if "ayanzadeh.com/skills/" in encyclopedia:
        errors.append("the encyclopedia still links to /skills/, which was removed from the site")
    if 'href="academic-skills/"' not in encyclopedia or "academic-skills/data/encyclopedia.json" not in encyclopedia:
        errors.append("the encyclopedia must link to the finder and load its venue list")
    sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    locs = re.findall(r"<loc>(.*?)</loc>", sitemap)
    if len(locs) != len(set(locs)):
        errors.append("sitemap.xml lists an address twice")
    for page in BASE.glob("venues/*/index.html"):
        if f"/claude-code-encyclopedia/academic-skills/venues/{page.parent.name}/" not in sitemap:
            errors.append(f"sitemap.xml is missing {page.parent.name}")
    return errors


def generated_errors() -> list[str]:
    run = subprocess.run([sys.executable, str(ROOT / "scripts" / "build_academic_skills.py"), "--check"],
                         capture_output=True, text=True)
    return [] if run.returncode == 0 else [(run.stdout + run.stderr).strip()]


def node_errors() -> list[str]:
    node = shutil.which("node")
    if not node:
        print("academic skills: Node is not installed, search tests skipped")
        return []
    major = int(re.match(r"v(\d+)", subprocess.run([node, "--version"], capture_output=True, text=True).stdout).group(1))
    if major < 20:
        print(f"academic skills: Node {major} is too old, search tests skipped")
        return []
    run = subprocess.run([node, "--test", str(ROOT / "tests" / "academic_skills.test.mjs")], capture_output=True, text=True)
    return [] if run.returncode == 0 else [run.stdout[-4000:] + run.stderr[-1000:]]


def load() -> dict:
    return json.loads((BASE / "data" / "venues.json").read_text(encoding="utf-8"))


def run() -> list[str]:
    return rank_errors(load()) + generated_errors() + page_errors() + site_errors() + node_errors()


def self_test() -> list[str]:
    """Break one thing at a time. Each break has to be reported."""
    def at(data, vid):
        return next(v for v in data["venues"] if v["id"] == vid)

    breaks = {
        "A* turned into A": lambda d: at(d, "cvpr")["core"].update(rank="A"),
        "A turned into A*": lambda d: at(d, "wacv")["core"].update(rank="A*"),
        "rank invented for an unranked venue": lambda d: at(d, "corl")["core"].update(rank="A"),
        "rank invented for CHI accessibility": lambda d: at(d, "chi-access")["core"].update(rank="A*"),
        "history contradicts the rank": lambda d: at(d, "hri")["core"]["history"].update(ICORE2026="A"),
        "no reason for a missing rank": lambda d: at(d, "rss")["core"].pop("why"),
        "CCF class without a page": lambda d: at(d, "iclr")["ccf"].pop("page"),
        "unknown CCF class": lambda d: at(d, "iclr")["ccf"].update(rank="S"),
        "unknown area": lambda d: at(d, "acl").update(area="poetry"),
        "call address changed": lambda d: at(d, "acl").update(call="https://example.org/"),
        "venue dropped": lambda d: d["venues"].pop(),
    }
    missed = []
    for label, break_it in breaks.items():
        data = copy.deepcopy(load())
        break_it(data)
        if not rank_errors(data):
            missed.append(f"not caught: {label}")
    if rank_errors(load()):
        missed.append("the real data does not pass")
    return missed


def main() -> int:
    problems = self_test() if "--self-test" in sys.argv[1:] else run()
    for problem in problems:
        print(problem)
    label = "academic skills self-test" if "--self-test" in sys.argv[1:] else "academic skills"
    print(f"{label}: {'FAIL' if problems else 'PASS'}")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())

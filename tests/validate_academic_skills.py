#!/usr/bin/env python3
"""Validate the academic-skills finder: ranks, mirror, generated pages and links.

    python tests/validate_academic_skills.py               run every check
    python tests/validate_academic_skills.py --self-test   prove that the checks can fail

tests/validate_content.py runs both, so they are part of CI. CORE and CCF values are
compared with tests/fixtures/academic_venues.tsv, where they were read again from the
CORE exports and the CCF PDF. Names, fields and types there are frozen copies. The search and
Markdown tests (tests/academic_skills.test.mjs) run when Node is installed.
"""

from __future__ import annotations

import copy
import importlib.util
import json
import re
import shutil
import subprocess
import sys
import xml.etree.ElementTree as ElementTree
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "claude-code-encyclopedia" / "academic-skills"
LIB = BASE / "library"
URL = "https://www.ayanzadeh.com/claude-code-encyclopedia/academic-skills/"
CSP = ("default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline' "
       "https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://raw.githubusercontent.com; "
       "form-action 'self'; frame-src 'none'")
EDITIONS = ["CORE2018", "CORE2020", "CORE2021", "CORE2023", "ICORE2026"]
KB = 1024
BUDGETS = {
    "index.html": 48 * KB, "assets/app.js": 48 * KB, "assets/core.js": 36 * KB, "assets/markdown.js": 16 * KB,
    "assets/ui.js": 14 * KB, "assets/venue.js": 2 * KB, "assets/boot.js": 1 * KB, "assets/finder.css": 40 * KB,
    "assets/load.js": 2 * KB, "assets/deadlines.js": 10 * KB, "data/deadlines.json": 128 * KB, "data/index.json": 48 * KB, "data/encyclopedia.json": 40 * KB, "data/venues.json": 160 * KB, "data/stages.json": 12 * KB,
    "data/SOURCE.json": 1 * KB,
}
VENUE_PAGE = 24 * KB
# The venues and skills come in parts. About 430 venues fit; past that the finder needs something better than loading all.
PART = 160 * KB
MAX_PARTS = 10
JUNK = {".DS_Store", "Thumbs.db"}
# Read on 2026-11-29: answers 200, but shows an online-gambling site.
LOST_HOSTS = {"socg.org"}


def read_index() -> dict:
    """The index as the finder sees it: the head with the parts put back."""
    data = BASE / "data"
    head = json.loads((data / "index.json").read_text(encoding="utf-8"))
    parts = [json.loads((data / f"index-{n}.json").read_text(encoding="utf-8")) for n in range(1, head["parts"] + 1)]
    return {**head, "venues": [v for p in parts for v in p["venues"]], "skills": [r for p in parts for r in p["skills"]],
            "partIds": [p["id"] for p in parts]}


def fixture() -> dict[str, dict]:
    rows = {}
    for line in (ROOT / "tests" / "fixtures" / "academic_venues.tsv").read_text(encoding="utf-8").splitlines():
        if line.startswith("#") or line.startswith("id\t") or not line:
            continue
        vid, name, area, kind, *history, ccf, page, length = line.split("\t")
        rows[vid] = {"name": name, "area": area, "kind": kind, "history": history, "ccf": ccf, "page": page, "length": length,
                     "core": history[4] if history[4] in ("A*", "A") else ""}
    return rows


# ── Data ───────────────────────────────────────────────────────────────────

def rank_errors(data: dict) -> list[str]:
    """Compare venues.json with the fixture, with the rank each pack README states, and with by-rank."""
    errors, want = [], fixture()
    by_rank = (LIB / "packs" / "by-rank" / "README.md").read_text(encoding="utf-8")
    sections = {m.group(1): set(re.findall(r"^\| [^|]+ \| \[([a-z0-9-]+)\]", m.group(2), re.M))
                for m in re.finditer(r"^## (A\*|A)\n(.*?)(?=^## |\Z)", by_rank, re.S | re.M)}
    ids = [v["id"] for v in data["venues"]]
    if sorted(ids) != sorted(want):
        return [f"venues.json and the fixture list different venues: {sorted(set(ids) ^ set(want))}"]
    for venue in data["venues"]:
        vid, core, ccf, expect = venue["id"], venue["core"], venue["ccf"], want[venue["id"]]
        for key in ("name", "area", "kind"):
            if venue[key] != expect[key]:
                errors.append(f"{vid}: {key} is {venue[key]!r}, the fixture says {expect[key]!r}")
        if (core.get("rank") or "") != expect["core"]:
            errors.append(f"{vid}: CORE rank {core.get('rank')}, the fixture says {expect['core'] or 'none'}")
        history = [(core.get("history") or {}).get(e, "-") for e in EDITIONS]
        if [h.lower() for h in history] != [h.lower() for h in expect["history"]]:
            errors.append(f"{vid}: CORE history {history}, the fixture says {expect['history']}")
        if (ccf.get("rank") or "-") != expect["ccf"] or str(ccf.get("page") or "-") != expect["page"]:
            errors.append(f"{vid}: CCF {ccf.get('rank')} page {ccf.get('page')}, the fixture says {expect['ccf']} page {expect['page']}")
        text = (LIB / "packs" / vid / "README.md").read_text(encoding="utf-8")
        line = re.search(r"^CORE 2026 rank: (?:`([^`]+)`|unranked|not A\*)", text, re.M)
        stated = line.group(1) if line else None
        if stated != core.get("rank"):
            errors.append(f"{vid}: pack README says {stated}, venues.json says {core.get('rank')}")
        for rank, members in sections.items():
            if (vid in members) != (core.get("rank") == rank):
                errors.append(f"{vid}: by-rank and venues.json disagree about {rank}")
        if core.get("rank"):
            if core["status"] != "ranked":
                errors.append(f"{vid}: a ranked venue needs status ranked")
        elif not core.get("why"):
            errors.append(f"{vid}: an unranked venue has to say why")
        for key in ("call", "site"):
            if key in venue and not re.match(r"^https?://[^\s\"'<>]+$", venue[key]):
                errors.append(f"{vid}: {key} is not a web address")
        host = re.sub(r"^www\.", "", urlsplit(venue.get("site") or venue["call"]).hostname or "")
        if host in LOST_HOSTS or (venue["call"] and re.sub(r"^www\.", "", urlsplit(venue["call"]).hostname) in LOST_HOSTS and venue.get("lostHost") not in LOST_HOSTS):
            errors.append(f"{vid}: the link goes to, or does not warn about, a domain the conference lost")
        if venue.get("call") not in text:
            errors.append(f"{vid}: call address is not the one in the pack README")
    for path in LIB.rglob("*.md"):
        if any(host in path.read_text(encoding="utf-8") for host in LOST_HOSTS):
            errors.append(f"{path.relative_to(LIB)}: names a domain the conference lost")
    areas = {a["id"] for a in data["areas"]}
    errors += [f"{v['id']}: unknown area {v['area']}" for v in data["venues"] if v["area"] not in areas]
    return errors


# ── Pages ──────────────────────────────────────────────────────────────────

class Page(HTMLParser):
    """Everything the checks need, whatever the quoting or letter case in the source."""
    def __init__(self, text: str):
        super().__init__(convert_charrefs=True)
        self.tags: list[tuple[str, dict]] = []
        self.texts: dict[int, str] = {}
        self.scripts: list[tuple[dict, str]] = []
        self.inside: list[int] = []
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, {k: v or "" for k, v in attrs}))
        n = len(self.tags) - 1
        self.texts[n] = ""
        if tag not in ("meta", "link", "input", "img", "br", "hr", "path", "circle", "rect"):
            self.inside.append(n)

    def handle_endtag(self, tag):
        while self.inside:
            n = self.inside.pop()
            if self.tags[n][0] == tag:
                if tag == "script":
                    self.scripts.append((self.tags[n][1], self.texts[n]))
                break

    def handle_data(self, data):
        for n in self.inside:
            self.texts[n] += data

    def find(self, tag: str, **attrs) -> list[tuple[dict, str]]:
        return [(a, self.texts[n]) for n, (t, a) in enumerate(self.tags)
                if t == tag and all(v in a.get(k.rstrip("_"), "").split() if k == "class_" else a.get(k) == v for k, v in attrs.items())]


def markup_errors(name: str, text: str, skill_keys: set[str], venue_ids: set[str], folder: Path) -> list[str]:
    errors, page = [], Page(text)
    if len(page.find("h1")) != 1:
        errors.append(f"{name}: needs exactly one h1")
    for attrs, _ in page.scripts:
        kind = attrs.get("type", "")
        data = kind in ("application/json", "application/ld+json")
        if not data and not (attrs.get("src", "").endswith(".js") and kind in ("", "module")):
            errors.append(f"{name}: inline or unknown script {attrs}")
    for tag, attrs in page.tags:
        handlers = [k for k in attrs if k.startswith("on")]
        if handlers:
            errors.append(f"{name}: <{tag}> has {handlers}")
        if tag in ("iframe", "object", "embed", "base"):
            errors.append(f"{name}: <{tag}> is not allowed")
    policy = [a["content"] for a, _ in page.find("meta") if a.get("http-equiv", "").lower() == "content-security-policy"]
    if policy != [CSP]:
        errors.append(f"{name}: the content policy differs from the expected one")
    ids = [a["id"] for _, a in page.tags if a.get("id")]
    errors += [f"{name}: duplicate id {i}" for i in {i for i in ids if ids.count(i) > 1}]
    for tag, attrs in page.tags:
        for key in ("href", "src"):
            if key not in attrs:
                continue
            parts = urlsplit(attrs[key])
            if parts.scheme not in ("", "http", "https"):
                errors.append(f"{name}: {attrs[key]} is not a web address")
            if re.sub(r"^www\.", "", parts.hostname or "") in LOST_HOSTS:
                errors.append(f"{name}: links to {parts.hostname}, which the conference lost")
            if parts.scheme or parts.netloc:
                continue
            query = parse_qs(parts.query)
            for skill in query.get("skill", []):
                if skill not in skill_keys:
                    errors.append(f"{name}: no skill or file {skill}")
            for venue in query.get("venue", []):
                if venue not in venue_ids:
                    errors.append(f"{name}: no venue {venue}")
            if not parts.path:
                continue
            target = (folder / unquote(parts.path)).resolve()
            if parts.path.endswith("/"):
                target /= "index.html"
            if not target.is_file():
                errors.append(f"{name}: broken link {attrs[key]}")
        if attrs.get("data-skill") and attrs["data-skill"] not in skill_keys:
            errors.append(f"{name}: no skill or file {attrs['data-skill']}")
    for attrs, body in page.scripts:
        if attrs.get("type", "").endswith("json"):
            try:
                json.loads(body)
            except ValueError:
                errors.append(f"{name}: broken JSON in {attrs}")
    return errors


def keys(index: dict) -> tuple[set[str], set[str]]:
    """What ?skill= and ?venue= accept."""
    skills = {r[0] if len(r) < 7 or not r[6] else r[5] for r in index["skills"]} | {f for f in index["files"] if f.endswith(".md")}
    return skills, {v["id"] for v in index["venues"]}


def venue_page_errors(vid: str, text: str, index: dict) -> list[str]:
    want, page, errors = fixture()[vid], Page(text), []
    venue = next(v for v in index["venues"] if v["id"] == vid)
    position = [v["id"] for v in index["venues"]].index(vid)
    rows = [r for r in index["skills"] if r[1] == position and (len(r) < 7 or not r[6])]

    def check(label, got, expected):
        if got != expected:
            errors.append(f"venues/{vid}: {label} is {got!r}, expected {expected!r}")

    check("title", page.find("title")[0][1].split(" | ")[0].split(", CCF")[0],
          f'{want["name"]} skills: ' + (f'CORE {want["core"]}' if want["core"] else venue["core"]["short"]))
    check("h1", page.find("h1")[0][1], want["name"])
    check("canonical", page.find("link", rel="canonical")[0][0]["href"], f"{URL}venues/{vid}/")
    tags = [text for a, text in page.find("span") if "tag" in a.get("class", "").split()]
    check("CORE badge", tags[0], f'CORE {want["core"]}' if want["core"] else venue["core"]["short"])
    check("CCF badge", tags[1], f'CCF {want["ccf"]}' if want["ccf"] != "-" else "Not in CCF")
    check("new A* badge", "New A* in 2026" in tags, want["history"][4] == "A*" and want["history"][3] != "A*")
    if want["ccf"] != "-" and f'Class {want["ccf"]} in the CCF list' not in text:
        errors.append(f"venues/{vid}: the CCF sentence is missing or wrong")
    if want["core"] and f'Ranked {want["core"]} in ICORE 2026' not in text:
        errors.append(f"venues/{vid}: the CORE sentence is missing or wrong")
    strip = page.find("ol", class_="hist")
    if want["core"]:
        short = {"b (needs review)": "B?", "journal published": "Jnl", "unranked": "Unr.", "national: usa": "Nat.", "-": "–"}
        cells = re.findall(r"<li[^>]*><b[^>]*>(.*?)</b>", text)
        check("history", cells, [short.get(h.lower(), h) for h in want["history"]])
        if not strip:
            errors.append(f"venues/{vid}: no history strip")
    links = [a["data-skill"] for a, _ in page.find("a") if a.get("data-skill") and not a["data-skill"].startswith("packs/")]
    check("skills listed", sorted(links), sorted(r[0] for r in rows))
    hrefs = {a["data-skill"]: a["href"] for a, _ in page.find("a") if a.get("data-skill")}
    for r in rows:
        check(f"link of {r[0]}", hrefs.get(r[0]), f"../../library/packs/{vid}/skills/{r[0]}/SKILL.md")
    check("README link", hrefs.get(f"packs/{vid}/README.md"), f"../../library/packs/{vid}/README.md")
    pack = json.loads(next(body for a, body in page.scripts if a.get("id") == "pack"))
    check("install list", pack, [{"name": r[0], "path": f"packs/{vid}/skills/{r[0]}", "sources": True} for r in rows])
    folder = [a["href"] for a, t in page.find("a") if t == "Folder"]
    check("folder link", folder, [f"../../?view=folders&venue={vid}"])
    peers = sorted(a["href"].split("/")[1] for a, _ in page.find("a", class_="chip"))
    check("peers", peers, sorted(v for v, row in fixture().items() if row["area"] == want["area"] and v != vid))
    if not any(a.get("src") == "../../assets/venue.js" and a.get("type") == "module" for a, _ in page.scripts):
        errors.append(f"venues/{vid}: venue.js is not loaded")
    return errors


def part_errors(index: dict, sizes: dict[str, int], finder: str) -> list[str]:
    names = [f"index-{n}.json" for n in range(1, index["parts"] + 1)]
    errors = [f"data/{name}: {size // KB} KB is over the {PART // KB} KB budget" for name, size in sizes.items() if size > PART]
    if set(sizes) != set(names):
        errors.append(f"data/index.json lists {len(names)} parts, the folder has {sorted(sizes)}")
    if len(names) > MAX_PARTS:
        errors.append(f"{len(names)} index parts, at most {MAX_PARTS} may be loaded")
    if set(index["partIds"]) != {index["id"]}:
        errors.append("the index and its parts are from different builds")
    # The parts are left out on purpose: preloading them held back the first paint on a slow line.
    if re.findall(r'<link rel="preload" as="fetch" crossorigin href="([^"]+)">', finder) != ["data/index.json"]:
        errors.append("index.html should preload data/index.json and no other data")
    return errors


def growth_errors(index: dict, venues: int = 430) -> list[str]:
    """Cut an index the size of every CORE A*, A and B conference, and check that it still loads within the budgets."""
    sys.path.insert(0, str(ROOT / "scripts"))
    import build_academic_skills as build
    times = -(-venues // len(index["venues"]))
    whole = {k: v for k, v in index.items() if k not in ("id", "parts", "partIds")}
    whole["venues"] = (index["venues"] * times)[:venues]
    per_copy = [[r[0], r[1] + copy_at * len(index["venues"]), *r[2:]] for copy_at in range(times) for r in index["skills"] if r[1] >= 0]
    whole["skills"] = [r for r in per_copy if r[1] < venues] + [r for r in index["skills"] if r[1] < 0]
    whole["files"] = index["files"] * times
    head, parts = build.split(whole)
    sizes = [len(build.dump(p).encode()) for p in parts]
    errors = []
    if [v for p in parts for v in p["venues"]] != whole["venues"] or [r for p in parts for r in p["skills"]] != whole["skills"]:
        errors.append(f"{venues} venues: the parts do not add up")
    if len(build.dump(head).encode()) > BUDGETS["data/index.json"] or max(sizes) > PART or len(parts) > MAX_PARTS:
        errors.append(f"{venues} venues: {len(parts)} parts, the largest {max(sizes)} bytes, the head {len(build.dump(head).encode())}")
    return errors


def page_errors() -> list[str]:
    index = read_index()
    skill_keys, venue_ids = keys(index)
    errors = []
    finder = (BASE / "index.html").read_text(encoding="utf-8")
    errors += markup_errors("index.html", finder, skill_keys, venue_ids, BASE)
    page, want = Page(finder), fixture()
    tiles = {a["data-v"]: (a["data-core"], a["aria-label"], t) for a, t in page.find("a") if a.get("data-v")}
    for vid, row in want.items():
        core, label, text = tiles.get(vid, ("", "", ""))
        mark, ccf = row["core"] or "–", row["ccf"] if row["ccf"] != "-" else "–"
        if core != (row["core"] or "other") or not text.startswith(mark + ccf) or not label.startswith(row["name"] + ","):
            errors.append(f"index.html: the tile of {vid} is wrong: {core!r} {text!r} {label!r}")
        if (f"CCF {row['ccf']}" in label) != (row["ccf"] != "-") or (f"CORE {row['core']}," in label) != bool(row["core"]):
            errors.append(f"index.html: the label of {vid} is wrong: {label!r}")
    if set(tiles) != set(want):
        errors.append("index.html: the table and the venue list differ")
    packs = sum(1 for r in index["skills"] if len(r) < 7 or not r[6])
    lead = page.find("p", class_="lead")[0][1]
    for number in (f"{packs:,} agent skills in {len(want)} venue packs", "(62)", "with 44 more ranked A"):
        if number not in lead:
            errors.append(f"index.html: the lead should say {number!r}")
    for vid in want:
        path = BASE / "venues" / vid / "index.html"
        if not path.is_file():
            errors.append(f"venues/{vid}/index.html is missing")
            continue
        text = path.read_text(encoding="utf-8")
        errors += markup_errors(f"venues/{vid}", text, skill_keys, venue_ids, path.parent)
        errors += venue_page_errors(vid, text, index)
        if len(text.encode()) > VENUE_PAGE:
            errors.append(f"venues/{vid}: {len(text.encode()) // KB} KB is over the {VENUE_PAGE // KB} KB budget")
    for relative, limit in BUDGETS.items():
        size = (BASE / relative).stat().st_size
        if size > limit:
            errors.append(f"{relative}: {size // KB} KB is over the {limit // KB} KB budget")
    errors += part_errors(index, {p.name: p.stat().st_size for p in (BASE / "data").glob("index-*.json")}, finder)
    # Nothing else may sit next to the generated files.
    expected = {BASE / p for p in BUDGETS} | {BASE / "data" / f"index-{n}.json" for n in range(1, index["parts"] + 1)} | {BASE / "venues" / vid / "index.html" for vid in want}
    for path in BASE.rglob("*"):
        if LIB in path.parents or path == LIB or path.name in JUNK:
            continue
        if path.is_file() and path not in expected:
            errors.append(f"unexpected file {path.relative_to(ROOT)}")
        if path.is_dir() and path.parent == BASE / "venues" and path.name not in want:
            errors.append(f"unexpected folder {path.relative_to(ROOT)}")
    return errors


def site_errors() -> list[str]:
    errors = []
    encyclopedia = (ROOT / "claude-code-encyclopedia" / "index.html").read_text(encoding="utf-8")
    if "ayanzadeh.com/skills/" in encyclopedia:
        errors.append("the encyclopedia still links to /skills/, which was removed from the site")
    for needed in ('href="academic-skills/"', 'fetch("academic-skills/data/encyclopedia.json")', '+ "venues/" + attr(v.id) + "/"', '"?venue=" + attr(v.id)',
                   '"?area=" + attr(a.id)', '"?skill=" + attr(k.path)'):
        if needed not in encyclopedia:
            errors.append(f"the encyclopedia has lost {needed}")
    if not re.search(r"^loadSkills\(\);", encyclopedia, re.M):
        errors.append("the encyclopedia never loads the venue list")
    source = json.loads((BASE / "data" / "SOURCE.json").read_text(encoding="utf-8"))
    if not re.fullmatch(r"\d{4}-\d\d-\d\d", source["committed"]) or not re.fullmatch(r"[0-9a-f]{40}", source["commit"]):
        errors.append("SOURCE.json: the commit or its date is not plain")
    space = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    tree = ElementTree.parse(ROOT / "sitemap.xml").getroot()
    entries = [(u.findtext("s:loc", "", space), u.findtext("s:lastmod", "", space)) for u in tree.findall("s:url", space)]
    locs = [loc for loc, _ in entries]
    if len(locs) != len(set(locs)):
        errors.append("sitemap.xml lists an address twice")
    mine = {loc: day for loc, day in entries if loc.startswith(URL)}
    wanted = {URL} | {f"{URL}venues/{vid}/" for vid in fixture()}
    if set(mine) != wanted:
        errors.append(f"sitemap.xml: missing or unknown finder pages: {sorted(set(mine) ^ wanted)[:3]}")
    if set(mine.values()) != {source["committed"]}:
        errors.append("sitemap.xml: the finder pages should carry the date of the mirrored commit")
    index = read_index()
    packs = sum(1 for r in index["skills"] if len(r) < 7 or not r[6])
    count = re.compile(r"([\d,]+) agent skills in (\d+) (?:computer science )?venue packs")
    for name in ("data/projects.json", "llms.txt"):
        found = count.findall((ROOT / name).read_text(encoding="utf-8"))
        if found != [(f"{packs:,}", str(len(index["venues"])))]:
            errors.append(f"{name}: says {found}, the library has {packs:,} skills in {len(index['venues'])} packs")
    return errors


def generator():
    spec = importlib.util.spec_from_file_location("build_academic_skills", ROOT / "scripts" / "build_academic_skills.py")
    module = importlib.util.module_from_spec(spec)
    sys.dont_write_bytecode = True
    spec.loader.exec_module(module)
    return module


def generated_errors() -> list[str]:
    run = subprocess.run([sys.executable, "-B", str(ROOT / "scripts" / "build_academic_skills.py"), "--check"],
                         capture_output=True, text=True)
    errors = [] if run.returncode == 0 else [(run.stdout + run.stderr).strip()]
    module = generator()
    if module.esc("<a href=\"x\">'&") != "&lt;a href=&quot;x&quot;&gt;&#x27;&amp;":
        errors.append("build_academic_skills.esc() does not escape")
    if "<" in module.script_json("</script>"):
        errors.append("build_academic_skills.script_json() lets markup through")
    for bad in ("a b", "a/../b", "evil\n", "A", "a/"):
        if module.SAFE_PATH.fullmatch(bad):
            errors.append(f"build_academic_skills accepts the path {bad!r}")
    return errors


def deadline_errors() -> list[str]:
    run = subprocess.run([sys.executable, "-B", str(ROOT / "tests" / "test_deadlines.py")], capture_output=True, text=True)
    return [] if run.returncode == 0 else [run.stdout[-2000:] + run.stderr[-4000:]]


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
    return rank_errors(load()) + generated_errors() + page_errors() + site_errors() + node_errors() + deadline_errors()


# ── Self-test ──────────────────────────────────────────────────────────────

def self_test() -> list[str]:
    """Break one thing at a time. Each break has to be reported."""
    def at(data, vid):
        return next(v for v in data["venues"] if v["id"] == vid)

    breaks = {
        "A* turned into A": lambda d: at(d, "cvpr")["core"].update(rank="A"),
        "A turned into A*": lambda d: at(d, "wacv")["core"].update(rank="A*"),
        "rank invented for an unranked venue": lambda d: at(d, "corl")["core"].update(rank="A"),
        "rank invented for CHI accessibility": lambda d: at(d, "chi-access")["core"].update(rank="A*"),
        "latest edition contradicts the rank": lambda d: at(d, "hri")["core"]["history"].update(ICORE2026="A"),
        "an old edition changed": lambda d: at(d, "cvpr")["core"]["history"].update(CORE2018="B"),
        "no reason for a missing rank": lambda d: at(d, "rss")["core"].pop("why"),
        "CCF class without a page": lambda d: at(d, "iclr")["ccf"].pop("page"),
        "CCF page changed": lambda d: at(d, "icml")["ccf"].update(page=999),
        "CCF A turned into C": lambda d: at(d, "cvpr")["ccf"].update(rank="C"),
        "CCF C turned into A": lambda d: at(d, "bmvc")["ccf"].update(rank="A"),
        "CCF class removed": lambda d: at(d, "cvpr").update(ccf={}),
        "CCF class invented": lambda d: at(d, "corl").update(ccf={"rank": "A", "page": 1}),
        "unknown CCF class": lambda d: at(d, "iclr")["ccf"].update(rank="S"),
        "unknown area": lambda d: at(d, "acl").update(area="poetry"),
        "wrong area": lambda d: at(d, "cvpr").update(area="theory"),
        "journal called a conference": lambda d: at(d, "imwut").update(kind="conference"),
        "names swapped": lambda d: at(d, "cvpr").update(name="ICCV"),
        "call address changed": lambda d: at(d, "acl").update(call="https://example.org/"),
        "script in the official address": lambda d: at(d, "rss").update(site="javascript:alert(1)"),
        "lost domain linked": lambda d: at(d, "socg").update(site="https://www.socg.org/"),
        "lost domain not called out": lambda d: at(d, "socg").update(call="https://socg.org/"),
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

    index = read_index()
    sizes = {p.name: p.stat().st_size for p in (BASE / "data").glob("index-*.json")}
    finder = (BASE / "index.html").read_text(encoding="utf-8")
    if part_errors(index, sizes, finder):
        missed.append("the real parts of the index do not pass")
    for label, args in {
        "a part left over": (index, {**sizes, "index-99.json": 1}, finder),
        "a missing part": (index, {k: v for k, v in sizes.items() if k != "index-1.json"}, finder),
        "a part over budget": (index, {**sizes, "index-1.json": PART + 1}, finder),
        "a part of another build": ({**index, "partIds": [*index["partIds"][1:], "0123456789ab"]}, sizes, finder),
        "a head of another build": ({**index, "id": "0123456789ab"}, sizes, finder),
        "too many parts": ({**index, "parts": 11, "partIds": [index["id"]] * 11}, {f"index-{n}.json": 1 for n in range(1, 12)}, finder),
        "a lost preload": (index, sizes, finder.replace('rel="preload"', 'rel="prefetch"')),
    }.items():
        if not part_errors(*args):
            missed.append(f"not caught: {label}")
    missed += growth_errors(index)

    skill_keys, venue_ids = keys(index)
    home = BASE / "venues" / "cvpr"
    text = (home / "index.html").read_text(encoding="utf-8")

    def page_problems(changed: str) -> list[str]:
        return markup_errors("venues/cvpr", changed, skill_keys, venue_ids, home) + venue_page_errors("cvpr", changed, index)

    if page_problems(text):
        missed.append("the real CVPR page does not pass")
    edits = {
        "inline script": ("</main>", "<script>1</script></main>"),
        "upper-case script": ("</main>", "<SCRIPT>1</SCRIPT></main>"),
        "script with a script type": ("</main>", '<script type="application/javascript">1</script></main>'),
        "script with data-src only": ("</main>", "<script data-src=x>1</script></main>"),
        "event handler": ("<h1>", '<h1 onclick="x()">'),
        "weaker policy": ("script-src 'self';", "script-src 'self'; script-src-elem 'unsafe-inline';"),
        "dead link in single quotes": ("</main>", "<a href='../nope/'>x</a></main>"),
        "unknown skill": ("</main>", '<a href="../../?skill=nope">x</a></main>'),
        "unknown venue": ("venue=cvpr", "venue=cvpx"),
        "another venue's folder": ("venue=cvpr", "venue=iccv"),
        "wrong rank badge": ("core-s\">CORE A*", "core-s\">CORE A"),
        "wrong CCF badge": ("ccf\">CCF A", "ccf\">CCF B"),
        "wrong canonical": (f"{URL}venues/cvpr/\">\n<link rel=\"icon\"", f"{URL}\">\n<link rel=\"icon\""),
        "wrong title": ("<title>CVPR skills: CORE A*", "<title>CVPR skills: CORE A"),
        "wrong install path": ("\"path\":\"packs/cvpr/skills/cvpr-poster\"", "\"path\":\"packs/cvpr/cvpr-poster\""),
        "wrong README": ("library/packs/cvpr/README.md", "library/packs/cvpr/READ.md"),
        "wrong CCF sentence": ("Class A in the CCF list", "Class A* in the CCF list"),
        "two headings": ("<h1>", "<h1>x</h1><h1>"),
        "duplicate id": ("<main id=\"main\"", "<p id=\"main\"></p><main id=\"main\""),
        "lost domain": ("</main>", '<a href="https://www.socg.org/">x</a></main>'),
        "script address": ("</main>", '<a href="javascript:alert(1)">x</a></main>'),
    }
    for label, (old, new) in edits.items():
        if old not in text:
            missed.append(f"self-test is out of date: {label}")
        elif not page_problems(text.replace(old, new, 1)):
            missed.append(f"not caught: {label}")
    peers = re.sub(r'<div class="chips">.*?</div>', '<div class="chips"></div>', text, flags=re.S)
    if not page_problems(peers):
        missed.append("not caught: empty peers list")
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

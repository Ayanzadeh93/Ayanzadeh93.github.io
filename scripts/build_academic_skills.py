#!/usr/bin/env python3
"""Generate the academic-skills finder from its mirrored library.

    python scripts/build_academic_skills.py             write every generated file
    python scripts/build_academic_skills.py --check     fail if any of them is stale
    python scripts/build_academic_skills.py --import ../awesome-academic-skills
                                                        re-mirror the skills repository, then build

Inputs, under claude-code-encyclopedia/academic-skills/:
    library/                byte-for-byte mirror of the skills repository (never edit here)
    data/venues.json        hand-kept: names, aliases, fields, and ranks with their sources
    data/stages.json        hand-kept: the paper stages and the words people search for

Outputs:
    data/index.json         what the finder loads first: everything but the venues and the skills
    data/index-N.json       the venues and the skills, in parts of at most PART bytes
    data/encyclopedia.json  the short venue list the encyclopedia page loads
    data/SOURCE.json        which upstream commit the library is, and its checksum
    index.html              the regions between <!-- build:NAME --> markers
    venues/<id>/index.html  one static page per venue
    ../../sitemap.xml       the entries under /claude-code-encyclopedia/academic-skills/

Standard library only.
"""

from __future__ import annotations

import argparse
import hashlib
import html
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "claude-code-encyclopedia" / "academic-skills"
LIB = BASE / "library"
SITE = "https://www.ayanzadeh.com"
URL = f"{SITE}/claude-code-encyclopedia/academic-skills/"
UPSTREAM = "https://github.com/Ayanzadeh93/awesome-academic-skills"
SKIP_UPSTREAM = (".github/",)
PART = 160 * 1024
SAFE_ID = re.compile(r"[a-z0-9-]+")
SAFE_PATH = re.compile(r"[a-z0-9-]+(?:/[a-z0-9-]+)*")
# Files an operating system leaves behind. Git ignores them, so the mirror does too.
JUNK = re.compile(r"(?:\.DS_Store|Thumbs\.db|\._.*)")

TAGS = {
    "new-a-star": "New A* in 2026",
    "steady-a-star": "A* in every edition since 2018",
    "both-top": "CORE A* and CCF A",
    "limit-stored": "Length rule stored in the skill",
    "live-call": "Length left to the live call",
}
NUMBER = r"(?:\d[\d,]*|four|six|seven|eight|nine|ten|eleven|twelve|fourteen|eighteen)"
STORED = re.compile(
    rf"\b{NUMBER}(?:\s+(?:to|and)\s+{NUMBER})?(?:\s+[\w-]+){{0,3}}\s+(?:pages?|words)\b"
    r"|there is no page limit|no page-length requirement|no hard page limit"
    r"|may not exceed \d+ lines of text", re.I)
NOT_STORED = re.compile(r"No (?:[\w&]+ ){0,4}(?:research-track )?page limit is stored")


def esc(value) -> str:
    return html.escape(str(value), quote=True)


def dump(value, pretty: bool = False) -> str:
    if pretty:
        return json.dumps(value, ensure_ascii=False, indent=2) + "\n"
    return json.dumps(value, ensure_ascii=False, separators=(",", ":")) + "\n"


def read_json(name: str):
    return json.loads((BASE / "data" / name).read_text(encoding="utf-8"))


# ── Library ────────────────────────────────────────────────────────────────

def library_files() -> list[str]:
    return sorted(p.relative_to(LIB).as_posix() for p in LIB.rglob("*") if p.is_file() and not JUNK.fullmatch(p.name))


def checksum(files: list[str]) -> str:
    digest = hashlib.sha256()
    for name in files:
        body = (LIB / name).read_bytes().replace(b"\r\n", b"\n")
        digest.update(f"{name}\0{hashlib.sha256(body).hexdigest()}\n".encode())
    return digest.hexdigest()


def import_library(checkout: Path, ref: str) -> None:
    """Replace library/ with the committed tree of a skills-repository checkout.

    Files are read as stored blobs, so no .gitattributes rule can change them. The
    new tree is written beside the old one and swapped in only when it is complete.
    """
    def git(*args: str, data: bytes | None = None) -> bytes:
        run = subprocess.run(["git", "-C", str(checkout), *args], input=data, capture_output=True)
        if run.returncode:
            sys.exit(f"git {args[0]}: {run.stderr.decode(errors='replace').strip()}")
        return run.stdout

    commit = git("rev-parse", "--verify", "--quiet", "--end-of-options", f"{ref}^{{commit}}").decode().strip()
    date = git("show", "-s", "--format=%cs", commit).decode().strip()
    if not re.fullmatch(r"[0-9a-f]{40,64}", commit) or not re.fullmatch(r"\d{4}-\d\d-\d\d", date):
        sys.exit(f"{ref}: could not read the commit")
    wanted = []
    for record in filter(None, git("ls-tree", "-r", "-z", "--full-tree", commit).split(b"\0")):
        meta, raw = record.split(b"\t", 1)
        mode, kind, sha = meta.decode().split()
        name = raw.decode("utf-8")
        if name.startswith(SKIP_UPSTREAM):
            continue
        if kind != "blob" or mode == "120000" or ".." in name.split("/") or not name.isprintable():
            sys.exit(f"refusing to mirror {name!r} ({kind}, mode {mode})")
        wanted.append((name, sha))
    if not any(name.startswith("packs/") for name, _ in wanted):
        sys.exit(f"{checkout} at {ref} does not look like the skills repository (no packs/)")
    blobs, at = git("cat-file", "--batch", data="".join(f"{sha}\n" for _, sha in wanted).encode()), 0
    fresh = LIB.with_name("library.new")
    shutil.rmtree(fresh, ignore_errors=True)
    for name, sha in wanted:
        end = blobs.index(b"\n", at)
        found, kind, size = blobs[at:end].decode().split()
        if found != sha or kind != "blob":
            sys.exit(f"{name}: git returned {found} instead of {sha}")
        target = fresh / name
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(blobs[end + 1:end + 1 + int(size)])
        at = end + 2 + int(size)
    if LIB.exists():
        shutil.rmtree(LIB)
    fresh.rename(LIB)
    files = library_files()
    source = {"repository": UPSTREAM, "commit": commit, "committed": date,
              "files": len(files), "sha256": checksum(files)}
    (BASE / "data" / "SOURCE.json").write_text(dump(source, pretty=True), encoding="utf-8")
    print(f"imported {len(files)} files from {commit[:10]}")


def frontmatter(text: str, where: str) -> dict:
    if not text.startswith("---\n"):
        sys.exit(f"{where}: no frontmatter")
    end = text.find("\n---\n", 4)
    if end < 0:
        sys.exit(f"{where}: frontmatter does not end")
    fields = {}
    for line in text[4:end].splitlines():
        match = re.match(r"^([A-Za-z_-]+):\s*(.*)$", line)
        if match:
            fields[match.group(1)] = match.group(2).strip().strip("\"'")
    for key in ("name", "description"):
        if not fields.get(key):
            sys.exit(f"{where}: frontmatter needs {key}")
    return fields


def words(text: str) -> int:
    body = text[text.find("\n---\n", 4) + 5:]
    return len(body.split())


# ── Index ──────────────────────────────────────────────────────────────────

def core_short(venue: dict) -> str:
    return {"not-listed": "Not in ICORE 2026", "journal": "Journal, no CORE rank",
            "process": "Not a ranked venue", "subset": "Ranked with CHI (A*)",
            "unranked": "CORE unranked"}[venue["core"]["status"]]


def venue_tags(venue: dict, editions: list[dict]) -> list[str]:
    tags = []
    core, history = venue["core"], venue["core"].get("history") or {}
    latest, before = editions[-1]["id"], editions[-2]["id"]
    if core.get("rank") == "A*":
        if history.get(before) != "A*" and history.get(latest) == "A*":
            tags.append("new-a-star")
        if all(history.get(e["id"]) == "A*" for e in editions):
            tags.append("steady-a-star")
        if venue["ccf"].get("rank") == "A":
            tags.append("both-top")
    submission = LIB / "packs" / venue["id"] / "skills" / f"{venue['id']}-submission" / "SKILL.md"
    text = submission.read_text(encoding="utf-8")
    tags.append("limit-stored" if STORED.search(text) and not NOT_STORED.search(text) else "live-call")
    return tags


def load() -> dict:
    data, stage_data = read_json("venues.json"), read_json("stages.json")
    editions, stages = data["systems"]["core"]["editions"], stage_data["stages"]
    stage_at = {s["id"]: i for i, s in enumerate(stages)}
    venue_at = {v["id"]: i for i, v in enumerate(data["venues"])}
    for item in [*data["areas"], *data["venues"], *stages]:
        if not SAFE_ID.fullmatch(item["id"]):
            sys.exit(f"{item['id']!r}: an id may hold lower-case letters, digits and hyphens only")
    files = library_files()
    present = set(files)
    skills, used = [], set()

    for venue in data["venues"]:
        home = LIB / "packs" / venue["id"] / "skills"
        if not home.is_dir():
            sys.exit(f"venues.json lists {venue['id']} but library/packs has no such pack")
        rows = []
        for folder in home.iterdir():
            if not folder.is_dir():
                continue
            stage = folder.name[len(venue["id"]) + 1:] if folder.name.startswith(venue["id"] + "-") else ""
            if stage not in stage_at:
                sys.exit(f"{folder.name}: no stage called {stage!r} in stages.json")
            rows.append((stage_at[stage], folder.name))
        for stage_index, name in sorted(rows):
            path = f"packs/{venue['id']}/skills/{name}"
            text = (LIB / path / "SKILL.md").read_text(encoding="utf-8")
            meta = frontmatter(text, path)
            if meta["name"] != name:
                sys.exit(f"{path}: name is {meta['name']}")
            mask = (1 if f"{path}/README.md" in present else 0) | (2 if f"{path}/references/sources.md" in present else 0)
            row = [name, venue_at[venue["id"]], stage_index, words(text), meta["description"]]
            if mask != 3:
                row += ["", "", mask]
            skills.append(row)
            used.update(f"{path}/{f}" for f in ("SKILL.md", "README.md", "references/sources.md"))
        venue["count"] = len(rows)
        venue["tags"] = venue_tags(venue, editions)
        if not venue["core"].get("rank"):
            venue["core"]["short"] = core_short(venue)

    on_disk = {p.name for p in (LIB / "packs").iterdir() if (p / "skills").is_dir()}
    if on_disk != set(venue_at):
        sys.exit(f"venues.json and library/packs disagree: {sorted(on_disk ^ set(venue_at))}")

    # The cross-venue skills, and the older one-page checklists kept beside them.
    for name in sorted(f for f in files if f.startswith("skills/") and f.endswith("/SKILL.md")):
        path = name[: -len("/SKILL.md")]
        text = (LIB / name).read_text(encoding="utf-8")
        meta = frontmatter(text, path)
        shared = path.startswith("skills/shared/")
        link = stage_data["library"].get(path, {})
        venue_index = venue_at[link["venue"]] if link.get("venue") else -1
        stage_index = stage_at[link["stage"]] if link.get("stage") else -1
        mask = 1 if f"{path}/README.md" in present else 0
        skills.append([meta["name"], venue_index, stage_index, words(text), meta["description"], path,
                       "shared" if shared else "draft", mask])
        used.update((name, f"{path}/README.md"))

    for row in skills:
        path = row[5] if len(row) > 5 and row[5] else f"packs/{data['venues'][row[1]]['id']}/skills/{row[0]}"
        if not SAFE_PATH.fullmatch(path) or not SAFE_ID.fullmatch(row[0]):
            sys.exit(f"{path}: only lower-case letters, digits and hyphens may appear in an install command")
    pack_names = [r[0] for r in skills if len(r) < 7 or not r[6]]
    if len(pack_names) != len(set(pack_names)):
        sys.exit("two packs use the same skill name")

    source = read_json("SOURCE.json")
    return {
        "version": 1, "asOf": data["asOf"], "source": source, "systems": data["systems"], "editions": editions,
        "areas": data["areas"], "tags": TAGS, "stages": stages, "venues": data["venues"], "skills": skills,
        "files": [f for f in files if f not in used],
    }


# ── HTML ───────────────────────────────────────────────────────────────────

def facet(venue: dict) -> str:
    return venue["core"]["rank"] if venue["core"].get("rank") in ("A*", "A", "B") else "other"


def core_label(venue: dict) -> str:
    rank = venue["core"].get("rank")
    return f"CORE {rank}" if rank in ("A*", "A", "B", "C") else venue["core"]["short"]


def pack_skills(index: dict) -> int:
    return sum(v["count"] for v in index["venues"])


def in_collection(index: dict, name: str) -> int:
    return sum(1 for r in index["skills"] if len(r) > 6 and r[6] == name)


def render_jsonld(index: dict) -> str:
    n = pack_skills(index)
    graph = [
        {"@context": "https://schema.org", "@type": "CollectionPage", "name": "Academic skills by venue and rank",
         "url": URL, "description": f"{n:,} agent skills in {len(index['venues'])} computer science venue packs, "
         "searchable by conference name, CORE rank, CCF class, field and paper stage.",
         "isPartOf": {"@type": "WebApplication", "name": "Claude Code Encyclopedia", "url": f"{SITE}/claude-code-encyclopedia/"},
         "author": {"@id": f"{SITE}/#person"}, "isAccessibleForFree": True, "license": "https://opensource.org/license/mit"},
        breadcrumb([("Home", f"{SITE}/"), ("Claude Code Encyclopedia", f"{SITE}/claude-code-encyclopedia/"), ("Academic skills", URL)]),
    ]
    return "\n".join(f'<script type="application/ld+json">{script_json(g)}</script>' for g in graph)


def script_json(value) -> str:
    return json.dumps(value, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")


def breadcrumb(items) -> dict:
    return {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i, "name": name, "item": url} for i, (name, url) in enumerate(items, 1)]}


def render_hero(index: dict) -> str:
    ranked = [v for v in index["venues"] if v["core"].get("rank") == "A*"]
    ranked_a = [v for v in index["venues"] if v["core"].get("rank") == "A"]
    title = "Find the skill for your venue"
    spans = " ".join(f'<span style="--w:{i}">{w}</span>' for i, w in enumerate(title.split()))
    return (
        f'    <p class="eyebrow">Academic skills, ranks checked {esc(index["asOf"])}</p>\n'
        f'    <h1 id="hero-h">{spans}</h1>\n'
        f'    <p class="lead"><b>{pack_skills(index):,}</b> agent skills in <b>{len(index["venues"])}</b> venue packs, from choosing the venue to '
        f'standing at the poster, plus <b>{in_collection(index, "shared")}</b> for any venue. Every CORE A* conference has a pack '
        f'(<b>{len(ranked)}</b>), with <b>{len(ranked_a)}</b> more ranked A. Search by name, rank, field or paper stage, or pick a tile.</p>'
    )


def render_table(index: dict) -> str:
    out = ['      <div class="ptable">']
    for n, area in enumerate(index["areas"]):
        members = [v for v in index["venues"] if v["area"] == area["id"]]
        wide = " wide" if len(members) > 8 else ""
        out.append(f'        <section class="ptcol{wide}" style="--n:{n}" aria-labelledby="col-{area["id"]}">')
        out.append(f'          <h2 id="col-{area["id"]}">{esc(area["short"])}</h2>')
        rank = {"A*": 0, "A": 1, "B": 2, "other": 3}
        for v in sorted(members, key=lambda v: (rank[facet(v)], v["ccf"].get("rank") or "Z", v["name"].lower())):
            mark = v["core"]["rank"] if facet(v) != "other" else "–"
            ccf = v["ccf"].get("rank") or "–"
            label = f'{v["name"]}, {core_label(v)}, ' + (f'CCF {v["ccf"]["rank"]}' if v["ccf"].get("rank") else "not in CCF")
            tile = v.get("tile", v["name"])
            out.append(
                f'          <a class="el" style="--c:{max(len(w) for w in tile.split())}" data-v="{v["id"]}" data-core="{facet(v)}" href="venues/{v["id"]}/" '
                f'aria-label="{esc(label)}"><span class="el-top" aria-hidden="true"><i>{mark}</i><i>{ccf}</i></span>'
                f'<b aria-hidden="true">{esc(tile)}</b></a>')
        out.append("        </section>")
    out.append("      </div>")
    return "\n".join(out)


def render_about(index: dict) -> str:
    core, ccf, src = index["systems"]["core"], index["systems"]["ccf"], index["source"]
    unranked = [v for v in index["venues"] if not v["core"].get("rank")]
    drafts, shared = in_collection(index, "draft"), in_collection(index, "shared")
    commit, day = esc(src["commit"]), esc(src["committed"])
    return f'''    <section class="about" aria-label="About these skills and ranks">
      <div>
        <h2>CORE ranks</h2>
        <p>{esc(core["note"])} <a href="{esc(core["url"])}">CORE portal</a>.</p>
        <p>{len(unranked)} packs carry no CORE rank. Each one says why: not in the list, unranked, a journal, a review process, or part of another venue.</p>
      </div>
      <div>
        <h2>CCF classes</h2>
        <p>{esc(ccf["note"])} <a href="{esc(ccf["url"])}">CCF list</a>.</p>
      </div>
      <div>
        <h2>The library</h2>
        <p>The folders are the same as in the <a href="{UPSTREAM}">skills repository</a>, mirrored from commit <a href="{UPSTREAM}/commit/{commit}">{commit[:7]}</a> of {day}. Besides the packs there are {shared} skills for any venue and {drafts} earlier one-page drafts. The packs are the current versions.</p>
        <p>A rank is a label, and the numbers inside a skill are snapshots. Read the venue's live call before you submit.</p>
      </div>
    </section>'''


SHORT_RANK = {"B (needs review)": "B?", "journal published": "Jnl", "Unranked": "Unr.", "National: USA": "Nat.", "National: usa": "Nat."}


def history_html(venue: dict, editions: list[dict]) -> str:
    history = venue["core"].get("history")
    if not history:
        return ""
    cells = []
    for e in editions:
        rank = history.get(e["id"])
        cls = {"A*": ' class="s"', "A": ' class="a"'}.get(rank, "")
        if rank in SHORT_RANK:
            shown = f'<b aria-hidden="true" title="{esc(rank)}">{SHORT_RANK[rank]}</b><span class="sr">{esc(rank)} </span>'
        else:
            shown = f"<b>{esc(rank) if rank else '–'}</b>"
        cells.append(f'<li{cls}>{shown}{e["year"]}' + ("" if rank else '<span class="sr"> not listed</span>') + "</li>")
    return f'<ol class="hist" aria-label="CORE rank by edition">{"".join(cells)}</ol>'


def pack_lead(venue: dict) -> str:
    """The pack README's own sentence on what makes the venue different, unless
    venues.json words it for this page."""
    if venue.get("lead"):
        return venue["lead"]
    text = (LIB / "packs" / venue["id"] / "README.md").read_text(encoding="utf-8")
    match = re.search(r"^## What is different about .*?\n+(.+?)(?:\n\n|\n#)", text, re.S | re.M)
    if match:
        return " ".join(match.group(1).split())
    for block in re.split(r"\n\s*\n", text)[1:]:
        line = " ".join(block.split())
        if not line or line.startswith(("#", "|", "-", "```", "CORE 2026 rank", "Not a", "Call:", "Stored length")):
            continue
        return line
    return ""


def plain(markdown: str) -> str:
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", markdown)
    return text.replace("`", "").replace("**", "")


def rank_sentence(venue: dict, index: dict) -> str:
    core, ccf = venue["core"], venue["ccf"]
    if core.get("rank"):
        first = f'Ranked {core["rank"]} in ICORE 2026'
        if core.get("title"):
            # CORE keeps notes to itself in brackets after some titles.
            first += f' (listed as “{core["title"].split(" (")[0]}”)'
        first += "."
    else:
        first = core["why"]
    if ccf.get("rank"):
        second = f'Class {ccf["rank"]} in the CCF list, 7th edition (2026), page {ccf["page"]}.'
        if ccf.get("note"):
            second += " " + ccf["note"]
    else:
        second = ccf.get("note") or "Not in the CCF list, 7th edition (2026)."
    return f"{first} {second}"


def render_venue(venue: dict, index: dict, position: int) -> str:
    stages, editions = index["stages"], index["editions"]
    rows = [r for r in index["skills"] if r[1] == position and not (len(r) > 6 and r[6])]
    area = next(a for a in index["areas"] if a["id"] == venue["area"])
    peers = [v for v in index["venues"] if v["area"] == venue["area"] and v["id"] != venue["id"]]
    url = f'{URL}venues/{venue["id"]}/'
    name, full = esc(venue["name"]), esc(venue["fullName"])
    rank_bits = core_label(venue) + (f', CCF {venue["ccf"]["rank"]}' if venue["ccf"].get("rank") else "")
    description = f'{len(rows)} agent skills for {venue["name"]} ({rank_bits}): venue choice, writing, submission, author response, camera-ready, talk and poster. Read them and copy an install command.'
    if venue["id"] == "arr":
        description = f'{len(rows)} agent skills for ACL Rolling Review: preparing the upload and committing to a venue. Read them and copy an install command.'
    lead = plain(pack_lead(venue))
    groups = []
    for phase in dict.fromkeys(s["phase"] for s in stages):
        items = [r for r in rows if stages[r[2]]["phase"] == phase]
        if not items:
            continue
        groups.append(f"    <h3>{esc(phase)}</h3>\n    <ul class=\"slist\">\n" + "\n".join(
            f'      <li><a href="../../library/packs/{venue["id"]}/skills/{r[0]}/SKILL.md" data-skill="{r[0]}">{r[0]}</a><p>{esc(r[4])}</p></li>' for r in items) + "\n    </ul>")
    badges = [f'<span class="tag{" core-s" if venue["core"].get("rank") == "A*" else " core-a" if venue["core"].get("rank") == "A" else ""}">{esc(core_label(venue))}</span>',
              f'<span class="tag ccf">CCF {venue["ccf"]["rank"]}</span>' if venue["ccf"].get("rank") else '<span class="tag">Not in CCF</span>']
    if "new-a-star" in venue["tags"]:
        badges.append('<span class="tag up">New A* in 2026</span>')
    badges.append(f'<span class="tag">{esc(venue["field"])}</span>')
    pack = script_json([{"name": r[0], "path": f'packs/{venue["id"]}/skills/{r[0]}', "sources": not (len(r) > 7 and not r[7] & 2)} for r in rows])
    graph = [
        {"@context": "https://schema.org", "@type": "CollectionPage", "name": f'{venue["name"]} skills', "url": url,
         "description": description, "isPartOf": {"@type": "CollectionPage", "url": URL},
         "author": {"@id": f"{SITE}/#person"}, "isAccessibleForFree": True},
        breadcrumb([("Home", f"{SITE}/"), ("Claude Code Encyclopedia", f"{SITE}/claude-code-encyclopedia/"),
                    ("Academic skills", URL), (venue["name"], url)]),
    ]
    jsonld = "\n".join(f'<script type="application/ld+json">{script_json(g)}</script>' for g in graph)
    aliases = f'\n  <p class="lead">Search also finds it as {esc(", ".join(venue["aliases"]))}.</p>' if venue["aliases"] else ""
    site = venue.get("site") or venue["call"]
    warn = ""
    if venue.get("lostHost"):
        warn = (f'\n  <p class="warn"><b>Do not open {esc(venue["lostHost"])}.</b> The skill files give it as the {name} address, but it now '
                f'belongs to someone else and shows gambling. The conference is at <a href="{esc(site)}" rel="noopener noreferrer">{esc(urlsplit(site).hostname)}</a>.</p>')
    call = f'<a class="btn" href="{esc(site)}" rel="noopener noreferrer">Official page</a>'
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{name} skills: {esc(rank_bits)} | Academic Skills</title>
<meta name="description" content="{esc(description)}">
<meta name="color-scheme" content="light dark">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://raw.githubusercontent.com; form-action 'self'; frame-src 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<link rel="canonical" href="{url}">
<link rel="icon" type="image/svg+xml" href="../../../favicon.svg">
<meta property="og:type" content="website">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{name} skills">
<meta property="og:description" content="{esc(description)}">
<meta property="og:image" content="{SITE}/images/profile-compressed.jpg">
<meta name="twitter:card" content="summary">
<script src="../../assets/boot.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&amp;family=IBM+Plex+Sans:wght@400;500;600&amp;family=JetBrains+Mono:wght@400;500&amp;display=swap">
<link rel="stylesheet" href="../../assets/finder.css">
{jsonld}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<nav class="schema-breadcrumbs" aria-label="Breadcrumb">
  <ol>
    <li><a href="{SITE}/">Home</a></li>
    <li><a href="../../../">Claude Code Encyclopedia</a></li>
    <li><a href="../../">Academic skills</a></li>
    <li aria-current="page">{name}</li>
  </ol>
</nav>
<header class="bar">
  <a class="brand" href="../../" aria-label="Academic skills, all venues"><span class="glyph" aria-hidden="true">&gt;_</span><b>Academic skills</b></a>
  <div class="barctl">
    <a class="btn" href="../../">Search all venues</a>
    <button type="button" id="themebtn" class="iconbtn" aria-label="Switch colour theme"></button>
  </div>
</header>
<main id="main" class="vpage">
  <h1>{name}</h1>
  <p class="full">{full}</p>
  <div class="badges">{"".join(badges)}</div>
  {history_html(venue, editions)}
  <p class="lead">{esc(rank_sentence(venue, index))}</p>
  <p class="lead">{esc(lead)}</p>{aliases}{warn}
  <div class="vtools">{call}<a class="btn" href="../../?view=folders&amp;venue={venue["id"]}">Folder</a><a class="btn" href="../../library/packs/{venue["id"]}/README.md" data-skill="packs/{venue["id"]}/README.md">Pack README</a></div>
  <div id="install" data-title="Install all {len(rows)}"></div>
  <section id="deadlines" data-venue="{venue["id"]}" aria-label="Deadlines" hidden></section>
  <h2>{len(rows)} skills</h2>
{chr(10).join(groups)}
  <h2>Other {esc(area["label"])} venues</h2>
  <div class="chips">{"".join(f'<a class="chip" href="../{p["id"]}/">{esc(p["name"])} <span class="n">{esc(p["core"]["rank"] if facet(p) != "other" else chr(8211))}</span></a>' for p in peers)}</div>
</main>
<footer>
  <span>MIT licensed, mirrored from <a href="{UPSTREAM}/tree/main/packs/{venue["id"]}">awesome-academic-skills</a>. Numbers in a skill are snapshots: the live call wins.</span>
  <span><a href="../../">All venues</a> &middot; <a href="../../../">Claude Code Encyclopedia</a></span>
</footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script type="application/json" id="pack">{pack}</script>
<script type="module" src="../../assets/venue.js"></script>
<script type="module" src="../../assets/deadlines.js"></script>
</body>
</html>
'''


def render_encyclopedia(index: dict) -> dict:
    """The short list the main encyclopedia page searches."""
    stage_words = {w for s in index["stages"] for text in [s["label"], *s["words"]] for w in re.findall(r"[a-z0-9]+", text.lower())}
    return {
        "counts": {"skills": pack_skills(index), "venues": len(index["venues"]), "shared": in_collection(index, "shared")},
        "areas": [{"id": a["id"], "label": a["label"]} for a in index["areas"]],
        "stageWords": sorted(stage_words),
        "venues": [{
            "id": v["id"], "name": v["name"], "fullName": v["fullName"], "aliases": v["aliases"], "area": v["area"],
            "field": v["field"], "kind": v["kind"], "core": core_label(v), "rank": facet(v),
            "ccf": v["ccf"].get("rank") or "", "count": v["count"], "isNew": "new-a-star" in v["tags"],
        } for v in index["venues"]],
        "shared": [{"name": r[0], "path": r[5], "description": r[4]} for r in index["skills"] if len(r) > 6 and r[6] == "shared"],
    }


def render_sitemap(index: dict, existing: str) -> str:
    """Own the entries under /academic-skills/; carry every other one over as written."""
    day = index["source"]["committed"]
    kept = []
    for block in re.findall(r"[ \t]*<url>.*?</url>", existing, re.S):
        loc = re.search(r"<loc>(.*?)</loc>", block).group(1).strip()
        if not loc.startswith(URL):
            kept.append(block.rstrip())
    mine = [(URL, "weekly", "0.7")] + [(f'{URL}venues/{v["id"]}/', "monthly", "0.5") for v in index["venues"]]
    kept += [f"    <url>\n        <loc>{loc}</loc>\n        <lastmod>{day}</lastmod>\n        <changefreq>{freq}</changefreq>\n"
             f"        <priority>{priority}</priority>\n    </url>" for loc, freq, priority in mine]
    return ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + "\n".join(kept) + "\n</urlset>\n")


def split(index: dict) -> tuple[dict, list[dict]]:
    """The finder loads the venues and skills in parts, so no one file grows with the library.

    Concatenating the parts gives both lists back in order (joinIndex in assets/load.js). Every part carries the id of
    the index it was cut from, so the finder can tell when a browser or a half-finished deploy hands it a mixture.
    """
    digest = hashlib.sha256(dump(index).encode("utf-8")).hexdigest()[:12]
    units = [("venues", v) for v in index["venues"]] + [("skills", r) for r in index["skills"]]
    parts, size = [], PART
    for key, item in units:
        cost = len(dump(item).encode("utf-8"))  # dump's newline stands for the comma
        if size + cost > PART - 64:  # 64: the part's own brackets, keys and id
            parts.append({"id": digest, "venues": [], "skills": []})
            size = 0
        parts[-1][key].append(item)
        size += cost
    head = {k: v for k, v in index.items() if k not in ("venues", "skills")}
    return {"id": digest, "parts": len(parts), **head}, parts


def region(page: str, name: str, body: str) -> str:
    pattern = re.compile(rf"(<!-- build:{name} -->\n).*?([ \t]*<!-- /build:{name} -->)", re.S)
    if not pattern.search(page):
        sys.exit(f"index.html has no build:{name} region")
    return pattern.sub(lambda m: m.group(1) + body + "\n" + m.group(2), page)


def outputs() -> dict[Path, str]:
    index = load()
    page = (BASE / "index.html").read_text(encoding="utf-8")
    head, parts = split(index)
    if [v for p in parts for v in p["venues"]] != index["venues"] or [r for p in parts for r in p["skills"]] != index["skills"]:
        sys.exit("the parts of the index do not add up to it")
    for name, body in (("jsonld", render_jsonld(index)), ("hero", render_hero(index)),
                       ("table", render_table(index)), ("about", render_about(index))):
        page = region(page, name, body)
    sitemap = ROOT / "sitemap.xml"
    out = {
        BASE / "data" / "index.json": dump(head),
        **{BASE / "data" / f"index-{n}.json": dump(part) for n, part in enumerate(parts, 1)},
        BASE / "data" / "encyclopedia.json": dump(render_encyclopedia(index)),
        BASE / "index.html": page,
        sitemap: render_sitemap(index, sitemap.read_text(encoding="utf-8")),
    }
    for i, venue in enumerate(index["venues"]):
        out[BASE / "venues" / venue["id"] / "index.html"] = render_venue(venue, index, i)
    return out


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--check", action="store_true", help="report stale generated files instead of writing them")
    parser.add_argument("--import", dest="checkout", type=Path, help="re-mirror the library from a checkout of the skills repository")
    parser.add_argument("--ref", default="HEAD", help="commit to import (default HEAD)")
    args = parser.parse_args()
    if args.checkout:
        import_library(args.checkout.resolve(), args.ref)

    files, source = library_files(), read_json("SOURCE.json")
    if source["files"] != len(files) or source["sha256"] != checksum(files):
        print("library/ differs from the imported commit. It is a mirror: edit the skills repository, then run --import.")
        return 1

    wanted = outputs()
    pages = BASE / "venues"
    extra = [p for p in pages.glob("*/index.html") if p not in wanted] if pages.exists() else []
    old_parts = [p for p in (BASE / "data").glob("index-*.json") if p not in wanted]
    stale = [p for p, text in wanted.items() if not p.is_file() or p.read_text(encoding="utf-8") != text]
    if args.check:
        for path in stale + extra + old_parts:
            print(f"STALE {path.relative_to(ROOT)}")
        print(f"academic skills: {'FAIL, run scripts/build_academic_skills.py' if stale or extra or old_parts else 'up to date'}")
        return 1 if stale or extra or old_parts else 0
    for path in stale:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(wanted[path], encoding="utf-8", newline="\n")
    for path in extra:
        shutil.rmtree(path.parent)
    for path in old_parts:
        path.unlink()
    print(f"academic skills: {len(stale)} written, {len(extra) + len(old_parts)} removed, {len(wanted)} total")
    return 0


if __name__ == "__main__":
    sys.exit(main())

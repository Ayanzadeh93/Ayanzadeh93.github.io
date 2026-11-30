#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.11"
# dependencies = ["pyyaml==6.0.3"]
# ///
"""Collect conference deadlines, check them against the official pages, write deadlines.json and deadlines.ics.

    uv run --script scripts/deadlines/update.py --out out [--previous old.json] [--no-verify]
    python scripts/deadlines/update.py --validate out/deadlines.json      (standard library only)

Run by .github/workflows/update-deadlines.yml, which publishes to the deadlines-data branch. Everything downloaded is
untrusted: YAML is loaded safely, archives are read in memory, only public https addresses are opened, and nothing
reaches the output without passing validate(). No date is ever guessed.
"""
from __future__ import annotations

import argparse
import concurrent.futures
import html
import io
import ipaddress
import json
import re
import socket
import sys
import tarfile
import time
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[2]
VENUES = ROOT / "claude-code-encyclopedia" / "academic-skills" / "data" / "venues.json"
SOURCES = {
    "ccfddl": {"repo": "ccfddl/ccf-deadlines", "name": "CCFDDL", "license": "MIT", "path": r"conference/([A-Z]{2}/[\w-]+)\.yml"},
    "hf": {"repo": "huggingface/ai-deadlines", "name": "Hugging Face AI Deadlines", "license": "MIT",
           "path": r"src/data/conferences/([\w-]+)\.yml"},
}
KINDS = {"abstract": "Abstract", "paper": "Paper", "rebuttal": "Author response", "notification": "Notification"}
HF_KINDS = {"abstract": "abstract", "submission": "paper", "paper": "paper", "rebuttal_end": "rebuttal", "notification": "notification"}
MAX_BYTES, AGENT = 3_000_000, "Mozilla/5.0 (compatible; deadline-updater)"
PAST, FUTURE = timedelta(days=14), timedelta(days=560)
ISO = "%Y-%m-%dT%H:%M:%SZ"
MONTHS = "January February March April May June July August September October November December".split()


# ── Network ────────────────────────────────────────────────────────────────

def public(url: str) -> bool:
    parts = urlsplit(url)
    try:
        if parts.scheme != "https" or parts.username or parts.port not in (None, 443) or not parts.hostname:
            return False
        return all(ipaddress.ip_address(i[4][0]).is_global for i in socket.getaddrinfo(parts.hostname, 443))
    except (OSError, ValueError):
        return False


class OnlyPublic(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if not public(newurl):
            raise urllib.error.URLError(f"redirect to {newurl[:80]} refused")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def get(url: str, limit: int = MAX_BYTES, timeout: int = 20) -> bytes:
    if not public(url):
        raise urllib.error.URLError("not a public https address")
    with urllib.request.build_opener(OnlyPublic).open(urllib.request.Request(url, headers={"User-Agent": AGENT}), timeout=timeout) as res:
        data = res.read(limit + 1)
    if len(data) > limit:
        raise urllib.error.URLError("too large")
    return data


def retry(work, tries: int = 3):
    for n in range(tries):
        try:
            return work()
        except (OSError, ValueError):
            if n == tries - 1:
                raise
            time.sleep(3 * (n + 1))


def download(source: str) -> dict:
    """One commit of a source, as {file: [entries]}. Broken files are skipped and counted."""
    import yaml
    spec = SOURCES[source]
    head = json.loads(retry(lambda: get(f"https://api.github.com/repos/{spec['repo']}/commits/HEAD")))
    sha = head["sha"]
    if not re.fullmatch(r"[0-9a-f]{40}", sha):
        raise ValueError("bad commit id")
    blob = retry(lambda: get(f"https://codeload.github.com/{spec['repo']}/tar.gz/{sha}", 60_000_000, 90))
    files, broken = {}, []
    with tarfile.open(fileobj=io.BytesIO(blob), mode="r:gz") as tar:
        for member in tar:
            match = re.fullmatch(r"[^/]+/" + spec["path"], member.name)
            if not match or not member.isfile() or member.size > 500_000:
                continue
            try:
                entries = yaml.safe_load(tar.extractfile(member).read())
                files[match.group(1)] = [e for e in entries or [] if isinstance(e, dict)]
            except (yaml.YAMLError, TypeError, ValueError):
                broken.append(match.group(1))
    return {"commit": sha, "date": head["commit"]["committer"]["date"], "files": files, "broken": broken}


# ── Reading the sources ────────────────────────────────────────────────────

def squash(text) -> str:
    return re.sub(r"[^a-z0-9]", "", str(text).lower())


def words(text) -> set[str]:
    skip = {"the", "of", "on", "and", "in", "for", "acm", "ieee", "international", "conference", "annual", "symposium", "ifip", "sigplan", "usenix"}
    return {w[:6] for w in re.findall(r"[a-z]+", str(text).lower())} - {s[:6] for s in skip}


def same_name(a, b) -> bool:
    x, y = words(a), words(b)
    return bool(x and y) and len(x & y) / min(len(x), len(y)) >= 0.5


def find(venue: dict, files: dict, source: str, mapping: dict) -> list[dict]:
    known = mapping.get(venue["id"], {})
    if known is None:
        return []
    if source in known:
        return files.get(known[source], [])
    key = "description" if source == "ccfddl" else "full_name"
    hits = [(f, e) for f, entries in files.items() for e in entries
            if squash(e.get("title")) == squash(venue["name"]) and same_name(e.get(key), venue["fullName"])]
    return [e for _, e in hits] if len({f for f, _ in hits}) == 1 else []


def offset(zone) -> timedelta | None:
    zone = str(zone or "").strip()
    if zone.lower() in ("aoe", "anywhere on earth"):
        return timedelta(hours=-12)
    match = re.fullmatch(r"(?:UTC|GMT)(?:([+-]\d{1,2})(?::?(\d\d))?)?", zone)
    if not match or (match.group(1) and not -12 <= int(match.group(1)) <= 14):
        return None
    sign = -1 if (match.group(1) or "").startswith("-") else 1
    return timedelta(hours=int(match.group(1) or 0), minutes=sign * int(match.group(2) or 0))


def moment(text, zone) -> tuple[str, str, str] | None:
    """(UTC time, the venue's own date, zone label), or None for TBD, unknown zones and nonsense."""
    match = re.fullmatch(r"(\d{4}-\d\d-\d\d)(?:[ T](\d\d:\d\d)(?::\d\d)?)?", str(text or "").strip())
    if not match:
        return None
    try:
        local = datetime.strptime(f"{match.group(1)} {match.group(2) or '23:59'}", "%Y-%m-%d %H:%M")
    except ValueError:
        return None
    shift = local.replace(tzinfo=ZoneInfo("America/Los_Angeles")).utcoffset() if str(zone).strip() == "PT" else offset(zone)
    if shift is None:
        return None
    label = "AoE" if shift == timedelta(hours=-12) else str(zone).strip().replace("GMT", "UTC")
    return (local - shift).strftime(ISO), local.strftime("%Y-%m-%d"), label


def clean(text, limit: int = 90) -> str:
    return re.sub(r"\s+", " ", re.sub(r"[\x00-\x1f\x7f<>]", " ", str(text or ""))).strip()[:limit]


def item(kind, text, zone, note, source) -> dict | None:
    at = moment(text, zone)
    return at and {"kind": kind, "at": at[0], "date": at[1], "zone": at[2], "note": clean(note), "source": source, "official": "unchecked"}


def editions(entries: list[dict], source: str):
    """Yield (year, link, dates, place, [items]) whatever the source's layout."""
    for entry in entries:
        if source == "ccfddl":
            for conf in entry.get("confs") or []:
                items = [item(kind, row.get(key), conf.get("timezone"), row.get("comment"), source)
                         for row in conf.get("timeline") or [] if isinstance(row, dict)
                         for key, kind in (("abstract_deadline", "abstract"), ("deadline", "paper"),
                                           ("rebuttal_deadline", "rebuttal"), ("decision_deadline", "notification"))]
                yield conf.get("year"), conf.get("link"), conf.get("date"), conf.get("place"), [i for i in items if i]
        else:
            items = [item(HF_KINDS[row["type"]], row.get("date"), row.get("timezone") or entry.get("timezone"), row.get("label"), source)
                     for row in entry.get("deadlines") or [] if isinstance(row, dict) and row.get("type") in HF_KINDS]
            place = ", ".join(str(entry[k]) for k in ("city", "country") if entry.get(k))
            yield entry.get("year"), entry.get("link"), entry.get("date"), place, [i for i in items if i]


def collect(venues: list[dict], data: dict, mapping: dict, now: datetime) -> dict:
    low, high = (now - PAST).strftime(ISO), (now + FUTURE).strftime(ISO)
    out = {}
    for venue in venues:
        found = {}
        for source, got in data.items():
            for year, link, dates, place, items in editions(find(venue, got["files"], source, mapping), source):
                if type(year) is int and items:
                    found.setdefault(source, {})[year] = (link, dates, place, items)
        main = next((s for s in ("ccfddl", "hf") if any(low <= i["at"] <= high for e in found.get(s, {}).values() for i in e[3])), None)
        if not main:
            continue
        rows = []
        for year, (link, dates, place, items) in sorted(found[main].items()):
            kept = [i for i in items if low <= i["at"] <= high]
            if not kept:
                continue
            other = [i for s in found if s != main for i in found[s].get(year, (0, 0, 0, []))[3]]
            for i in kept:
                rivals = sorted({o["date"] for o in other if o["kind"] == i["kind"]})
                if rivals and i["date"] not in rivals and min(abs((datetime.fromisoformat(r) - datetime.fromisoformat(i["date"])).days) for r in rivals) <= 45:
                    i["differs"] = rivals[:3]
            link = str(link or "")
            lost = venue.get("lostHost")
            host = re.sub(r"^www\.", "", urlsplit(link).hostname or "") if re.fullmatch(r"https?://[^\s\"'<>]+", link) else ""
            if not host or host == lost:
                link = venue.get("site") or venue["call"]
            rows.append({"year": year, "dates": clean(dates), "place": clean(place), "link": link.replace("http://", "https://", 1),
                         "items": sorted(kept, key=lambda i: (i["at"], i["kind"]))})
        if rows:
            out[venue["id"]] = {"name": venue["name"], "editions": rows}
    return out


# ── Checking the official pages ────────────────────────────────────────────

def page_text(raw: bytes) -> str:
    """What a reader sees: no comments, scripts or struck-through dates."""
    text = re.sub(r"(?s)<!--.*?-->", " ", raw.decode("utf-8", "replace"))
    text = re.sub(r"(?is)<(script|style|noscript|del|s|strike)\b[^>]*>.*?</\1\s*>", " ", text)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", text)))


def states(text: str, date: str) -> bool:
    """Does the page give this date together with its year?"""
    y, m, d = (int(x) for x in date.split("-"))
    month = rf"(?:{MONTHS[m - 1]}|{MONTHS[m - 1][:3]}{'t' if m == 9 else ''}\.?|{MONTHS[m - 1][:3]}\.?)"
    day = rf"(?<!\d)0?{d}(?:st|nd|rd|th)?(?!\d)"
    forms = (rf"\b{month}\s+{day},?\s+{y}\b", rf"{day}\s+(?:of\s+)?{month},?\s+{y}\b", rf"\b{y}[-/.]0?{m}[-/.]0?{d}(?!\d)",
             rf"(?<!\d)0?{d}\.0?{m}\.{y}\b")
    return any(re.search(f, text, re.I) for f in forms)


def official_text(links: list[str]) -> str | None:
    texts, queue, seen = [], list(dict.fromkeys(links)), set()
    while queue and len(seen) < 7:
        url = queue.pop(0)
        if url in seen:
            continue
        seen.add(url)
        try:
            raw = get(url)
        except (OSError, ValueError):
            continue
        texts.append(page_text(raw))
        if len(seen) <= len(links):
            for href in re.findall(r'href="([^"#]+)"', raw.decode("utf-8", "replace")):
                target = urljoin(url, html.unescape(href))
                if (urlsplit(target).hostname == urlsplit(url).hostname and target.startswith("https://")
                        and re.search(r"date|deadline|cfp|call|paper|submi", urlsplit(target).path, re.I)
                        and not re.search(r"\.(pdf|zip|png|jpe?g|css|js|ics)$", urlsplit(target).path, re.I)):
                    queue.append(target)
    return " ".join(texts) if texts else None


def verify(found: dict, venues: list[dict], reader=official_text) -> None:
    home = {v["id"]: v.get("site") or v["call"] for v in venues}

    def check(job):
        vid, edition = job
        links = [edition["link"]] + ([home[vid]] if str(edition["year"]) in home[vid] else [])
        text = reader(links)
        for i in edition["items"]:
            i["official"] = "unreachable" if text is None else "confirmed" if states(text, i["date"]) else "not-found"

    with concurrent.futures.ThreadPoolExecutor(12) as pool:
        list(pool.map(check, [(vid, e) for vid, v in found.items() for e in v["editions"]]))


# ── Publishing ─────────────────────────────────────────────────────────────

def changes(old: dict, new: dict, now: datetime) -> list[dict]:
    """Deadlines that moved or appeared since the last run, newest first."""
    log = []
    for vid, venue in new["venues"].items():
        before = {e["year"]: e for e in old.get("venues", {}).get(vid, {}).get("editions", [])}
        for edition in venue["editions"]:
            past = before.get(edition["year"], {}).get("items", [])
            for kind in KINDS:
                a = sorted({i["date"] for i in past if i["kind"] == kind})
                b = sorted({i["date"] for i in edition["items"] if i["kind"] == kind})
                gone, fresh = [d for d in a if d not in b and d >= now.strftime("%Y-%m-%d")], [d for d in b if d not in a]
                for n, date in enumerate(fresh):
                    if date >= now.strftime("%Y-%m-%d"):
                        log.append({"on": now.strftime(ISO), "venue": vid, "name": venue["name"], "year": edition["year"],
                                    "kind": kind, "from": gone[n] if n < len(gone) else "", "to": date})
    return (log + old.get("changes", []))[:60] if old else []


def validate(data) -> list[str]:
    """Problems that must stop a publish. The browser applies the same rules again."""
    bad = []

    def need(ok, what):
        if not ok and len(bad) < 20:
            bad.append(what)
    try:
        need(set(data) == {"version", "generated", "sources", "venues", "changes"}, "top-level keys")
        need(data["version"] == 1, "version")
        datetime.strptime(data["generated"], ISO)
        known = {v["id"] for v in json.loads(VENUES.read_text(encoding="utf-8"))["venues"]}
        for vid, venue in data["venues"].items():
            need(vid in known, f"unknown venue {vid[:30]}")
            for e in venue["editions"]:
                need(type(e["year"]) is int and 2020 <= e["year"] <= 2040, f"{vid}: year")
                need(re.fullmatch(r"https://[^\s\"'<>]{4,300}", e["link"]), f"{vid}: link")
                need(all(len(e[k]) <= 90 and not re.search(r"[<>\x00-\x1f]", e[k]) for k in ("dates", "place")), f"{vid}: text")
                need(0 < len(e["items"]) <= 40, f"{vid}: items")
                for i in e["items"]:
                    need(i["kind"] in KINDS, f"{vid}: kind")
                    at = datetime.strptime(i["at"], ISO)
                    gap = at - datetime.strptime(i["date"], "%Y-%m-%d")
                    need(timedelta(days=-1) <= gap <= timedelta(days=2), f"{vid}: date and time disagree")
                    need(abs(at.year - e["year"]) <= 2, f"{vid}: {i['at']} is far from edition {e['year']}")
                    need(i["official"] in ("confirmed", "not-found", "unreachable", "unchecked") and i["source"] in SOURCES, f"{vid}: status")
                    need(len(i["note"]) <= 90 and not re.search(r"[<>\x00-\x1f]", i["note"]) and len(i["zone"]) <= 10, f"{vid}: note")
        need(len(data["venues"]) >= 10, "fewer than 10 venues")
        need(len(data["changes"]) <= 60 and all(c["kind"] in KINDS and c["venue"] in known for c in data["changes"]), "changes")
    except (KeyError, TypeError, ValueError, AttributeError) as error:
        bad.append(f"malformed: {error!r}"[:120])
    return bad


def regressions(old: dict, new: dict) -> list[str]:
    """A sudden loss means a source broke, so keep what is published."""
    if not old:
        return []
    today = new["generated"]
    count = lambda d: sum(i["at"] > today for v in d["venues"].values() for e in v["editions"] for i in e["items"])
    bad = []
    if count(new) < 0.7 * count(old):
        bad.append(f"upcoming dates fell from {count(old)} to {count(new)}")
    if len(new["venues"]) < 0.7 * len(old["venues"]):
        bad.append(f"venues fell from {len(old['venues'])} to {len(new['venues'])}")
    moved = [c for c in new["changes"] if c["on"] == today and c["from"] and
             abs((datetime.fromisoformat(c["to"]) - datetime.fromisoformat(c["from"])).days) > 5]
    if len(moved) > 15:
        bad.append(f"{len(moved)} deadlines moved at once")
    return bad


def calendar(data: dict) -> str:
    esc = lambda t: re.sub(r"([\;,])", r"\\\1", t)
    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ayanzadeh.com//deadlines//EN", "X-WR-CALNAME:Conference deadlines",
             "REFRESH-INTERVAL;VALUE=DURATION:PT12H"]
    for vid, venue in data["venues"].items():
        for e in venue["editions"]:
            for n, i in enumerate(e["items"]):
                stamp = i["at"].replace("-", "").replace(":", "")
                lines += ["BEGIN:VEVENT", f"UID:{vid}-{e['year']}-{i['kind']}-{n}@ayanzadeh.com",
                          "DTSTAMP:" + data["generated"].replace("-", "").replace(":", ""), "DTSTART:" + stamp, "DTEND:" + stamp,
                          "SUMMARY:" + esc(f"{venue['name']} {e['year']}: {KINDS[i['kind']]}"),
                          "DESCRIPTION:" + esc(("Found on the official page. " if i["official"] == "confirmed" else "Not confirmed on the official page. ") + e["link"]),
                          "URL:" + e["link"], "END:VEVENT"]
    folded = []
    for line in lines + ["END:VCALENDAR"]:
        raw = line.encode()
        while len(raw) > 73:
            cut = 73
            while raw[cut] & 0xC0 == 0x80:
                cut -= 1
            folded.append(raw[:cut].decode())
            raw = b" " + raw[cut:]
        folded.append(raw.decode())
    return "\r\n".join(folded) + "\r\n"


def summary(data: dict, total: int, missing: list[str], notes: list[str]) -> str:
    items = [i for v in data["venues"].values() for e in v["editions"] for i in e["items"] if i["at"] > data["generated"]]
    tally = {s: sum(i["official"] == s for i in items) for s in ("confirmed", "not-found", "unreachable", "unchecked")}
    lines = [f"## {len(items)} upcoming dates for {len(data['venues'])} of {total} venues", "",
             " · ".join(f"{k}: {n}" for k, n in tally.items()), "", "| Changed | From | To |", "|---|---|---|"]
    lines += [f"| {c['name']} {c['year']} {c['kind']} | {c['from'] or 'new'} | {c['to']} |" for c in data["changes"] if c["on"] == data["generated"]]
    clash = [f"- {v['name']} {e['year']} {i['kind']}: {i['date']}, also given as {', '.join(i['differs'])}"
             for v in data["venues"].values() for e in v["editions"] for i in e["items"] if i.get("differs") and i["at"] > data["generated"]]
    return "\n".join(lines + ["", "### Sources disagree", *(clash or ["none"]), "", "### No upcoming date found", ", ".join(missing) or "none",
                              "", *[f"- {n}" for n in notes]]) + "\n"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--out", type=Path)
    parser.add_argument("--previous", type=Path)
    parser.add_argument("--no-verify", action="store_true")
    parser.add_argument("--force", action="store_true", help="publish although a regression check objects")
    parser.add_argument("--validate", type=Path)
    args = parser.parse_args()
    if args.validate:
        bad = validate(json.loads(args.validate.read_text(encoding="utf-8")))
        print("\n".join(bad) or "deadlines: valid")
        return bool(bad)
    if not args.out:
        parser.error("--out or --validate is needed")
    now = datetime.now(timezone.utc).replace(microsecond=0)
    venues = json.loads(VENUES.read_text(encoding="utf-8"))["venues"]
    mapping = json.loads((Path(__file__).parent / "map.json").read_text(encoding="utf-8"))
    old = json.loads(args.previous.read_text(encoding="utf-8")) if args.previous and args.previous.is_file() and args.previous.stat().st_size else {}
    if old and validate(old):
        print("the published file does not validate, so it is not compared with")
        old = {}
    data, notes = {"ccfddl": download("ccfddl")}, []
    try:
        data["hf"] = download("hf")
    except (OSError, ValueError, KeyError, tarfile.TarError) as error:
        notes.append(f"second source unavailable: {error}"[:150])
    notes += [f"{s}: unreadable {', '.join(d['broken'])}" for s, d in data.items() if d["broken"]]
    found = collect(venues, data, mapping, now)
    if not args.no_verify:
        verify(found, venues)
    new = {"version": 1, "generated": now.strftime(ISO), "venues": found, "changes": [], "sources": [
        {"id": s, "name": SOURCES[s]["name"], "url": f"https://github.com/{SOURCES[s]['repo']}", "license": SOURCES[s]["license"],
         "commit": d["commit"], "date": d["date"]} for s, d in data.items()]}
    new["changes"] = changes(old, new, now)
    bad = validate(new) + ([] if args.force else regressions(old, new))
    args.out.mkdir(parents=True, exist_ok=True)
    (args.out / "summary.md").write_text(summary(new, len(venues), [v["name"] for v in venues if v["id"] not in found], notes)
                                         + "".join(f"\n**Stopped:** {b}\n" for b in bad), encoding="utf-8")
    if bad:
        print("not written:", *bad, sep="\n  ")
        return 1
    (args.out / "deadlines.json").write_text(json.dumps(new, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    (args.out / "deadlines.ics").write_bytes(calendar(new).encode("utf-8"))
    print(f"{len(found)} venues written")
    return 0


if __name__ == "__main__":
    sys.exit(main())

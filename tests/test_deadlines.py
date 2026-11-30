#!/usr/bin/env python3
"""The deadline updater against made-up sources. No network, standard library only."""
import copy
import json
import sys
import unittest
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts" / "deadlines"))
import update as u  # noqa: E402

NOW = datetime(2026, 11, 30, tzinfo=timezone.utc)
SNAPSHOT = json.loads((ROOT / "claude-code-encyclopedia/academic-skills/data/deadlines.json").read_text(encoding="utf-8"))
VENUES = [{"id": "icml", "name": "ICML", "fullName": "International Conference on Machine Learning", "call": "https://icml.cc/"},
          {"id": "fse", "name": "FSE", "fullName": "ACM International Conference on the Foundations of Software Engineering", "call": "https://f.org/"}]


def ccf(title="ICML", about="International Conference on Machine Learning", date="2027-01-28 23:59:59", zone="AoE", link="https://icml.cc/2027"):
    return [{"title": title, "description": about, "confs": [{"year": 2027, "link": link, "timezone": zone, "date": "July", "place": "Seoul",
             "timeline": [{"deadline": date, "abstract_deadline": "TBD", "comment": "<b>x</b>\n"}]}]}]


def run(files, hf=None, mapping=None):
    return u.collect(VENUES, {"ccfddl": {"files": files}, "hf": {"files": hf or {}}}, mapping or {}, NOW)


class Times(unittest.TestCase):
    def test_zones(self):
        for zone, want in (("AoE", "2027-01-29T11:59:00Z"), ("UTC-12", "2027-01-29T11:59:00Z"), ("UTC", "2027-01-28T23:59:00Z"),
                           ("UTC+8", "2027-01-28T15:59:00Z"), ("PT", "2027-01-29T07:59:00Z"), ("UTC+5:30", "2027-01-28T18:29:00Z")):
            self.assertEqual(u.moment("2027-01-28 23:59:59", zone)[0], want, zone)
        self.assertEqual(u.moment("2027-07-01 23:59:59", "PT")[0], "2027-07-02T06:59:00Z")

    def test_never_guesses(self):
        for text, zone in (("TBD", "AoE"), ("2027-02-30 23:59:59", "AoE"), ("2027-01-28 25:00:00", "AoE"), ("2027-01-28 23:59:59", "Mars"),
                           ("2027-01-28 23:59:59", None), ("2027-01-28 23:59:59", "UTC+99"), (None, "AoE"), ("28 Jan", "AoE")):
            self.assertIsNone(u.moment(text, zone), (text, zone))


class Matching(unittest.TestCase):
    def test_by_title_and_meaning(self):
        self.assertIn("icml", run({"AI/icml": ccf()}))
        self.assertEqual(run({"SC/fse": ccf("FSE", "Fast Software Encryption")}).get("fse"), None)

    def test_ambiguous_title_is_left_out(self):
        self.assertEqual(run({"AI/a": ccf(), "AI/b": ccf()}), {})

    def test_map_wins(self):
        self.assertIn("icml", run({"XX/y": ccf("Other", "Nothing alike")}, mapping={"icml": {"ccfddl": "XX/y"}}))
        self.assertEqual(run({"AI/icml": ccf()}, mapping={"icml": None}), {})

    def test_map_names_real_venues(self):
        known = {v["id"] for v in json.loads(u.VENUES.read_text(encoding="utf-8"))["venues"]}
        mapping = json.loads((ROOT / "scripts/deadlines/map.json").read_text(encoding="utf-8"))
        self.assertEqual(set(mapping) - known, {"_comment"})

    def test_text_and_links_are_cleaned(self):
        e = run({"AI/icml": ccf(link="javascript:alert(1)")})["icml"]["editions"][0]
        self.assertEqual((e["link"], e["items"][0]["note"]), ("https://icml.cc/", "b x /b"))

    def test_lost_domain_is_not_linked(self):
        VENUES[0]["lostHost"] = "bad.org"
        try:
            self.assertEqual(run({"AI/icml": ccf(link="https://www.bad.org/x")})["icml"]["editions"][0]["link"], "https://icml.cc/")
        finally:
            del VENUES[0]["lostHost"]

    def test_second_source_fills_and_contradicts(self):
        hf = [{"title": "ICML", "full_name": VENUES[0]["fullName"], "year": 2027, "link": "https://icml.cc/", "deadlines": [
            {"type": "submission", "date": "2027-01-27 23:59:59", "timezone": "AoE"}, {"type": "camera_ready", "date": "2027-06-01 00:00:00", "timezone": "AoE"}]}]
        both = run({"AI/icml": ccf()}, {"icml": hf})["icml"]["editions"][0]["items"]
        self.assertEqual([(i["source"], i["differs"]) for i in both], [("ccfddl", ["2027-01-27"])])
        self.assertEqual([i["source"] for i in run({}, {"icml": hf})["icml"]["editions"][0]["items"]], ["hf"])

    def test_junk_entries(self):
        for conf in ({"year": "2027"}, {"year": 2027, "timeline": ["x"]}, {"year": 2027, "timeline": None}, {}):
            self.assertEqual(run({"AI/icml": [{"title": "ICML", "description": VENUES[0]["fullName"], "confs": [conf]}]}), {})


class Official(unittest.TestCase):
    def test_forms(self):
        for text in ("January 28, 2027", "28 Jan 2027", "Jan. 28th 2027", "2027-01-28", "2027/1/28", "28.01.2027", "Jan 28, 2027 AoE"):
            self.assertTrue(u.states("Due " + text + ".", "2027-01-28"), text)
        self.assertTrue(u.states("Sept. 8, 2027", "2027-09-08"))

    def test_near_misses(self):
        for text in ("January 28, 2026", "January 8, 2027", "January 2, 2027", "January 28", "June 28, 2027", "2027-01-280", "128 Jan 2027"):
            self.assertFalse(u.states("Due " + text + ".", "2027-01-28"), text)

    def test_struck_and_hidden_dates_do_not_count(self):
        for raw in ("<del>January 28, 2027</del>", "<!-- January 28, 2027 -->", "<s class=x>January 28, 2027</s>", "<script>January 28, 2027</script>"):
            self.assertFalse(u.states(u.page_text(raw.encode()), "2027-01-28"), raw)
        self.assertTrue(u.states(u.page_text(b"<b>January</b> 28,&nbsp;2027"), "2027-01-28"))
        self.assertTrue(u.states(u.page_text(b"<span>January 28, 2027</span><strong>x</strong>"), "2027-01-28"))

    def test_outcomes(self):
        for text, want in ((None, "unreachable"), ("nothing", "not-found"), ("January 28, 2027", "confirmed")):
            found = run({"AI/icml": ccf()})
            u.verify(found, VENUES, lambda links: text)
            self.assertEqual(found["icml"]["editions"][0]["items"][0]["official"], want)

    def test_only_public_https(self):
        for url in ("http://example.com/", "https://127.0.0.1/", "https://localhost/", "https://169.254.169.254/", "https://10.0.0.1/", "https://[::1]/",
                    "file:///etc/passwd", "https://u:p@example.com/", "https://1.1.1.1:8443/", "https://"):
            self.assertFalse(u.public(url), url)
        with self.assertRaises(OSError):
            u.OnlyPublic().redirect_request(None, None, 302, "", {}, "https://127.0.0.1/")


class Publishing(unittest.TestCase):
    def broken(self, edit):
        data = copy.deepcopy(SNAPSHOT)
        edit(data, next(iter(data["venues"].values()))["editions"][0])
        return u.validate(data)

    def test_snapshot_is_valid(self):
        self.assertEqual(u.validate(SNAPSHOT), [])

    def test_bad_files_are_refused(self):
        for name, edit in {
            "script link": lambda d, e: e.update(link="javascript:alert(1)"), "http link": lambda d, e: e.update(link="http://x.org/"),
            "markup": lambda d, e: e["items"][0].update(note="<img>"), "long": lambda d, e: e.update(place="x" * 91),
            "kind": lambda d, e: e["items"][0].update(kind="x"), "status": lambda d, e: e["items"][0].update(official="yes"),
            "date": lambda d, e: e["items"][0].update(date="2031-01-01"), "time": lambda d, e: e["items"][0].update(at="soon"),
            "year": lambda d, e: e.update(year="2027"), "far": lambda d, e: e.update(year=2035), "empty": lambda d, e: e.update(items=[]),
            "unknown venue": lambda d, e: d["venues"].update({"../x": {"name": "x", "editions": []}}), "few": lambda d, e: d.update(venues={}),
            "extra key": lambda d, e: d.update(x=1), "missing": lambda d, e: e.pop("items"), "version": lambda d, e: d.update(version=2),
        }.items():
            self.assertTrue(self.broken(edit), name)
        for junk in (None, [], {}, "x", {"version": 1}):
            self.assertTrue(u.validate(junk))

    def test_moves_are_logged(self):
        old = {"venues": run({"AI/icml": ccf()}), "changes": [{"on": "older"}]}
        new = {"venues": run({"AI/icml": ccf(date="2027-01-30 23:59:59")})}
        log = u.changes(old, new, NOW)
        self.assertEqual((log[0]["from"], log[0]["to"], log[1]), ("2027-01-28", "2027-01-30", {"on": "older"}))
        self.assertEqual(u.changes(old, old, NOW), [{"on": "older"}])
        self.assertEqual(u.changes({}, new, NOW), [])

    def test_collapse_stops_the_publish(self):
        half = copy.deepcopy(SNAPSHOT)
        half["venues"] = dict(list(half["venues"].items())[:20])
        self.assertTrue(u.regressions(SNAPSHOT, half))
        self.assertEqual(u.regressions(SNAPSHOT, SNAPSHOT), [])
        self.assertEqual(u.regressions({}, half), [])
        wild = copy.deepcopy(SNAPSHOT)
        wild["changes"] = [{"on": wild["generated"], "from": "2027-01-01", "to": "2027-03-01"}] * 16
        self.assertTrue(u.regressions(SNAPSHOT, wild))

    def test_calendar(self):
        text = u.calendar(SNAPSHOT)
        self.assertEqual(text.count("BEGIN:VEVENT"), sum(len(e["items"]) for v in SNAPSHOT["venues"].values() for e in v["editions"]))
        self.assertTrue(all(len(line.encode()) <= 75 for line in text.split("\r\n")))
        uids = [line for line in text.split("\r\n") if line.startswith("UID:")]
        self.assertEqual(len(uids), len(set(uids)))

    def test_workflow_is_locked_down(self):
        path = ROOT / ".github" / "workflows" / "update-deadlines.yml"
        if not path.is_file():
            self.skipTest("the workflow is added separately")
        text = path.read_text(encoding="utf-8")
        for line in text.splitlines():
            if "uses:" in line:
                self.assertRegex(line, r"@[0-9a-f]{40} # v", line)
        self.assertEqual(text.count("contents: write"), 1)
        self.assertNotIn("HEAD:refs/heads/main", text)
        self.assertIn("\npermissions: {}\n", text)


if __name__ == "__main__":
    unittest.main()

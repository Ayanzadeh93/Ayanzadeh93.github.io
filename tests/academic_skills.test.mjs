/* Search, filters, install commands and the Markdown reader, against the real
   index.   node --test tests/academic_skills.test.mjs */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync, existsSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";

const base = join(dirname(fileURLToPath(import.meta.url)), "..", "claude-code-encyclopedia", "academic-skills");
/* The site serves plain .js modules and has no package.json, so load them by data URL. */
const load = file => import("data:text/javascript;base64," + readFileSync(join(base, "assets", file)).toString("base64"));
const core = await load("core.js");
const md = await load("markdown.js");
const index = JSON.parse(readFileSync(join(base, "data", "index.json"), "utf8"));
const lib = core.buildLibrary(index);

const venues = (q, f) => core.search(lib, q, f).groups.sort(core.SORTS.best).map(g => g.venue.id);
const stages = (q, f) => new Set(core.search(lib, q, f).skills.map(s => s.stage && s.stage.id));

test("every venue is found by its own name, first", () => {
  for (const v of lib.venues) assert.equal(venues(v.name)[0], v.id, v.name);
});
test("every alias reaches its venue", () => {
  for (const v of lib.venues) for (const a of v.aliases) assert.ok(venues(a).includes(v.id), `${a} -> ${v.id}: ${venues(a)}`);
});
test("every venue is found by its full name", () => {
  for (const v of lib.venues) assert.ok(venues(v.fullName).includes(v.id), v.fullName);
});
test("a venue name does not list venues that only mention it as a sibling", () => {
  assert.deepEqual(venues("iccv"), ["iccv"]);
  assert.deepEqual(venues("osdi"), ["osdi"]);
  assert.deepEqual(new Set(venues("chi")), new Set(["chi", "chi-access"]));
});
test("two venue names widen the search, other words narrow it", () => {
  assert.deepEqual(new Set(venues("cvpr iccv rebuttal")), new Set(["cvpr", "iccv"]));
  assert.deepEqual(stages("cvpr iccv rebuttal"), new Set(["author-response"]));
});
test("rank words and rank fields filter exactly", () => {
  const count = q => venues(q).length;
  assert.equal(count("A*"), 62);
  assert.equal(count("core:A*"), 62);
  assert.equal(count("core a*"), 62);
  assert.equal(count("core:A"), 11);
  assert.equal(count("rank a"), 11);
  assert.equal(count("core:B"), 0);
  assert.equal(count("core b"), 0);
  assert.equal(count("core:a*,a"), 73);
  assert.equal(count("ccf:A"), lib.venues.filter(v => v.ccf.rank === "A").length);
  assert.equal(count("ccf b"), lib.venues.filter(v => v.ccf.rank === "B").length);
  assert.equal(count("new:2026"), 6);
  assert.ok(venues("core:A* ccf:B").every(id => { const v = lib.byVenue.get(id); return v.core.rank === "A*" && v.ccf.rank === "B"; }));
});
test("the article 'a' is not the rank A", () => {
  assert.equal(venues("a poster for a vision venue").includes("cvpr"), true);
});
test("natural queries", () => {
  assert.deepEqual(new Set(venues("A* security")), new Set(["ccs", "crypto", "eurocrypt", "ndss", "sp", "usenix-security"]));
  assert.deepEqual(new Set(venues("accessibility poster")).has("assets"), true);
  assert.deepEqual(stages("camera ready neurips"), new Set(["camera-ready"]));
  assert.equal(venues("oakland")[0], "sp");
  assert.equal(venues("s&p")[0], "sp");
  assert.equal(venues("IEEE S&P")[0], "sp");
  assert.equal(venues("nips")[0], "neurips");
  assert.equal(venues("NeurIPS page limit")[0], "neurips");
  assert.equal(venues("usenix security rebuttal")[0], "usenix-security");
  assert.ok(venues("robot").includes("icra"));
});
test("every skill is found by its exact name", () => {
  for (const s of lib.skills) assert.ok(core.search(lib, s.name, {}).skills.includes(s), s.name);
});
test("typing a name letter by letter never loses the venue", () => {
  for (const id of ["cvpr", "neurips", "siggraph", "usenix-security", "mobicom"]) {
    const name = lib.byVenue.get(id).name.toLowerCase();
    for (let n = 2; n <= name.length; n++) assert.ok(venues(name.slice(0, n)).includes(id), name.slice(0, n));
  }
});
test("hostile and empty queries do not throw", () => {
  for (const q of ["", " ", "((((", "a*b+c[", "\\", "core:", "ccf:z", "core:<script>", "‮​", "x".repeat(5000), "constructor", "__proto__", "core:constructor", "ccf:toString", null, undefined])
    assert.doesNotThrow(() => { core.search(lib, q, {}); core.suggest(lib, q); });
  assert.equal(core.parseQuery("core:constructor").core.size, 0);
  assert.equal(core.parseQuery("ccf constructor").ccf.size, 0);
});
test("a typo suggests the venue", () => {
  assert.ok(core.suggest(lib, "nuerips").some(v => v.id === "neurips"));
  assert.ok(core.suggest(lib, "siggrpah").some(v => v.id === "siggraph"));
  assert.ok(core.suggest(lib, "cvrp").some(v => v.id === "cvpr"));
});
test("facet counts add up to the result they promise", () => {
  const none = {};
  const by = core.facetCounts(lib, "", none, "core", s => core.coreFacet(s.venue));
  assert.equal(by.venues.get("A*"), 62);
  assert.equal(by.venues.get("A"), 11);
  assert.equal(by.venues.get("other"), 9);
  for (const area of lib.areas) {
    const shown = venues("", { area: new Set([area.id]) }).length;
    const promised = core.facetCounts(lib, "", {}, "area", s => s.venue && s.venue.area).venues.get(area.id);
    assert.equal(shown, promised, area.id);
  }
});

/* ---------- install commands ---------- */
test("the POSIX command installs every file where the agent looks", { skip: process.platform === "win32" }, () => {
  const library = join(base, "library");
  const pick = [lib.byKey.get("cvpr-submission"), lib.byKey.get("skills/shared/rebuttal"), lib.byKey.get("skills/shared/literature")];
  const sets = pick.map(s => [s]).concat([lib.byVenue.get("acl").skills, lib.byVenue.get("arr").skills]);
  for (const agent of Object.keys(core.AGENTS)) for (const scope of ["user", "project"]) for (const set of sets) {
    const home = mkdtempSync(join(tmpdir(), "ac-"));
    const cmd = core.installCommand(set, { agent, scope, os: "mac", base: pathToFileURL(library).href + "/" });
    execFileSync("/bin/sh", ["-ec", cmd], { cwd: home, env: { PATH: process.env.PATH, HOME: home }, stdio: "pipe" });
    const root = join(home, scope === "user" ? core.AGENTS[agent].user : core.AGENTS[agent].project);
    assert.deepEqual(readdirSync(root).sort(), set.map(s => s.name).sort());
    for (const s of set) {
      assert.equal(readFileSync(join(root, s.name, "SKILL.md"), "utf8"), readFileSync(join(library, s.path, "SKILL.md"), "utf8"));
      assert.equal(existsSync(join(root, s.name, "references", "sources.md")), s.sources);
    }
  }
});
test("commands point at the public library and contain only safe characters", () => {
  for (const s of lib.skills) {
    assert.match(s.path, /^[a-z0-9/-]+$/);
    assert.match(s.name, /^[a-z0-9-]+$/);
    assert.ok(existsSync(join(base, "library", s.path, "SKILL.md")), s.path);
    assert.equal(existsSync(join(base, "library", s.path, "references", "sources.md")), s.sources, s.path);
    assert.equal(existsSync(join(base, "library", s.path, "README.md")), s.readme, s.path);
  }
  const win = core.installCommand([lib.byKey.get("cvpr-submission")], { os: "win" });
  assert.match(win, /\$root = "\$HOME\\\.claude\\skills"/);
  assert.match(win, /-OutFile "\$root\\cvpr-submission\\references\\sources\.md"/);
  assert.ok(win.includes(core.SITE_BASE + "packs/cvpr/skills/cvpr-submission/SKILL.md"));
});

/* ---------- Markdown ---------- */
const flat = nodes => JSON.stringify(nodes);
test("Markdown: the constructs the library uses", () => {
  const tree = md.parse("# T\n\nA **b** `c` [d](https://e.org/x_(y)).\n\n| a | b |\n|---|---|\n| `x|y` | 2 |\n\n- one\n  - two\n- three\n\n1. x\n2. y\n\n```bash\na | b\n```\n\n> q");
  assert.deepEqual(tree.map(n => n.t), ["h", "p", "table", "ul", "ol", "pre", "quote"]);
  assert.equal(tree[1].c.find(n => n.t === "link").href, "https://e.org/x_(y)");
  assert.equal(tree[2].rows[0][0][0].v, "x|y");
  assert.equal(tree[3].items.length, 2);
  assert.equal(tree[5].v, "a | b");
});
test("Markdown: markup in a file stays text", () => {
  const out = flat(md.parse('<img src=x onerror=alert(1)>\n\n<script>alert(1)</script>\n\n[x](javascript:alert(1))'));
  assert.ok(out.includes("<script>"));
  assert.equal(core.resolveLink("packs/cvpr/README.md", "javascript:alert(1)"), null);
  assert.equal(core.resolveLink("packs/cvpr/README.md", "JaVaScRiPt:alert(1)"), null);
  assert.equal(core.resolveLink("packs/cvpr/README.md", "data:text/html,x"), null);
  assert.equal(core.resolveLink("packs/cvpr/README.md", "//evil.example"), null);
  assert.equal(core.resolveLink("packs/cvpr/README.md", "../../../../etc/passwd"), null);
});
test("Markdown: relative links resolve inside the library", () => {
  assert.equal(core.resolveLink("packs/cvpr/README.md", "../by-rank/").path, "packs/by-rank");
  assert.equal(core.resolveLink("packs/cvpr/README.md", "skills/cvpr-oral/").path, "packs/cvpr/skills/cvpr-oral");
});
test("Markdown: every file in the library parses, quickly, with no text lost", () => {
  const words = node => Array.isArray(node) ? node.map(words).join(" ")
    : node && node.t === "link" && node.c.length === 1 && node.c[0].v === node.href && /^http/.test(node.href) ? node.href
    : node && typeof node === "object" ? Object.entries(node).filter(([k]) => !["t", "n", "start", "lang"].includes(k)).map(([, v]) => words(v)).join(" ")
    : typeof node === "string" ? node : "";
  const bag = text => (text.match(/[A-Za-z0-9]{4,}/g) || []).length;
  const started = Date.now();
  let files = 0;
  const walk = dir => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (p.endsWith(".md")) {
        files++;
        const body = md.splitFrontmatter(readFileSync(p, "utf8")).body.replace(/^([ \t]*```+)[ \t]*\w+[ \t]*$/gm, "$1");
        assert.equal(bag(words(md.parse(body))), bag(body), p);
      }
    }
  };
  walk(join(base, "library"));
  assert.equal(files, 3540);
  assert.ok(Date.now() - started < 20000);
});
test("Markdown: pathological input finishes", () => {
  const started = Date.now();
  for (const s of ["[".repeat(4000), "*".repeat(4000), "`".repeat(4000), "**a".repeat(1500), "[a](".repeat(1500), "|".repeat(4000) + "\n|---|"]) md.parse(s);
  assert.ok(Date.now() - started < 8000, String(Date.now() - started));
});

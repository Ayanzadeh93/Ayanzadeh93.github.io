/* Search, filters, install commands and the Markdown reader, against the real
   index and tests/fixtures/academic_venues.tsv (its header says what is independent).
     node --test tests/academic_skills.test.mjs
   The finder in a real browser is tests/academic_skills_smoke.js. */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, chmodSync, existsSync, readdirSync, rmSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";

const here = dirname(fileURLToPath(import.meta.url));
const base = join(here, "..", "claude-code-encyclopedia", "academic-skills");
const asset = file => readFileSync(join(base, "assets", file), "utf8");
/* The site serves plain .js modules and has no package.json, so load them by data URL. */
const load = file => import("data:text/javascript;base64," + Buffer.from(asset(file)).toString("base64"));
const core = await load("core.js");
const md = await load("markdown.js");
const loader = await load("load.js");
const dataFile = name => JSON.parse(readFileSync(join(base, "data", name), "utf8"));
const head = dataFile("index.json");
const parts = Array.from({ length: head.parts }, (_, i) => dataFile(`index-${i + 1}.json`));
const index = loader.joinIndex(head, parts);
const stageData = JSON.parse(readFileSync(join(base, "data", "stages.json"), "utf8"));
const encyclopedia = JSON.parse(readFileSync(join(base, "data", "encyclopedia.json"), "utf8"));
const lib = core.buildLibrary(index);

const FIX = readFileSync(join(here, "fixtures", "academic_venues.tsv"), "utf8").split("\n")
  .filter(line => line && !line.startsWith("#") && !line.startsWith("id\t"))
  .map(line => line.split("\t"))
  .map(([id, name, area, kind, y2018, y2020, y2021, y2023, y2026, ccf, page, length]) =>
    ({ id, name, area, kind, history: [y2018, y2020, y2021, y2023, y2026], core: /^(A\*|A)$/.test(y2026) ? y2026 : "other", ccf: ccf === "-" ? "none" : ccf, page, length }));
const fixture = new Map(FIX.map(v => [v.id, v]));

const run = (q, f) => core.search(lib, q, f || {});
const venues = (q, f) => run(q, f).groups.sort(core.SORTS.best).map(g => g.venue.id);
const stages = (q, f) => new Set(run(q, f).skills.map(s => s.stage && s.stage.id));
const same = (a, b, message) => assert.deepEqual([...a].sort(), [...b].sort(), message);
const where = test => FIX.filter(test).map(v => v.id);

/* ---------- loading ---------- */
/* Runs loadIndex against made-up files, and returns what it fetched as well. */
async function loadWith(answer) {
  const real = globalThis.fetch, asked = [];
  globalThis.fetch = async (path, { cache }) => {
    asked.push(`${cache} ${path}`);
    const body = answer(path, cache);
    return { ok: body !== null, status: body === null ? 404 : 200, json: async () => structuredClone(body) };
  };
  try { return { asked, index: await loader.loadIndex() }; }
  catch (error) { return { asked, error: String(error.message) }; }
  finally { globalThis.fetch = real; }
}
const served = path => path === "data/index.json" ? head : parts[Number(/^data\/index-(\d+)\.json/.exec(path)[1]) - 1];
const other = part => ({ ...part, id: "0123456789ab" });

test("the parts are asked for once each, under the id of the index, and joined in order", async () => {
  const got = await loadWith(served);
  assert.deepEqual(got.asked, ["default data/index.json", ...parts.map((_, i) => `default data/index-${i + 1}.json?v=${head.id}`)]);
  assert.deepEqual(got.index, index);
  assert.ok(head.parts > 1 && !head.venues && !head.skills, "the head holds neither list");
  assert.equal(index.venues.length, 138);
});
test("a missing part, or a part of another build, is fetched again past the cache", async () => {
  for (const bad of [null, other(parts[1])]) {
    const got = await loadWith((path, cache) => cache === "default" && path.startsWith("data/index-2") ? bad : served(path));
    assert.deepEqual(got.index, index);
    assert.equal(got.asked.filter(line => line.startsWith("reload")).length, parts.length + 1, "everything is asked for again");
  }
});
test("an old cached head is replaced together with its parts", async () => {
  const got = await loadWith((path, cache) => path === "data/index.json" && cache === "default" ? { ...head, id: "0123456789ab" } : served(path));
  assert.deepEqual(got.index, index);
});
test("parts that never match are never joined", async () => {
  assert.match((await loadWith(path => path === "data/index.json" ? head : other(served(path)))).error, /do not match/);
  assert.match((await loadWith(path => path.startsWith("data/index-2") ? null : served(path))).error, /404/);
  assert.throws(() => loader.joinIndex(head, parts.slice(1)), /do not match/);
});
test("the one-file index of before the split, still in a browser's cache, is used as it is", async () => {
  const { id, parts: count, ...old } = index;
  const got = await loadWith(() => old);
  assert.deepEqual(got.index, old);
  assert.deepEqual(got.asked, ["default data/index.json"]);
});

/* ---------- data ---------- */
test("the index agrees with the venue fixture", () => {
  assert.equal(FIX.length, 138);
  same(lib.venues.map(v => v.id), FIX.map(v => v.id));
  for (const v of lib.venues) {
    const want = fixture.get(v.id);
    assert.equal(v.name, want.name, v.id);
    assert.equal(v.area, want.area, v.id);
    assert.equal(v.kind, want.kind, v.id);
    assert.equal(core.coreFacet(v), want.core, v.id + " CORE");
    assert.equal(core.ccfFacet(v), want.ccf, v.id + " CCF");
    assert.equal(String(v.ccf.page || "-"), want.page, v.id + " CCF page");
    const history = index.editions.map(e => (v.core.history || {})[e.id] || "-");
    assert.deepEqual(history.map(x => x.toLowerCase()), want.history.map(x => x.toLowerCase()), v.id + " history");
    const tags = new Set(v.tags);
    assert.equal(tags.has("new-a-star"), want.history[4] === "A*" && want.history[3] !== "A*", v.id + " new-a-star");
    assert.equal(tags.has("steady-a-star"), want.history.every(x => x === "A*"), v.id + " steady-a-star");
    assert.equal(tags.has("both-top"), want.core === "A*" && want.ccf === "A", v.id + " both-top");
    assert.equal(tags.has("limit-stored"), want.length === "stored", v.id + " limit-stored");
    assert.equal(tags.has("live-call"), want.length === "live", v.id + " live-call");
  }
  for (const v of encyclopedia.venues) {
    const want = fixture.get(v.id);
    assert.equal(v.rank, want.core, v.id); assert.equal(v.ccf || "none", want.ccf, v.id);
    assert.equal(v.count, lib.byVenue.get(v.id).skills.length, v.id);
  }
  assert.deepEqual(encyclopedia.counts, { skills: 1924, venues: 138, shared: 9 });
});
test("every skill row matches its file", () => {
  assert.equal(lib.skills.length, 1951);
  for (const s of lib.skills) {
    const text = readFileSync(join(base, "library", s.path, "SKILL.md"), "utf8");
    const body = text.slice(text.indexOf("\n---\n", 4) + 5);
    assert.equal(s.words, body.split(/\s+/).filter(Boolean).length, s.path);
    assert.ok(text.includes("name: " + s.name), s.path);
    if (s.collection === "pack") {
      assert.equal(s.path.split("/")[1], s.venue.id);
      assert.equal(s.name, s.venue.id + "-" + s.stage.id);
    } else {
      const link = stageData.library[s.path] || {};
      assert.equal(s.venue ? s.venue.id : undefined, link.venue, s.path);
      /* A draft's folder names its venue: skills/cv/cvpr/poster belongs to CVPR. */
      if (s.venue) assert.ok(s.path.split("/").some(bit => core.squash(bit).startsWith(core.squash(s.venue.id).slice(0, 3))), s.path);
    }
  }
  for (const id of ["skills/hci/chi", "skills/hci/cscw", "skills/hci/uist"]) assert.ok(lib.byKey.get(id), id);
});

/* ---------- search: names ---------- */
test("every venue is found by its own name, first", () => {
  for (const v of lib.venues) assert.equal(venues(v.name)[0], v.id, v.name);
});
test("every alias reaches its venue", () => {
  for (const v of lib.venues) for (const a of v.aliases) assert.ok(venues(a).includes(v.id), `${a} -> ${v.id}: ${venues(a)}`);
});
test("every venue is found by its full name, first", () => {
  for (const v of lib.venues) assert.equal(venues(v.fullName)[0], v.id, v.fullName);
});
test("a venue name lists that venue, not its siblings", () => {
  const also = { chi: ["chi-access"], siggraph: ["siggrapha"] };
  for (const v of lib.venues) same(venues(v.name), [v.id, ...(also[v.id] || [])], v.name);
  same(venues("ec"), ["ec"]);
});
test("a year, an apostrophe or a season does not hide the venue", () => {
  for (const v of lib.venues) {
    const plain = venues(v.name);
    for (const form of [v.name + " 2026", v.name + "2026", v.name + "'26", v.name + " '26", v.name + "’26", v.name + "-2026", "(" + v.name + " 2027)"])
      assert.deepEqual(venues(form), plain, form);
  }
  assert.deepEqual(venues("cvpr26"), ["cvpr"]);
  same(venues("2026"), FIX.map(v => v.id));
});
test("several names widen the search, however they are joined", () => {
  const pick = ["CVPR", "ICCV", "NeurIPS", "ACL", "CHI", "ICRA", "SIGGRAPH", "KDD", "OSDI", "STOC", "PLDI", "IEEE VR", "IEEE S&P", "The Web Conference"];
  const id = name => lib.venues.find(v => v.name === name).id;
  for (const a of pick) for (const b of pick) if (a !== b)
    for (const sep of ["/", ",", ", ", " / ", "+", "|", " ", " and ", " or ", " vs "])
      assert.ok(venues(a + sep + b).includes(id(a)) && venues(a + sep + b).includes(id(b)), a + sep + b);
  for (const q of ["cvpr-iccv", "cvpr&iccv", "cvpr/iccv"]) same(venues(q), ["cvpr", "iccv"], q);
  same(venues("cvpr iccv rebuttal"), ["cvpr", "iccv"]);
  assert.deepEqual(stages("cvpr/iccv rebuttal"), new Set(["author-response"]));
  assert.deepEqual(venues("esec/fse"), ["fse"]);
  /* A name that contains a separator stays one name. */
  for (const q of ["esec/fse", "ubicomp/iswc", "sigmod/pods", "ieee s&p", "ijcai-ecai"]) assert.equal(core.parseQuery(q, lib).terms.length, 1, q);
  assert.deepEqual(venues("ubicomp/iswc"), ["imwut"]);
  assert.deepEqual(venues("s&p"), ["sp"]);
});
test("a name never falls back to other venues", () => {
  for (const v of lib.venues) for (const f of [{ core: new Set(["A"]) }, { area: new Set(["robotics"]) }, { ccf: new Set(["C"]) }])
    for (const id of venues(v.name, f)) assert.ok(id === v.id || (fixture.get(id).name + " ").includes(v.name), v.name + " -> " + id);
  for (const v of lib.venues) {
    const found = new Set(venues(v.name + " qwertyzxcv"));
    assert.ok(found.has(v.id), v.name);
    for (const id of found) assert.ok(venues(v.name).includes(id), v.name + " -> " + id);
  }
});
test("typing a name letter by letter never loses the venue", () => {
  /* "ar", "ec", "ics", "ir", "mm" and "re" are complete words of their own. "the w" is a stop word and one letter. */
  const whole = new Set(["ar", "ec", "ics", "ir", "mm", "re", "the w"]);
  for (const v of lib.venues) {
    const name = v.name.toLowerCase();
    for (let n = 2; n <= name.length; n++) if (!whole.has(name.slice(0, n))) assert.ok(venues(name.slice(0, n)).includes(v.id), name.slice(0, n));
  }
});
test("a venue named by an everyday word does not take over other searches", () => {
  for (const q of ["fast", "FAST", "fast storage", "fast rebuttal", "FAST'27", "usenix fast"]) assert.equal(venues(q)[0], "fast", q);
  for (const q of ["date", "DATE", "date poster", "date camera-ready", "ieee date"]) assert.equal(venues(q)[0], "date", q);
  for (const q of ["cvpr date", "fast cvpr", "up to date cvpr"]) same(venues(q), ["cvpr"], q);
  for (const q of ["fast algorithm", "fast algorithms"]) assert.ok(!venues(q).includes("fast") && run(q).skills.length > 50, q);
  for (const q of ["fast/osdi", "osdi, fast", "FAST OSDI", "OSDI FAST"]) same(venues(q), ["fast", "osdi"], q);
  same(venues("date/dac"), ["dac", "date"]);
  for (const q of ["ease", "EASE", "EASE 2027", "ease rebuttal"]) assert.equal(venues(q)[0], "ease", q);
  same(venues("cvpr ease"), ["cvpr"]);
  for (const q of ["ease algorithm", "ease vision"]) assert.ok(!venues(q).includes("ease") && run(q).skills.length > 50, q);
  for (const q of ["re", "RE", "RE poster"]) assert.equal(venues(q)[0], "re", q);
  for (const q of ["models", "MODELS", "MODELS rebuttal"]) assert.equal(venues(q)[0], "models", q);
  for (const q of ["language models", "diffusion models"]) assert.ok(venues(q)[0] !== "models", q);
  same(venues("CRYPTO systems"), ["crypto"], "a field word does not stand in for a name");
});
test("every skill is found by its exact name", () => {
  for (const s of lib.skills) assert.ok(run(s.name).skills.includes(s), s.name);
  for (const s of lib.skills) if (s.collection === "pack" && !/^[a-z]+-ready$/.test(s.name))
    assert.ok(run(s.name).skills.every(x => x.name === s.name || x.stage === s.stage), s.name);
});

/* ---------- search: ranks ---------- */
const CORE_QUERIES = {
  "A*": ["A*", "a*", "core:A*", "core: A*", "core a*", "icore a*", "rank:a*", "core rank a*", "A*-ranked", "A* ranked", "core:astar", "a star", "core=A*"],
  "A": ["core:A", "core: A", "core a", "rank a", "rank: A", "A-ranked", "A ranked", "core-a", "core:A?"],
  "B": ["core:B", "core b", "B-ranked"],
  "C": ["core:C", "core c"], "?": ["core:z", "core:constructor", "core:A+", "core a+", "core:<script>", "rank:__proto__"],
  "other": ["unranked", "core:none", "not in core", "no core rank", "not ranked"]
};
const CCF_QUERIES = {
  "A": ["ccf:A", "ccf: A", "ccf a", "CCF-A", "ccfa", "ccf class a", "ccf_a", "CCF A类"], "B": ["ccf:B", "ccf b", "ccf-b"], "C": ["ccf:C", "ccf c", "ccfc"],
  "?": ["ccf:z", "ccf d", "ccf:toString", "ccf:__proto__"], "none": ["ccf:none", "not in ccf", "non-ccf", "ccf:unlisted"]
};
test("rank words and rank fields filter exactly, however they are written", () => {
  for (const [rank, list] of Object.entries(CORE_QUERIES)) for (const q of list) same(venues(q), where(v => v.core === rank), q);
  for (const [rank, list] of Object.entries(CCF_QUERIES)) for (const q of list) same(venues(q), where(v => v.ccf === rank), q);
  const both = where(v => v.core !== "other");
  for (const q of ["core:a*,a", "core:A*/A", "core:a*|a", "core:A*;A", "core:A*, A", "A* or A", "A* and A", "A*, A", "A*/A", "core a* or a", "core: A* or A"]) same(venues(q), both, q);
  for (const q of ["ccf:a/b", "ccf a or b", "ccf:A, B"]) same(venues(q), where(v => "AB".includes(v.ccf)), q);
  same(venues("core:A* ccf:B"), where(v => v.core === "A*" && v.ccf === "B"));
  same(venues("ccf b core a"), where(v => v.core === "A" && v.ccf === "B"));
  const rising = where(v => v.history[4] === "A*" && v.history[3] !== "A*");
  assert.equal(rising.length, 6);
  for (const q of ["new:2026", "new:", "new a*"]) same(venues(q), rising, q);
  same(venues("A* vision"), where(v => v.core === "A*" && v.area === "vision"));
  same(venues("core:A vision"), where(v => v.core === "A" && v.area === "vision"));
  same(venues("A* security"), where(v => v.core === "A*" && v.area === "security"));
});
test("a word matches from its start, never from its middle", () => {
  for (const q of ["ttal", "ision", "eurips", "ebuttal", "amera"]) same(run(q).skills, [], q);
  /* "vision" is a field word, not the end of "revision". */
  assert.ok(run("vision").skills.every(s => s.venue && s.venue.area === "vision"));
  assert.ok(stages("rebut").has("author-response"));
});
test("the article 'a' is not the rank A", () => {
  assert.ok(venues("a poster for a vision venue").includes("cvpr"));
  same(venues("write a rebuttal"), venues("rebuttal"));
});

/* ---------- search: words ---------- */
test("fields match the venues of the field", () => {
  for (const area of index.areas) {
    const want = where(v => v.area === area.id);
    for (const value of [area.id, area.short, area.label, ...area.words]) {
      const key = core.squash(value);
      if (lib.areaIndex.get(key) === area.id) same(venues("area:" + (/\s/.test(value) ? '"' + value + '"' : value)), want, "area:" + value);
    }
  }
  for (const [q, area] of [["vision", "vision"], ["data", "data"], ["ar", "graphics"], ["se", "plse"], ["pl", "plse"], ["robots", "robotics"], ["security", "security"], ["vision rebuttal", "vision"]])
    same(venues(q), where(v => v.area === area || (q === "data" && v.id === "fc")), q); /* FC is "... and Data Security" */
  same(venues("area:nosuchfield"), []);
  assert.deepEqual(new Set(venues("accessibility poster").slice(0, 4)), new Set(["chi-access", "assets", "w4a", "taccess"]));
  assert.deepEqual(new Set(venues("a11y").slice(0, 4)), new Set(["chi-access", "assets", "w4a", "taccess"]));
  assert.ok(!venues("programming language").slice(0, 2).some(id => !["pldi", "popl"].includes(id)));
});
test("stages are found by their label, every stored word and the usual endings", () => {
  for (const stage of stageData.stages) {
    for (const word of [stage.label, ...stage.words]) {
      if (lib.names.has(core.squash(word))) continue; /* "rolling review" is ARR's name */
      assert.ok(stages(word).has(stage.id), stage.id + ": " + word);
      assert.ok(stages("cvpr " + word).has(stage.id) || stage.id === "commitment", "cvpr " + word);
      same(new Set(venues("cvpr " + word)), ["cvpr"], "cvpr " + word);
    }
    same(stages("stage:" + stage.id), [stage.id], "stage:" + stage.id);
  }
  const forms = { rebuttals: "author-response", "author responses": "author-response", talks: "oral", orals: "oral", posters: "poster", abstracts: "writing-style",
    templates: "submission", deadlines: "workflow", timelines: "workflow", workflows: "workflow", ablations: "experiments", "user studies": "experiments",
    appendices: "supplementary", checklists: "reproducibility", reproducible: "reproducibility", reviewing: "review-process", "desk rejection": "submission",
    "double blinded": "submission", "camera ready": "camera-ready", "camera-ready": "camera-ready", "page limit": "submission" };
  for (const [q, id] of Object.entries(forms)) assert.ok(stages(q).has(id), q);
  assert.deepEqual(stages("cvpr rebuttals"), new Set(["author-response"]));
  same(stages("cvpr rebuttal poster"), ["author-response", "poster"]);
  assert.deepEqual(run("cvpr rebuttal poster").either, ["rebuttal", "poster"]);
});
test("questions in plain words", () => {
  for (const v of lib.venues) {
    if (v.id === "arr") continue;
    const one = (q, stage) => { assert.equal(venues(q)[0], v.id, q); if (stage) assert.ok(stages(q).has(stage), q); };
    one("how to write a " + v.name + " rebuttal", "author-response");
    one("what is the page limit for " + v.name + "?", "submission");
    one("I want to submit to " + v.name, "submission");
    one("prepare " + v.name + " camera ready", "camera-ready");
    one(v.name + " rebuttal template", "author-response");
    one(v.name + " workshop");
  }
  assert.deepEqual(run("cvpr workshop").ignored, ["workshop"]);
  assert.deepEqual(stages("how do I write a rebuttal"), new Set(["author-response"]));
  same(venues("best venue for robotics"), where(v => v.area === "robotics"));
  same(venues("which A* conferences in vision"), where(v => v.core === "A*" && v.area === "vision"));
});
test("other fields of the query language", () => {
  same(venues("venue:cvpr"), ["cvpr"]);
  same(venues("venue:oakland,nips"), ["sp", "neurips"]);
  same(venues("venue:nosuch"), []);
  same(venues("type:journals"), where(v => v.kind === "journal"));
  same(venues("kind:process"), where(v => v.kind === "process"));
  same(run("type:shared").skills.map(s => s.path), lib.skills.filter(s => s.collection === "shared").map(s => s.path));
  same(stages("stage:rebuttal"), ["author-response"]);
  same(run("stage:nosuch").skills, []);
  for (const [q, id] of [["oakland", "sp"], ["IEEE S&P", "sp"], ["nips", "neurips"], ["pacm hci", "cscw"], ["siga", "siggrapha"], ["The Web Conference rebuttal", "www"]])
    assert.equal(venues(q)[0], id, q);
});
test("text that cannot be read finds nothing, and hostile text does not throw", () => {
  for (const q of ["计算机视觉", "Компьютерное зрение", "???", "😀", "مؤتمر"]) same(run(q).skills, [], q);
  for (const q of ["", " ", null, undefined]) assert.equal(run(q).skills.length, 1951);
  for (const q of ["((((", "a*b+c[", "\\", "core:", "ccf:z", "core:<script>", "‮​", "x".repeat(5000), "constructor", "__proto__", "core:constructor", "ccf:toString", "'".repeat(160), "a/".repeat(80), "core ".repeat(40)]) {
    assert.doesNotThrow(() => { run(q); core.suggest(lib, q); core.parseQuery(q); core.parseQuery(q, lib); }, q);
  }
  same(run("constructor").skills, []);
  const long = Date.now();
  run("a ".repeat(80)); run("cvpr ".repeat(32)); core.suggest(lib, "abcdefgh ".repeat(17));
  assert.ok(Date.now() - long < 3000);
});
test("a typo is corrected without losing the rest of the query", () => {
  const offers = q => core.suggest(lib, q).map(s => s.query.toLowerCase());
  for (const [q, want] of [["nuerips", "neurips"], ["nuerips rebuttal", "neurips rebuttal"], ["siggrpah", "siggraph"], ["cvrp", "cvpr"], ["rebutal", "rebuttal"],
    ["posetr", "poster"], ["securty", "security"], ["usenx security", "usenix security"], ["camra ready", "camera ready"]]) assert.ok(offers(q).includes(want), q + ": " + offers(q));
  for (const v of lib.venues) assert.deepEqual(core.suggest(lib, v.name), [], v.name);
  assert.deepEqual(core.suggest(lib, "rebuttal"), []);
});
test("best match ranks the exact name above a passing mention", () => {
  assert.equal(run("cvpr poster").skills[0].name, "cvpr-poster");
  assert.equal(run("cvpr poster").skills[0].collection, "pack");
  const scores = run("accessibility").groups.sort(core.SORTS.best).map(g => g.score);
  assert.deepEqual(scores, scores.slice().sort((a, b) => b - a));
});

/* ---------- filters, checked against a plain reference ---------- */
const kindOf = s => s.venue ? fixture.get(s.venue.id).kind : s.collection === "shared" ? "shared" : null;
const VALUES = {
  core: ["A*", "A", "B", "other"], ccf: ["A", "B", "C", "none"], area: index.areas.map(a => a.id), stage: index.stages.map(s => s.id),
  kind: ["conference", "journal", "process", "subset", "shared"], tag: Object.keys(index.tags)
};
const own = {
  core: (s, v) => !!s.venue && fixture.get(s.venue.id).core === v, ccf: (s, v) => !!s.venue && fixture.get(s.venue.id).ccf === v,
  area: (s, v) => !!s.venue && fixture.get(s.venue.id).area === v, stage: (s, v) => !!s.stage && s.stage.id === v,
  kind: (s, v) => kindOf(s) === v, tag: (s, v) => !!s.venue && s.venue.tags.includes(v)
};
const keyOf = { core: s => core.coreFacet(s.venue), ccf: s => core.ccfFacet(s.venue), area: s => s.venue && s.venue.area,
  stage: s => s.stage && s.stage.id, kind: core.kindOf, tag: s => s.venue && s.venue.tags };
const reference = (skills, f) => skills.filter(s => Object.entries(f).every(([facet, set]) => !set.size ||
  (facet === "tag" ? [...set].every(v => own.tag(s, v)) : [...set].some(v => own[facet](s, v)))));
test("every filter value, alone and in pairs", () => {
  const all = lib.skills, names = list => list.map(s => s.key);
  const single = Object.entries(VALUES).flatMap(([facet, list]) => list.map(v => [facet, v]));
  for (const [facet, v] of single) same(names(run("", { [facet]: new Set([v]) }).skills), names(reference(all, { [facet]: new Set([v]) })), facet + "=" + v);
  for (const [fa, a] of single) for (const [fb, b] of single) {
    const f = fa === fb ? { [fa]: new Set([a, b]) } : { [fa]: new Set([a]), [fb]: new Set([b]) };
    assert.equal(run("", f).skills.length, reference(all, f).length, `${fa}=${a} ${fb}=${b}`);
  }
  for (const v of lib.venues) same(names(run("", { venue: v.id }).skills), names(all.filter(s => s.venue === v)), v.id);
  const starred = new Set([all[3].key, all[700].key, all[1166].key]);
  same(names(run("", { starred }).skills), [...starred]);
});
test("groups hold pack skills only, under their own venue", () => {
  for (const q of ["", "poster", "cvpr", "rebuttal", "A*"]) {
    const { groups, skills } = run(q);
    for (const g of groups) for (const s of g.skills) { assert.equal(s.collection, "pack"); assert.equal(s.venue, g.venue); assert.ok(skills.includes(s)); }
    assert.equal(groups.reduce((n, g) => n + g.skills.length, 0), skills.filter(s => s.collection === "pack").length, q);
  }
});
test("a chip's count is the count that clicking it gives", () => {
  for (const q of ["", "rebuttal", "vision", "cvpr", "A*", "cvpr core:A", "nuerips rebuttal", "cvpr workshop"])
    for (const base of [{}, { core: new Set(["A*"]) }, { area: new Set(["vision"]), ccf: new Set(["A"]) }, { tag: new Set(["new-a-star"]) }, { stage: new Set(["poster"]) }])
      for (const [facet, list] of Object.entries(VALUES)) {
        const counts = core.facetCounts(lib, q, base, facet, keyOf[facet]);
        for (const v of list) {
          const picked = facet === "tag" ? new Set([...(base.tag || []), v]) : new Set([v]);
          const shown = run(q, Object.assign({}, base, { [facet]: picked }));
          assert.equal(counts.skills.get(v) || 0, shown.skills.length, `${q} ${facet}=${v}`);
          assert.equal(counts.venues.get(v) || 0, shown.groups.length, `${q} ${facet}=${v}`);
        }
      }
});
test("each sort is in the order it names", () => {
  const order = how => run("").groups.sort(core.SORTS[how]).map(g => fixture.get(g.venue.id));
  const at = (list, v) => list.indexOf(v);
  const rising = (list, key) => list.map(key).every((x, i, all) => !i || all[i - 1] <= x);
  assert.ok(rising(order("core"), v => at(VALUES.core, v.core)));
  assert.ok(rising(order("ccf"), v => at(VALUES.ccf, v.ccf)));
  assert.deepEqual(order("name").map(v => v.name), FIX.map(v => v.name).sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" })));
  assert.deepEqual(Object.keys(core.SORTS), ["best", "core", "ccf", "name"]);
});

/* ---------- install commands ---------- */
const FOLDERS = {
  claude: { user: ".claude/skills", project: ".claude/skills" },
  codex: { user: ".agents/skills", project: ".agents/skills" },
  antigravity: { user: ".gemini/config/skills", project: ".agents/skills" }
};
const inTemp = work => {
  const home = mkdtempSync(join(tmpdir(), "ac "));
  try { return work(home); } finally { rmSync(home, { recursive: true, force: true }); }
};
const library = join(base, "library");
const posix = { skip: process.platform === "win32" };
const shells = ["/bin/sh", "/bin/bash", "/bin/zsh", "/bin/dash"].filter(existsSync);
test("the POSIX command installs every file where the agent looks", posix, () => {
  same(Object.keys(core.AGENTS), Object.keys(FOLDERS));
  const pick = [lib.byKey.get("cvpr-submission"), lib.byKey.get("skills/shared/rebuttal"), lib.byKey.get("skills/shared/literature")];
  const sets = pick.map(s => [s]).concat([lib.byVenue.get("acl").skills, lib.byVenue.get("arr").skills, pick]);
  for (const agent of Object.keys(FOLDERS)) for (const scope of ["user", "project"]) for (const [n, set] of sets.entries()) inTemp(home => {
    /* A home folder with a space in its name, and the folders an earlier run left behind. */
    const cmd = core.installCommand(set, { agent, scope, os: "mac", base: pathToFileURL(library).href + "/" });
    const shell = shells[n % shells.length];
    for (let i = 0; i < 2; i++) execFileSync(shell, ["-c", cmd], { cwd: home, env: { PATH: process.env.PATH, HOME: home }, stdio: "pipe" });
    const root = join(home, FOLDERS[agent][scope]);
    same(readdirSync(root), set.map(s => s.name));
    same(readdirSync(home), [FOLDERS[agent][scope].split("/")[0]]);
    for (const s of set) {
      same(readdirSync(join(root, s.name)), s.sources ? ["SKILL.md", "references"] : ["SKILL.md"]);
      assert.equal(readFileSync(join(root, s.name, "SKILL.md"), "utf8"), readFileSync(join(library, s.path, "SKILL.md"), "utf8"));
      if (s.sources) assert.equal(readFileSync(join(root, s.name, "references", "sources.md"), "utf8"), readFileSync(join(library, s.path, "references", "sources.md"), "utf8"));
    }
  });
});
test("a failed or cut-off download stops the command and leaves the old file", posix, () => {
  const set = lib.byVenue.get("arr").skills;
  for (const shell of shells) for (const fake of ["exit 22", 'printf "half" > "$out"; exit 18']) inTemp(home => {
    const bin = join(home, "bin"), target = join(home, ".claude", "skills", set[0].name);
    mkdirSync(bin); mkdirSync(target, { recursive: true });
    writeFileSync(join(target, "SKILL.md"), "the version I edited");
    writeFileSync(join(bin, "curl"), '#!/bin/sh\necho x >> "' + join(home, "calls") + '"\nwhile [ $# -gt 0 ]; do [ "$1" = -o ] && out="$2"; shift; done\n' + fake + "\n");
    chmodSync(join(bin, "curl"), 0o755);
    const done = spawnSync(shell, ["-c", core.installCommand(set, { os: "mac" })], { cwd: home, env: { PATH: bin + ":" + process.env.PATH, HOME: home }, encoding: "utf8" });
    assert.notEqual(done.status, 0);
    assert.equal(done.stdout, "");
    assert.equal(readFileSync(join(target, "SKILL.md"), "utf8"), "the version I edited");
    assert.equal(readFileSync(join(home, "calls"), "utf8").trim().split("\n").length, 1, "stops at the first failure");
  });
});
test("the POSIX command asks curl to fail on an error page", () => {
  for (const s of [lib.byKey.get("cvpr-submission"), lib.byKey.get("skills/shared/rebuttal")])
    for (const line of core.installCommand([s], { os: "mac" }).split("\n")) if (line.includes("curl ")) assert.match(line, /curl -fsSL "\$base\/\$s\/\$f" -o "\$root\/\$s\/\$f\.part" && mv -f /);
});
test("the Windows command, word for word", () => {
  const set = lib.byVenue.get("arr").skills;
  const want = root => [
    "& {",
    "  $ErrorActionPreference = 'Stop'; $ProgressPreference = 'SilentlyContinue'",
    '  $root = "' + root + '"',
    "  $base = 'https://www.ayanzadeh.com/claude-code-encyclopedia/academic-skills/library/packs/arr/skills'",
    "  foreach ($s in 'arr-submission', 'arr-commitment') {",
    '    New-Item -ItemType Directory -Force "$root\\$s\\references" | Out-Null',
    "    foreach ($f in 'SKILL.md', 'references/sources.md') {",
    '      Invoke-WebRequest -UseBasicParsing "$base/$s/$f" -OutFile "$root\\$s\\$f.part"',
    '      Move-Item -Force "$root\\$s\\$f.part" "$root\\$s\\$f"',
    "    }",
    "  }",
    '  "Installed 2 skills in $root"',
    "}"].join("\n");
  assert.deepEqual(set.map(s => s.name), ["arr-submission", "arr-commitment"]);
  for (const agent of Object.keys(FOLDERS)) {
    assert.equal(core.installCommand(set, { agent, scope: "user", os: "win" }), want("$HOME\\" + FOLDERS[agent].user.replace(/\//g, "\\")));
    assert.equal(core.installCommand(set, { agent, scope: "project", os: "win" }), want(FOLDERS[agent].project.replace(/\//g, "\\")));
  }
  const one = core.installCommand([lib.byKey.get("skills/shared/rebuttal")], { os: "win" });
  assert.ok(one.includes("library/skills/shared'\n  foreach ($s in 'rebuttal') {"));
  assert.ok(one.includes("foreach ($f in 'SKILL.md') {"));
});
test("commands point at the public library and contain only safe characters", () => {
  assert.equal(core.SITE_BASE, "https://www.ayanzadeh.com/claude-code-encyclopedia/academic-skills/library/");
  for (const s of lib.skills) {
    assert.match(s.path, /^[a-z0-9/-]+$/);
    assert.match(s.name, /^[a-z0-9-]+$/);
    assert.ok(existsSync(join(library, s.path, "SKILL.md")), s.path);
    assert.equal(existsSync(join(library, s.path, "references", "sources.md")), s.sources, s.path);
    assert.equal(existsSync(join(library, s.path, "README.md")), s.readme, s.path);
  }
  for (const agent of ["constructor", "__proto__", "nosuch", undefined]) assert.equal(core.installCommand(lib.byVenue.get("arr").skills, { agent }), core.installCommand(lib.byVenue.get("arr").skills, { agent: "claude" }));
});

/* Every address a command downloads from, expanded the way the shell would. */
function downloads(command) {
  const out = [];
  let root = "", from = "", names = [], files = [];
  for (const line of command.split("\n")) {
    let m;
    if ((m = line.match(/^\s*\$?base ?= ?["']([^"']+)["']/))) from = m[1];
    else if ((m = line.match(/^for s in (.+); do$/))) names = m[1].split(" ");
    else if ((m = line.match(/^\s*for f in (.+); do$/))) files = m[1].split(" ");
    else if ((m = line.match(/foreach \(\$s in (.+)\) \{/))) names = m[1].split(", ").map(x => x.slice(1, -1));
    else if ((m = line.match(/foreach \(\$f in (.+)\) \{/))) files = m[1].split(", ").map(x => x.slice(1, -1));
    else if ((m = line.match(/(?:curl -fsSL|Invoke-WebRequest -UseBasicParsing) "([^"]+)"/)))
      for (const n of names) for (const f of files) out.push({ name: n, url: m[1].replace("$base", from).replace("$s", n).replace("$f", f) });
  }
  return out;
}
test("every download address of every skill is a file in the library", () => {
  for (const os of ["mac", "win"]) {
    for (const s of lib.skills) {
      const list = downloads(core.installCommand([s], { os }));
      assert.equal(list.length, s.sources ? 2 : 1, s.path);
      for (const { name, url } of list) {
        assert.equal(name, s.name);
        assert.ok(url.startsWith(core.SITE_BASE + s.path + "/"), os + ": " + url);
        assert.ok(existsSync(join(library, url.slice(core.SITE_BASE.length))), os + ": " + url);
      }
    }
    for (const v of lib.venues) {
      const list = downloads(core.installCommand(v.skills, { os }));
      assert.equal(list.length, v.skills.length * 2, v.id);
      for (const { url } of list) assert.ok(existsSync(join(library, url.slice(core.SITE_BASE.length))), os + ": " + url);
    }
    const odd = lib.skills.filter(s => !s.path.endsWith("/" + s.name));
    assert.equal(odd.length, 17);
    assert.equal(downloads(core.installCommand(odd, { os })).length, 17);
  }
});
test("a skill whose folder is not its name installs under its name", posix, () => {
  for (const shell of shells) inTemp(home => {
    const set = [lib.byKey.get("skills/cv/cvpr"), lib.byKey.get("skills/cv/cvpr/poster"), lib.byKey.get("skills/shared/rebuttal")];
    execFileSync(shell, ["-c", core.installCommand(set, { os: "mac", base: pathToFileURL(library).href + "/" })], { cwd: home, env: { PATH: process.env.PATH, HOME: home }, stdio: "pipe" });
    for (const s of set) assert.equal(readFileSync(join(home, ".claude/skills", s.name, "SKILL.md"), "utf8"), readFileSync(join(library, s.path, "SKILL.md"), "utf8"));
  });
});
test("without a home folder the command stops instead of writing to /", posix, () => {
  for (const shell of shells.filter(x => !x.endsWith("zsh"))) inTemp(home => {
    const bin = join(home, "bin");
    mkdirSync(bin);
    for (const tool of ["curl", "mkdir", "mv"]) { writeFileSync(join(bin, tool), '#!/bin/sh\necho "' + tool + '" >> "' + join(home, "calls") + '"\n'); chmodSync(join(bin, tool), 0o755); }
    const done = spawnSync(shell, ["-c", core.installCommand(lib.byVenue.get("arr").skills, { os: "mac" })], { cwd: home, env: { PATH: bin }, encoding: "utf8" });
    assert.notEqual(done.status, 0, shell);
    assert.ok(!existsSync(join(home, "calls")), shell + " ran a command");
  });
});

/* ---------- addresses that no longer belong to a conference ---------- */
test("a domain the conference lost is never linked", () => {
  /* No venue has a lost domain now, so the mechanism is tested on one that does. */
  const lost = core.buildLibrary(Object.assign({}, index, { venues: index.venues.map(v => v.id === "socg" ? Object.assign({}, v, { lostHost: "socg.org" }) : v) })).lostHosts;
  assert.deepEqual([...lost], ["socg.org"]);
  for (const v of lib.venues) assert.ok(!lost.has(new URL(v.site || v.call).host.replace(/^www\./, "")), v.id);
  for (const href of ["https://socg.org/", "http://socg.org", "https://www.socg.org/x", "HTTPS://SOCG.ORG/", "https://user@socg.org/", "https://socg.org:443/"])
    assert.equal(core.resolveLink("packs/socg/README.md", href, lost), null, href);
  for (const href of ["https://notsocg.org/", "https://socg.org.example/", "https://www.computational-geometry.org/"])
    assert.deepEqual(core.resolveLink("packs/socg/README.md", href, lost), { external: href }, href);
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
  assert.equal(files, 5948);
  assert.ok(Date.now() - started < 20000);
});
test("Markdown: hostile input finishes quickly and never overflows the stack", () => {
  const n = 20000;
  const cases = ["[".repeat(4000), "*".repeat(4000), "`".repeat(4000), "**a".repeat(1500), "[a](".repeat(1500), "|".repeat(4000) + "\n|---|",
    "# a" + " ".repeat(n) + "b", "# a" + "#".repeat(n) + "b", "#" + " ".repeat(n), ">".repeat(n), "* + ".repeat(n / 4) + "x", "a|\n" + " ".repeat(n) + "x",
    "a|\n--" + " ".repeat(n) + "x", "a|".repeat(n / 2) + "\n|--|\n" + "|\n".repeat(n / 2), "**a ".repeat(n / 4), "*a ".repeat(n / 4), "- ".repeat(n / 2) + "x",
    Array.from({ length: 190 }, (_, i) => "`".repeat(i + 1)).join("a"), "~~~\n".repeat(n / 4), "<http://".repeat(n / 8), "1. ".repeat(n / 3)];
  for (const s of cases) {
    const started = Date.now();
    const tree = md.parse(s);
    assert.ok(Date.now() - started < 1500, JSON.stringify(s.slice(0, 20)) + " took " + (Date.now() - started));
    assert.ok(JSON.stringify(tree).length < 40 * s.length + 2000, "output grows with the input: " + JSON.stringify(s.slice(0, 20)));
  }
});
test("Markdown: escapes, pipes, emphasis, lists and headings", () => {
  const one = text => md.parse(text)[0];
  assert.deepEqual(one("\\*not em\\*").c, [{ t: "text", v: "*not em*" }]);
  assert.deepEqual(one("**b** and *e*").c.map(x => x.t), ["strong", "text", "em"]);
  assert.deepEqual(one("**b *e* c**").c[0].c.map(x => x.t), ["text", "em", "text"]);
  assert.deepEqual(one("| a \\| b | c |\n|---|---|\n| 1 | 2 |").head.map(c => c[0].v), ["a | b", "c"]);
  assert.equal(one("3. x\n4. y").start, 3);
  assert.equal(one("# C#").c[0].v, "C#");
  assert.equal(one("## T ##").c[0].v, "T");
  assert.equal(one("``a`b``").c[0].v, "a`b");
  assert.equal(one("a ` b").c[0].v, "a ` b");
  assert.deepEqual(md.splitFrontmatter("---\nname: x\n---\nbody"), { meta: "name: x", body: "body" });
  assert.deepEqual(md.splitFrontmatter("no front"), { meta: "", body: "no front" });
  assert.equal(one("[a](b.md)").c[0].href, "b.md");
});

/* A stand-in document: it has no innerHTML, so any use of markup strings throws. */
class FakeNode {
  constructor(tag) { this.tag = tag; this.kids = []; this.dataset = {}; this.attrs = {}; this.text = null; }
  append(...kids) { this.kids.push(...kids); }
  appendChild(kid) { this.kids.push(kid); return kid; }
  setAttribute(k, v) { this.attrs[k] = v; }
  set textContent(v) { this.kids = []; this.text = v; }
  get textContent() { return this.text !== null ? this.text : this.kids.map(k => k.textContent).join(""); }
  set innerHTML(v) { throw new Error("innerHTML is not allowed"); }
  set outerHTML(v) { throw new Error("outerHTML is not allowed"); }
  insertAdjacentHTML() { throw new Error("insertAdjacentHTML is not allowed"); }
  all(tag) { return this.kids.flatMap(k => (k.tag === tag ? [k] : []).concat(k.all ? k.all(tag) : [])); }
}
const fakeDocument = { createElement: tag => new FakeNode(tag), createDocumentFragment: () => new FakeNode("#fragment"),
  createTextNode: v => { const n = new FakeNode("#text"); n.text = v; return n; } };
test("Markdown: rendering keeps every word as text and every structure", () => {
  const source = "# T\n\n<img src=x onerror=alert(1)> **b** `<i>`\n\n| h | k |\n|---|---|\n| <b>1</b> | 2 |\n\n3. x\n4. y\n\n```js\n<script>1</script>\n```\n\n[in](a.md) [out](https://e.org/) [bad](javascript:alert(1))";
  const root = md.render(md.parse(source), fakeDocument, {
    link: href => /^https:/.test(href) ? { href, external: true } : /^javascript:/.test(href) ? null : { href: "?skill=" + href, data: { skill: href } } });
  assert.deepEqual(["h2", "strong", "code", "th", "td", "ol", "li", "pre", "a", "img", "script"].map(t => root.all(t).length), [1, 1, 2, 2, 2, 1, 2, 1, 2, 0, 0]);
  assert.equal(root.all("ol")[0].start, 3);
  assert.deepEqual(root.all("td").map(n => n.textContent), ["<b>1</b>", "2"]);
  assert.equal(root.all("pre")[0].textContent, "<script>1</script>");
  assert.ok(root.textContent.includes("<img src=x onerror=alert(1)>"));
  const [inside, outside] = root.all("a");
  assert.deepEqual([inside.dataset.skill, inside.target], ["a.md", undefined]);
  assert.deepEqual([outside.target, outside.rel], ["_blank", "noopener noreferrer"]);
  for (const s of lib.skills.filter((x, i) => i % 40 === 0)) {
    const body = md.splitFrontmatter(readFileSync(join(library, s.path, "SKILL.md"), "utf8")).body;
    assert.ok(md.render(md.parse(body), fakeDocument, {}).textContent.length > body.length * 0.7, s.path);
  }
});

/* ---------- the page and its code ---------- */
const page = readFileSync(join(base, "index.html"), "utf8");
const scripts = readdirSync(join(base, "assets")).filter(f => f.endsWith(".js"));
test("every script parses, and imports only what its siblings export", async () => {
  for (const file of scripts) {
    const done = spawnSync(process.execPath, ["--check", "--input-type=module"], { input: asset(file), encoding: "utf8" });
    assert.equal(done.status, 0, file + ": " + done.stderr);
    for (const [, names, from] of asset(file).matchAll(/import\s*{([^}]+)}\s*from\s*"\.\/([\w.]+)"/g)) {
      const exported = new Set([...asset(from).matchAll(/export (?:async )?(?:function|const|class) (\w+)/g)].map(m => m[1]));
      for (const name of names.split(",").map(x => x.trim().split(" as ")[0])) assert.ok(exported.has(name), `${file}: ${name} from ${from}`);
    }
  }
  for (const file of scripts) assert.doesNotMatch(asset(file).replace(/\/\*[\s\S]*?\*\//g, ""), /innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\(|new Function/, file);
});
test("the page has every element the code asks for", () => {
  const ids = new Set([...page.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  for (const [, id] of asset("app.js").matchAll(/\$\("([\w-]+)"\)/g)) assert.ok(ids.has(id), "#" + id);
  for (const id of ["reader", "toast", "facets", "q", "results", "note"]) assert.ok(ids.has(id), "#" + id);
  /* venue.js and ui.js run on the venue pages too. */
  const venuePage = readFileSync(join(base, "venues", "cvpr", "index.html"), "utf8");
  const venueIds = new Set([...venuePage.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  for (const file of ["venue.js", "ui.js"]) for (const [, id] of asset(file).matchAll(/getElementById\("([\w-]+)"\)/g)) {
    assert.ok(venueIds.has(id), `${file}: #${id} on a venue page`);
    assert.ok(ids.has(id) || file === "venue.js", `${file}: #${id} on the finder`);
  }
  assert.ok(venuePage.includes('<script type="module" src="../../assets/venue.js"></script>'));
  assert.ok(page.includes('<script type="module" src="assets/app.js"></script>'));
  assert.ok(page.includes('<script src="assets/boot.js"></script>'));
});
test("each example search on the page finds what it says", () => {
  const tries = [...page.matchAll(/data-q="([^"]+)">([^<]+)</g)];
  assert.deepEqual(tries.map(m => m[1]), ["cvpr rebuttal", "A* security", "core:A vision", "ccf:B camera ready", "accessibility poster"]);
  for (const [, q, label] of tries) assert.equal(q, label);
  same(venues("cvpr rebuttal"), ["cvpr"]);
  same(venues("ccf:B camera ready"), where(v => v.ccf === "B"));
  assert.deepEqual(stages("ccf:B camera ready"), new Set(["camera-ready"]));
  same(venues("accessibility poster"), where(v => v.area === "hci"));
});
test("the address keeps every filter", () => {
  const source = asset("app.js");
  const facets = JSON.parse("[" + source.match(/SET_FACETS = \[([^\]]+)\]/)[1] + "]");
  assert.deepEqual(facets, Object.keys(VALUES));
  for (const key of ["q", "venue", "view", "sort", "starred", "skill", "file"]) {
    assert.ok(source.includes('p.get("' + key + '")'), "reads " + key);
    assert.ok(source.includes('p.set("' + key + '"'), "writes " + key);
  }
  assert.ok(source.includes("reader.showModal()"));
});

/* ---------- deadlines ---------- */
const dl = await import("data:text/javascript;base64," + Buffer.from(asset("deadlines.js").replace(/import .*ui\.js";/, "const h = () => null;")).toString("base64"));
const snapshot = dataFile("deadlines.json");
test("the deadline snapshot is read in order, and one bad entry does not lose the others", () => {
  const all = dl.read(snapshot).rows;
  assert.ok(all.length > 50 && all.every((r, i) => !i || all[i - 1].at <= r.at));
  for (const edit of [i => { i.kind = "constructor"; }, i => { i.official = "toString"; }, i => { i.at = "x"; }, i => { i.date = "<b>"; }]) {
    const bad = structuredClone(snapshot);
    edit(Object.values(bad.venues)[0].editions[0].items[0]);
    assert.equal(dl.read(bad).rows.length, all.length - 1);
  }
  const link = structuredClone(snapshot);
  Object.values(link.venues)[0].editions[0].link = "javascript:alert(1)";
  assert.ok(dl.read(link).rows.length < all.length && dl.read(link).rows.every(r => r.link.startsWith("https://")));
  for (const junk of [null, [], {}, { version: 2 }, { version: 1, generated: "x", venues: {} }]) assert.throws(() => dl.read(junk));
});
test("the newer deadline file wins, and either one alone is enough", async () => {
  const real = globalThis.fetch, older = { ...snapshot, generated: "2026-01-01T00:00:00Z" };
  const use = async (live, local) => {
    globalThis.fetch = async url => { const body = String(url).startsWith("https://raw.githubusercontent.com/") ? live : local; if (!body) throw new Error("down"); return { ok: true, json: async () => body }; };
    try { return (await dl.load("data/deadlines.json")).made; } finally { globalThis.fetch = real; }
  };
  const fresh = Date.parse(snapshot.generated);
  assert.equal(await use(snapshot, older), fresh);
  assert.equal(await use(older, snapshot), fresh);
  assert.equal(await use(null, snapshot), fresh);
  assert.equal(await use({ version: 9 }, snapshot), fresh);
  await assert.rejects(use(null, null));
});
test("time left is said plainly", () => {
  const now = Date.parse("2026-11-30T00:00:00Z"), at = h => now + h * 36e5;
  assert.deepEqual([72, 47, 1, .5, 0, -5].map(h => dl.left(at(h), now)), ["in 3 days", "in 47 hours", "in 1 hour", "within the hour", "passed", "passed"]);
});

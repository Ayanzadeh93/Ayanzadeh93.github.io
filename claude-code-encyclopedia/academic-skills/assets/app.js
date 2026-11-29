/* The finder page: filters, three views, reader, address-bar state. */
import { buildLibrary, search, facetCounts, coreFacet, ccfFacet, kindOf, suggest, unsure, resolveLink,
  CORE_FACET, CCF_FACET, SORTS, MAX_QUERY_LENGTH } from "./core.js";
import { parse, render as renderMarkdown, splitFrontmatter } from "./markdown.js";
import { h, icon, store, toast, placeToast, copy, wireCopyButtons, wireChrome, installBox } from "./ui.js";

const $ = id => document.getElementById(id);
const PAGE = 40;
const PLAIN_OVER = 60000;
const SET_FACETS = ["core", "ccf", "area", "stage", "kind", "tag"];
const KIND_LABEL = { conference: "Conference", journal: "Journal", process: "Review process",
  subset: "Part of another venue", shared: "Any venue (shared)" };
const CORE_LABEL = { "A*": "A*", "A": "A", "B": "B", other: "No rank" };
const CCF_LABEL = { A: "A", B: "B", C: "C", none: "Not listed" };

let lib = null;
const state = { q: "", view: "venues", sort: "best", venue: "", starred: false, skill: "", file: "", limit: PAGE };
SET_FACETS.forEach(f => { state[f] = new Set(); });
function readStars() {
  const saved = store.get("ac_stars", []);
  return new Set(Array.isArray(saved) ? saved.filter(key => typeof key === "string") : []);
}
let stars = readStars(), starsSaved = true;

const keyOf = skill => skill.key;
const findSkill = key => lib.byKey.get(key);

/* ---------- address bar ---------- */
function readUrl() {
  const p = new URLSearchParams(location.search);
  state.q = (p.get("q") || "").slice(0, MAX_QUERY_LENGTH);
  const allowed = {
    core: new Set(CORE_FACET), ccf: new Set(CCF_FACET), area: new Set(lib.areas.map(a => a.id)),
    stage: new Set(lib.stages.map(s => s.id)), kind: new Set(Object.keys(KIND_LABEL)), tag: new Set(Object.keys(lib.index.tags))
  };
  SET_FACETS.forEach(f => {
    state[f] = new Set((p.get(f) || "").split(",").filter(v => allowed[f].has(v)));
  });
  state.venue = lib.byVenue.has(p.get("venue")) ? p.get("venue") : "";
  state.view = ["venues", "skills", "folders"].includes(p.get("view")) ? p.get("view") : "venues";
  state.sort = Object.hasOwn(SORTS, p.get("sort") || "") ? p.get("sort") : "best";
  state.starred = p.get("starred") === "1";
  state.skill = p.get("skill") || "";
  state.file = p.get("file") || "";
}
function url(extra) {
  const s = Object.assign({}, state, extra);
  const p = new URLSearchParams();
  if (s.q) p.set("q", s.q);
  SET_FACETS.forEach(f => { if (s[f].size) p.set(f, Array.from(s[f]).join(",")); });
  if (s.venue) p.set("venue", s.venue);
  if (s.view !== "venues") p.set("view", s.view);
  if (s.sort !== "best") p.set("sort", s.sort);
  if (s.starred) p.set("starred", "1");
  if (s.skill) p.set("skill", s.skill);
  if (s.skill && s.file) p.set("file", s.file);
  const qs = p.toString().replace(/%2C/g, ",").replace(/%2F/g, "/");
  return location.pathname + (qs ? "?" + qs : "");
}
const skillHref = (skill, file) => url({ skill: keyOf(skill), file: file || "" });
/* The address without the reader: what the results behind it depend on. */
const listUrl = () => url({ skill: "", file: "" });

/* ---------- search state ---------- */
function filters() {
  return { core: state.core, ccf: state.ccf, area: state.area, stage: state.stage, kind: state.kind, tag: state.tag,
    venue: state.venue, starred: state.starred ? stars : null };
}
function change(patch) {
  Object.assign(state, patch, { limit: PAGE });
  history.replaceState({}, "", url());
  renderAll();
}
function noFilters() {
  const patch = { venue: "", starred: false };
  SET_FACETS.forEach(f => { patch[f] = new Set(); });
  return patch;
}
/* Typing is searched after a short pause; anything that moves on runs it first. */
let typing = 0;
function runTyped() {
  clearTimeout(typing);
  typing = 0;
  const q = $("q").value.slice(0, MAX_QUERY_LENGTH);
  if (q !== state.q) change({ q });
}
const flushTyped = () => { if (typing) runTyped(); };
function toggle(facet, value) {
  const set = new Set(state[facet]);
  if (set.has(value)) set.delete(value); else set.add(value);
  change({ [facet]: set });
}

/* ---------- badges ---------- */
function coreTag(venue) {
  const rank = venue.core.rank;
  if (rank === "A*") return h("span", { class: "tag core-s" }, "CORE A*");
  if (rank === "A") return h("span", { class: "tag core-a" }, "CORE A");
  if (rank) return h("span", { class: "tag" }, "CORE " + rank);
  return h("span", { class: "tag" }, venue.core.short);
}
function ccfTag(venue) {
  return venue.ccf.rank ? h("span", { class: "tag ccf" }, "CCF " + venue.ccf.rank)
    : h("span", { class: "tag" }, "Not in CCF");
}
function venueBadges(venue) {
  return h("div", { class: "badges" }, coreTag(venue), ccfTag(venue),
    venue.tags.includes("new-a-star") ? h("span", { class: "tag up" }, "New A* in 2026") : null,
    venue.kind !== "conference" ? h("span", { class: "tag" }, KIND_LABEL[venue.kind]) : null,
    h("span", { class: "tag" }, venue.field));
}
function skillBadges(skill, withVenue) {
  const out = [];
  if (withVenue && skill.venue) out.push(h("span", { class: "tag" }, skill.venue.name));
  if (skill.stage) out.push(h("span", { class: "tag" }, skill.stage.label));
  if (skill.venue) out.push(coreTag(skill.venue), ccfTag(skill.venue));
  if (skill.collection === "shared") out.push(h("span", { class: "tag up" }, "Any venue"));
  if (skill.collection === "draft") out.push(h("span", { class: "tag" }, "Earlier draft"));
  out.push(h("span", { class: "tag" }, skill.words + " words"));
  return h("div", { class: "badges" }, out);
}
const SHORT_RANK = { "B (needs review)": "B?", "journal published": "Jnl", Unranked: "Unr." };
function historyList(venue) {
  if (!venue.core.history) return null;
  return h("ol", { class: "hist", "aria-label": "CORE rank by edition" }, lib.index.editions.map(e => {
    const rank = venue.core.history[e.id];
    return h("li", { class: rank === "A*" ? "s" : rank === "A" ? "a" : null },
      SHORT_RANK[rank] ? [h("b", { "aria-hidden": "true", title: rank }, SHORT_RANK[rank]), h("span", { class: "sr" }, rank + " ")]
        : h("b", {}, rank || "–"),
      String(e.year), rank ? null : h("span", { class: "sr" }, " not listed"));
  }));
}

/* ---------- facets ---------- */
function facetBlock(title, hint, body) {
  return h("fieldset", { class: "facet" }, h("legend", {}, title), body, hint ? h("p", { class: "hint" }, hint) : null);
}
function renderFacets() {
  const f = filters();
  const active = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.fk : "";
  const chip = (facet, value, label, n) => h("button", {
    type: "button", class: "chip" + (n ? "" : " zero"), "aria-pressed": String(state[facet].has(value)),
    data: { fk: facet + ":" + value }, onclick: () => toggle(facet, value)
  }, label, h("span", { class: "n" }, String(n)), h("span", { class: "sr" }, n === 1 ? " venue" : " venues"));
  const opt = (facet, value, label, n, unit) => h("button", {
    type: "button", class: "opt" + (n ? "" : " zero"), "aria-pressed": String(state[facet].has(value)),
    data: { fk: facet + ":" + value }, onclick: () => toggle(facet, value)
  }, label, h("span", { class: "n" }, String(n)), h("span", { class: "sr" }, " " + unit + (n === 1 ? "" : "s")));

  const core = facetCounts(lib, state.q, f, "core", s => coreFacet(s.venue));
  const ccf = facetCounts(lib, state.q, f, "ccf", s => ccfFacet(s.venue));
  const area = facetCounts(lib, state.q, f, "area", s => s.venue && s.venue.area);
  const stage = facetCounts(lib, state.q, f, "stage", s => s.stage && s.stage.id);
  const kind = facetCounts(lib, state.q, f, "kind", kindOf);
  const tag = facetCounts(lib, state.q, f, "tag", s => s.venue && s.venue.tags);
  const phases = Array.from(new Set(lib.stages.map(s => s.phase)));
  const saved = search(lib, state.q, Object.assign({}, f, { starred: stars })).skills.length;

  $("facets").replaceChildren(
    facetBlock("CORE rank", "ICORE 2026. No CORE B venue has a pack yet.",
      h("div", { class: "chips" }, CORE_FACET.map(v => chip("core", v, CORE_LABEL[v], core.venues.get(v) || 0)))),
    facetBlock("CCF class", "CCF list, 7th edition, 2026.",
      h("div", { class: "chips" }, CCF_FACET.map(v => chip("ccf", v, CCF_LABEL[v], ccf.venues.get(v) || 0)))),
    facetBlock("Paper stage", null, phases.map(phase => [
      h("p", { class: "phase" }, phase),
      lib.stages.filter(s => s.phase === phase).map(s => opt("stage", s.id, s.label, stage.skills.get(s.id) || 0, "skill"))
    ])),
    facetBlock("Field", null, lib.areas.map(a => opt("area", a.id, a.label, area.venues.get(a.id) || 0, "venue"))),
    facetBlock("More tags", null, Object.entries(lib.index.tags).map(([id, label]) => opt("tag", id, label, tag.venues.get(id) || 0, "venue"))),
    facetBlock("Type", null, Object.entries(KIND_LABEL).map(([id, label]) =>
      id === "shared" ? opt("kind", id, label, kind.skills.get(id) || 0, "skill")
        : opt("kind", id, label, kind.venues.get(id) || 0, "venue"))),
    facetBlock("Saved", "Stars stay in this browser.", h("button", {
      type: "button", class: "opt", "aria-pressed": String(state.starred), data: { fk: "starred" },
      onclick: () => change({ starred: !state.starred })
    }, "Starred skills", h("span", { class: "n" }, String(saved))))
  );
  if (active) {
    const again = $("facets").querySelector('[data-fk="' + CSS.escape(active) + '"]');
    if (again) again.focus({ preventScroll: true });
  }
}

/* ---------- active filters ---------- */
function renderActive() {
  const pills = [];
  const pill = (label, patch) => pills.push(h("button", { type: "button", class: "pill", "aria-label": "Remove filter " + label,
    onclick: () => { change(patch); $("results-h").focus({ preventScroll: true }); } }, label, icon("close", 11)));
  const drop = (facet, value) => { const set = new Set(state[facet]); set.delete(value); return { [facet]: set }; };
  if (state.venue) pill(lib.byVenue.get(state.venue).name, { venue: "" });
  state.core.forEach(v => pill(v === "other" ? "No CORE rank" : "CORE " + v, drop("core", v)));
  state.ccf.forEach(v => pill(v === "none" ? "Not in CCF" : "CCF " + v, drop("ccf", v)));
  state.area.forEach(v => pill(lib.areas.find(a => a.id === v).label, drop("area", v)));
  state.stage.forEach(v => pill(lib.stages.find(s => s.id === v).label, drop("stage", v)));
  state.kind.forEach(v => pill(KIND_LABEL[v], drop("kind", v)));
  state.tag.forEach(v => pill(lib.index.tags[v], drop("tag", v)));
  if (state.starred) pill("Starred", { starred: false });
  if (pills.length || state.q) pills.push(h("button", { type: "button", class: "pill clear", onclick: clearAll }, "Clear all"));
  $("active").replaceChildren(...pills);
}
function clearAll() {
  $("q").value = "";
  change(Object.assign(noFilters(), { q: "" }));
  $("results-h").focus({ preventScroll: true });
}

/* ---------- results ---------- */
let last = null;
function renderAll() {
  if (!lib) return;
  last = search(lib, state.q, filters());
  renderFacets();
  renderActive();
  renderTable();
  renderResults();
}
const plural = (n, one, many) => n.toLocaleString("en") + " " + (n === 1 ? one : many);

function renderResults() {
  const { skills, groups } = last;
  const extra = skills.filter(s => s.collection !== "pack");
  document.querySelectorAll("#views button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));
  $("sortwrap").hidden = state.view !== "venues";
  $("sort").value = state.sort;
  const heading = plural(groups.length, "venue", "venues") + ", " + plural(skills.length, "skill", "skills");
  $("results-h").textContent = skills.length ? heading : "No matches";
  $("live").textContent = skills.length ? heading : "No matches";
  renderNote();

  const root = $("results");
  if (!skills.length) { root.replaceChildren(emptyState()); return; }
  if (state.view === "skills") { root.replaceChildren(skillList(skills)); return; }
  if (state.view === "folders") { root.replaceChildren(folderView(skills)); return; }
  const sorted = groups.slice().sort(SORTS[state.sort]);
  const shown = sorted.slice(0, state.limit);
  const nodes = shown.map(venueRow);
  if (sorted.length > shown.length) nodes.push(moreButton(sorted.length - shown.length, "venues"));
  if (extra.length) {
    nodes.push(h("h3", { class: "subhead" }, "Skills for any venue, and earlier drafts"));
    nodes.push(...extra.slice(0, state.limit).map(s => skillRow(s)));
  }
  root.replaceChildren(...nodes);
}
/* What the search did with words it could not use. */
const quoted = list => list.map(w => "\u201c" + w + "\u201d").join(list.length > 2 ? ", " : " and ");
function renderNote() {
  const { ignored, either, skills } = last;
  const parts = [];
  if (skills.length && ignored.length) {
    parts.push("Left out " + quoted(ignored) + ", which matches nothing here. ");
    const near = suggest(lib, state.q);
    if (near.length) parts.push(corrections(near));
  }
  else if (skills.length && unsure(lib, state.q)) {
    const near = suggest(lib, state.q);
    if (near.length) parts.push(corrections(near));
  }
  if (skills.length && either.length) parts.push("No skill covers all of " + quoted(either) + ", so these cover one of them.");
  $("note").hidden = !parts.length;
  $("note").replaceChildren(...parts);
}
function corrections(near) {
  return h("span", { class: "chips" }, h("span", {}, "Did you mean"), near.map(s =>
    h("button", { type: "button", class: "chip", onclick: () => {
      $("q").value = s.query;
      change({ q: s.query });
      $("results-h").focus({ preventScroll: true });
      $("results-h").scrollIntoView({ block: "start" });
    } }, s.label)));
}
function moreButton(left, unit) {
  return h("div", { class: "more" }, h("button", { type: "button", class: "btn", onclick: () => {
    const at = state.limit;
    state.limit += PAGE * 2;
    renderResults();
    const next = document.querySelectorAll("#results .vrow h3 a, #results .srow h3 a")[at];
    if (next) next.focus({ preventScroll: true });
  } }, "Show more (" + left + " " + unit + " left)"));
}

function venueRow(group) {
  const v = group.venue;
  const hit = new Set(group.skills.map(s => s.name));
  const partial = hit.size < v.skills.length;
  const phases = Array.from(new Set(v.skills.map(s => s.stage.phase)));
  return h("article", { class: "vrow", "aria-labelledby": "vh-" + v.id },
    h("div", {},
      h("h3", { id: "vh-" + v.id }, h("a", { href: "venues/" + v.id + "/" }, v.name)),
      h("p", { class: "full" }, v.fullName),
      venueBadges(v),
      historyList(v)),
    h("div", {},
      h("div", { class: "phases" }, phases.map(phase => h("div", {},
        h("h4", {}, phase),
        v.skills.filter(s => s.stage.phase === phase).map(s => h("a", {
          class: "stagelink" + (partial ? (hit.has(s.name) ? " hit" : " miss") : ""), href: skillHref(s), data: { skill: keyOf(s) }
        }, s.stage.label))))),
      h("div", { class: "vtools" },
        h("button", { type: "button", class: "btn main", onclick: () => openPack(v, true) }, "Install " + plural(v.skills.length, "skill", "skills")),
        h("a", { class: "btn", href: "venues/" + v.id + "/" }, "Venue page"),
        v.site || v.call ? h("a", { class: "btn", href: v.site || v.call, target: "_blank", rel: "noopener noreferrer" }, "Official page") : null)));
}

function skillRow(skill) {
  const starred = stars.has(keyOf(skill));
  const star = h("button", { type: "button", class: "minibtn", "aria-pressed": String(starred), "aria-label": "Star " + skill.name, title: "Star", data: { star: keyOf(skill) } },
    icon("star", 15, starred));
  star.addEventListener("click", () => {
    const key = keyOf(skill);
    const on = !stars.has(key);
    /* Another tab may have saved since: change what is stored, not what was read at load. */
    if (starsSaved) stars = readStars();
    if (on) stars.add(key); else stars.delete(key);
    starsSaved = store.set("ac_stars", Array.from(stars));
    star.setAttribute("aria-pressed", String(on));
    star.replaceChildren(icon("star", 15, on));
    toast(on ? "Starred" : "Star removed");
    if (reader.open) starsMoved = true;
    else if (state.starred) { renderAll(); $("results-h").focus({ preventScroll: true }); }
    else renderFacets();
  });
  return h("article", { class: "srow" },
    h("h3", {}, h("a", { href: skillHref(skill), data: { skill: keyOf(skill) } }, skill.name)),
    h("p", {}, skill.description),
    skillBadges(skill, true),
    h("div", { class: "rowtools" }, star,
      h("button", { type: "button", class: "minibtn", "aria-label": "Copy link to " + skill.name, title: "Copy link",
        onclick: () => copy(new URL("?skill=" + encodeURIComponent(keyOf(skill)), location.href).href, "Link copied") }, icon("link", 15))));
}
function skillList(skills) {
  const box = h("div");
  box.append(...skills.slice(0, state.limit).map(skillRow));
  if (skills.length > state.limit) box.append(moreButton(skills.length - state.limit, "skills"));
  return box;
}

function emptyState() {
  const all = search(lib, state.q, {});
  const { core, ccf } = all.query;
  const box = (title, text, ...more) => h("div", { class: "empty" }, h("b", {}, title), h("p", {}, text), more,
    h("div", { class: "chips" }, h("button", { type: "button", class: "chip", onclick: clearAll }, "Clear all")));
  if (state.q && all.skills.length) {
    return box("The filters hide every match", plural(all.skills.length, "skill matches", "skills match") + " this search without them.",
      h("div", { class: "chips" }, h("button", { type: "button", class: "chip", onclick: () => {
        change(noFilters());
        $("results-h").focus({ preventScroll: true });
      } }, "Keep the search, remove the filters")));
  }
  if (state.core.has("B") && state.core.size === 1 || core.has("B") && core.size === 1) {
    return box("No CORE B venue has a pack yet",
      "The library covers every ICORE 2026 A* venue and 11 of the A venues. ICORE 2026 lists 249 B venues and none has a pack so far.");
  }
  if (core.has("?") || ccf.has("?")) {
    return box("No pack has that rank", "CORE ranks in this library are A* and A, or no rank. CCF classes are A, B, C, or not listed.");
  }
  if (state.q.trim() && !all.query.terms.length && (all.ignored.length || !all.query.read)) {
    return box("That search could not be read", "The library is in English. Search by conference name or acronym, CORE rank, CCF class, field or paper stage.");
  }
  const near = state.q ? suggest(lib, state.q) : [];
  return box("Nothing matches that", "Try a venue name, an acronym or a stage such as rebuttal, or remove a filter.",
    near.length ? corrections(near) : null);
}

/* ---------- venue table ---------- */
function renderTable() {
  const on = new Set(last.groups.map(g => g.venue.id));
  document.querySelectorAll("#ptwrap .el").forEach(el => {
    el.classList.toggle("off", !on.has(el.dataset.v));
    el.classList.toggle("pick", state.venue === el.dataset.v);
  });
}

/* ---------- folders ---------- */
function folderView(skills) {
  const kept = new Set(skills.map(s => s.path));
  const filtered = skills.length < lib.skills.length;
  const root = { dirs: new Map(), files: [], path: "" };
  const add = (path, leaf) => {
    const parts = path.split("/");
    let node = root;
    parts.slice(0, -1).forEach((part, i) => {
      if (!node.dirs.has(part)) node.dirs.set(part, { dirs: new Map(), files: [], path: parts.slice(0, i + 1).join("/") });
      node = node.dirs.get(part);
    });
    node.files.push({ name: parts[parts.length - 1], path, leaf });
  };
  lib.skills.forEach(s => {
    if (!kept.has(s.path)) return;
    add(s.path + "/SKILL.md", s);
    if (s.readme) add(s.path + "/README.md", s);
    if (s.sources) add(s.path + "/references/sources.md", s);
  });
  /* The rest of the repository: everything, or everything in the chosen pack. */
  const onlyVenue = state.venue && !state.q && !state.starred && SET_FACETS.every(f => !state[f].size);
  lib.index.files.forEach(path => { if (!filtered || onlyVenue && path.startsWith("packs/" + state.venue + "/")) add(path, null); });
  const count = node => {
    let n = node.files.filter(f => f.name === "SKILL.md").length;
    for (const d of node.dirs.values()) n += count(d);
    return n;
  };
  const fileNode = f => {
    const readable = /\.md$/.test(f.path);
    if (!readable) return h("span", { class: "file" }, f.name);
    const rel = f.leaf ? f.path.slice(f.leaf.path.length + 1) : f.path;
    return h("a", { class: "file",
      href: f.leaf ? skillHref(f.leaf, rel === "SKILL.md" ? "" : rel) : url({ skill: f.path, file: "" }),
      data: f.leaf ? { skill: keyOf(f.leaf), file: rel === "SKILL.md" ? "" : rel } : { skill: f.path } }, f.name);
  };
  /* A short list opens down to the skill folders, so one pack reads at a glance. */
  const few = count(root) <= 30;
  const dirNode = (name, node, open) => {
    const venue = /^packs\/[^/]+$/.test(node.path) ? lib.byVenue.get(name) : null;
    const n = count(node);
    const box = h("details", {}, h("summary", {}, h("span", {}, name + "/"),
      venue ? coreTag(venue) : null, venue ? ccfTag(venue) : null,
      n > 1 ? h("span", { class: "n" }, plural(n, "skill", "skills")) : null));
    let filled = false;
    const fill = () => {
      if (filled) return;
      filled = true;
      Array.from(node.dirs.keys()).sort().forEach(k => box.append(dirNode(k, node.dirs.get(k), few && node.path.split("/").length < 3)));
      node.files.slice().sort((a, b) => (a.name === "SKILL.md" ? -1 : b.name === "SKILL.md" ? 1 : a.name.localeCompare(b.name)))
        .forEach(f => box.append(fileNode(f)));
    };
    box.addEventListener("toggle", () => { if (box.open) fill(); });
    if (open) { fill(); box.open = true; }
    return box;
  };
  const tree = h("div", { class: "tree" });
  Array.from(root.dirs.keys()).sort().forEach(k => tree.append(dirNode(k, root.dirs.get(k), k === "packs" || few)));
  root.files.forEach(f => tree.append(fileNode(f)));
  return tree;
}

/* ---------- reader ---------- */
const reader = $("reader");
let opener = null, ticket = 0, pushed = false, starsMoved = false;
const cache = new Map();
async function fetchText(path) {
  if (cache.has(path)) return cache.get(path);
  const res = await fetch("library/" + path.split("/").map(encodeURIComponent).join("/"));
  if (!res.ok) throw new Error("HTTP " + res.status);
  const text = await res.text();
  cache.set(path, text);
  return text;
}
function showReader() {
  if (!reader.open) {
    opener = document.activeElement;
    reader.showModal();
    document.documentElement.style.overflow = "hidden";
  }
}
function openSkill(key, file, push) {
  if (!reader.open) flushTyped();
  const skill = findSkill(key);
  if (!skill || file === "SKILL.md") file = "";
  const path = skill ? skill.path + "/" + (file || "SKILL.md") : key;
  const known = skill ? ["", skill.readme && "README.md", skill.sources && "references/sources.md"].includes(file || "")
    : lib.index.files.includes(key) && /\.md$/.test(key);
  if (!known) {
    toast("That file is not in the library");
    if (!reader.open) closeState();
    return;
  }
  state.skill = key; state.file = file || "";
  /* One history entry per reader visit: Back closes it, however many files were read. */
  if (push && !reader.open) { history.pushState({ skill: key }, "", url()); pushed = true; }
  else history.replaceState({ skill: key }, "", url());
  document.title = (skill ? skill.name : path) + " | Academic Skills";
  showReader();
  paintReader(skill, path);
}
function closeState() {
  state.skill = ""; state.file = "";
  history.replaceState({}, "", url());
}
async function paintReader(skill, path) {
  const mine = ++ticket;
  const title = h("h2", { id: "rd-title", tabindex: "-1" }, skill ? skill.name : path.split("/").slice(-2).join("/"));
  const body = h("div", { class: "rdbody" }, h("p", {}, "Loading…"));
  const tab = (label, file) => h("button", { type: "button", "aria-pressed": String((state.file || "") === file),
    onclick: () => openSkill(keyOf(skill), file, true) }, label);
  let text = "";
  const head = h("div", { class: "rdhead" },
    h("div", { class: "rdtop" }, title,
      h("button", { type: "button", class: "iconbtn", "aria-label": "Close", onclick: () => reader.close() }, icon("close", 17))),
    h("p", { class: "rdpath" }, "library/" + path),
    skill ? skillBadges(skill, true) : null,
    h("div", { class: "rdtabs" },
      skill ? h("div", { class: "seg", role: "group", "aria-label": "File" }, tab("SKILL.md", ""),
        skill.readme ? tab("README", "README.md") : null, skill.sources ? tab("Sources", "references/sources.md") : null) : null,
      h("button", { type: "button", class: "btn", onclick: () => text && copy(text, "File copied") }, "Copy file"),
      h("a", { class: "btn", href: "library/" + path, target: "_blank", rel: "noopener" }, "Raw")));
  reader.replaceChildren(head, body);
  reader.scrollTop = 0;
  placeToast();
  title.focus({ preventScroll: true });
  try {
    text = await fetchText(path);
  } catch (e) {
    if (mine !== ticket) return;
    body.replaceChildren(h("p", {}, "This file could not be loaded. Check the connection and try again."),
      h("button", { type: "button", class: "btn", onclick: () => paintReader(skill, path) }, "Try again"));
    return;
  }
  if (mine !== ticket) return;
  const prose = h("div", { class: "prose" });
  try {
    if (text.length > PLAIN_OVER) throw new RangeError("shown as plain text");
    prose.append(renderMarkdown(parse(splitFrontmatter(text).body), document, { demote: 1, link: href => linkTarget(path, href), code: codeTarget }));
  } catch (e) {
    prose.replaceChildren(h("div", { class: "cb" }, h("pre", { tabindex: "0" }, h("code", {}, text))));
  }
  const parts = [];
  if (skill && !state.file) {
    parts.push(installBox([skill], "Install " + skill.name));
    const refs = referenced(text, skill);
    if (refs.length) parts.push(h("p", { class: "refs" }, "This skill refers to ",
      refs.map((s, n) => [n ? ", " : "", h("a", { href: skillHref(s), data: { skill: keyOf(s) } }, s.name)]),
      refs.length > 1 ? ". Install them too if you want them at hand." : ". Install it too if you want it at hand."));
  }
  if (/(^|\/)(README|INSTALL)\.md$/.test(path) && /cp -R /.test(text)) parts.push(h("p", { class: "refs" },
    /cp -R packs\/\*\//.test(text) ? "The copy commands in this file do not work as written. "
      : "The copy commands in this file expect a checkout of the repository. ",
    skill ? ["To install from this site, use the box on the ", h("a", { href: skillHref(skill), data: { skill: keyOf(skill) } }, "SKILL.md tab"), "."]
      : "To install from this site, open a skill and use its install box."));
  for (const v of lib.venues) if (v.lostHost && text.includes(v.lostHost)) parts.unshift(lostNote(v));
  parts.push(prose);
  if (skill && skill.stage && skill.venue) parts.push(nearby(skill));
  body.replaceChildren(...parts);
  body.scrollTop = reader.scrollTop = 0;
}
/* The mirror stays as it is, so a domain that changed hands is called out here. */
function lostNote(v) {
  return h("p", { class: "warn" }, h("b", {}, "Do not open " + v.lostHost + ". "),
    "These files give it as the " + v.name + " address, but it now belongs to someone else and shows gambling. The conference is at ",
    h("a", { href: v.site, target: "_blank", rel: "noopener noreferrer" }, new URL(v.site).hostname), ".");
}
/* Skills name each other by repository path, as code. Make those paths links. */
function codeTarget(value) {
  const m = /^((?:skills|packs)\/[a-z0-9\/-]+?)\/?(?:SKILL\.md)?$/.exec(value);
  const skill = lib.byKey.get(value) || (m && lib.skills.find(s => s.path === m[1]));
  return skill ? { href: skillHref(skill), data: { skill: keyOf(skill) } } : null;
}
function referenced(text, self) {
  const found = new Set();
  for (const m of text.matchAll(/\b(skills\/shared\/[a-z-]+|packs\/[a-z0-9-]+\/skills\/[a-z0-9-]+)/g)) {
    const skill = lib.skills.find(s => s.path === m[1]);
    if (skill && skill !== self) found.add(skill);
  }
  if (/\bshared literature skill\b/i.test(text)) {
    const skill = lib.byKey.get("skills/shared/literature");
    if (skill && skill !== self) found.add(skill);
  }
  return Array.from(found);
}
function linkTarget(from, href) {
  const target = resolveLink(from, href, lib.lostHosts);
  if (!target) return null;
  if (target.external) return { href: target.external, external: true };
  if (target.anchor) return null;
  const path = target.path.replace(/\/$/, "");
  /* Folders nest (skills/cv/cvpr and skills/cv/cvpr/poster): the longest path wins. */
  const inSkill = lib.skills.filter(s => path === s.path || path.startsWith(s.path + "/")).sort((a, b) => b.path.length - a.path.length)[0];
  if (inSkill) {
    const rest = path.slice(inSkill.path.length + 1);
    const file = rest === "SKILL.md" || rest === "" ? "" : rest;
    return { href: skillHref(inSkill, file), data: { skill: keyOf(inSkill), file } };
  }
  for (const candidate of [path, path + "/README.md"]) {
    if (lib.index.files.includes(candidate) && /\.md$/.test(candidate)) {
      return { href: url({ skill: candidate, file: "" }), data: { skill: candidate, file: "" } };
    }
  }
  return lib.index.files.includes(path) ? { href: "library/" + path, external: true } : null;
}
function nearby(skill) {
  const peers = lib.venues.filter(v => v.area === skill.venue.area && v.i !== skill.venue.i)
    .map(v => v.skills.find(s => s.stage.id === skill.stage.id)).filter(Boolean);
  const at = skill.venue.skills.indexOf(skill);
  const step = (s, label) => s ? h("a", { class: "btn", href: skillHref(s), data: { skill: keyOf(s) } }, label + ": " + s.stage.label) : null;
  return h("nav", { class: "near", "aria-label": "Related skills" },
    h("div", { class: "vtools" }, step(skill.venue.skills[at - 1], "Previous"), step(skill.venue.skills[at + 1], "Next")),
    peers.length ? [h("h3", {}, skill.stage.label + " at other " + skill.venue.areaShort + " venues"),
      h("div", { class: "chips" }, peers.map(s => h("a", { class: "chip", href: skillHref(s), data: { skill: keyOf(s) } }, s.venue.name)))] : null);
}
function openPack(venue, push) {
  if (push) flushTyped();
  state.skill = ""; state.file = "";
  if (push && !reader.open) { history.pushState({ pack: venue.id }, "", url()); pushed = true; }
  showReader();
  ticket++;
  const title = h("h2", { id: "rd-title", tabindex: "-1" }, "Install the " + venue.name + " pack");
  reader.replaceChildren(
    h("div", { class: "rdhead" }, h("div", { class: "rdtop" }, title,
      h("button", { type: "button", class: "iconbtn", "aria-label": "Close", onclick: () => reader.close() }, icon("close", 17))),
      h("p", { class: "rdpath" }, "library/packs/" + venue.id + "/"), venueBadges(venue)),
    h("div", { class: "rdbody" }, venue.lostHost ? lostNote(venue) : null, installBox(venue.skills, plural(venue.skills.length, "skill", "skills")),
      h("div", {}, venue.skills.map(skillRow))));
  placeToast();
  title.focus({ preventScroll: true });
}

/* ---------- events ---------- */
/* The controls that do not need the library: theme, drawer, folded table. */
let closeRail = () => {};
function wireShell() {
  wireChrome();
  const rail = $("rail"), mask = $("railmask"), menu = $("menubtn");
  const behind = [".schema-breadcrumbs", ".scene", "main", "footer"].map(s => document.querySelector(s)).filter(Boolean);
  /* The bar starts below the breadcrumb, so the drawer starts where the bar ends. */
  const place = () => { rail.style.top = mask.style.top = document.querySelector(".bar").getBoundingClientRect().bottom + "px"; };
  const follow = () => { if (rail.classList.contains("open")) place(); };
  window.addEventListener("resize", follow);
  window.addEventListener("scroll", follow, { passive: true });
  const setRail = open => {
    if (open) place();
    rail.classList.toggle("open", open); mask.classList.toggle("on", open);
    behind.forEach(node => { node.inert = open; });
    document.documentElement.style.overflow = open ? "hidden" : "";
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close filters" : "Open filters");
  };
  menu.addEventListener("click", () => {
    const open = !rail.classList.contains("open");
    setRail(open);
    if (open) { const first = rail.querySelector("button"); if (first) first.focus({ preventScroll: true }); }
  });
  mask.addEventListener("click", () => { setRail(false); menu.focus(); });
  matchMedia("(max-width: 1000px)").addEventListener("change", event => {
    if (event.matches) return;
    if (rail.classList.contains("open")) setRail(false);
    rail.style.top = "";
  });
  document.addEventListener("keydown", event => {
    const inField = /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName);
    if (event.key === "Escape" && rail.classList.contains("open")) { setRail(false); menu.focus(); return; }
    if (reader.open) return;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("q").focus(); $("q").select(); return; }
    if (inField || event.metaKey || event.ctrlKey || event.altKey) return;
    /* Only from the page itself, so speech input or a stray key on a control does nothing. */
    if (event.key === "/" && event.target === document.body) { event.preventDefault(); $("q").focus(); }
  });
  /* Phones start with the table folded, so the results are one screen away.
     Wider screens have no control to open it, so there it is always open. */
  closeRail = () => { if (rail.classList.contains("open")) setRail(false); };
  const narrow = matchMedia("(max-width: 720px)");
  const fold = () => { $("ptbox").open = !narrow.matches; };
  narrow.addEventListener("change", fold);
  fold();
  $("ptbox").classList.add("wired");
}

function wire() {
  $("q").addEventListener("input", () => {
    clearTimeout(typing);
    typing = setTimeout(runTyped, 70);
  });
  $("q").addEventListener("keydown", event => {
    if (event.key === "Enter") {
      closeRail();
      runTyped();
      $("results-h").scrollIntoView({ block: "start" });
    }
  });
  $("sort").addEventListener("change", () => change({ sort: $("sort").value }));
  $("views").addEventListener("click", event => {
    const b = event.target.closest("[data-view]");
    if (b) change({ view: b.dataset.view });
  });
  $("tries").addEventListener("click", event => {
    const b = event.target.closest("[data-q]");
    if (!b) return;
    $("q").value = b.dataset.q;
    change({ q: b.dataset.q });
    $("results-h").scrollIntoView({ block: "start" });
  });
  $("ptwrap").addEventListener("click", event => {
    const el = event.target.closest(".el");
    if (!el || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
    event.preventDefault();
    const id = el.dataset.v, picking = state.venue !== id;
    /* A dimmed tile is outside the current search, so picking it starts over. */
    const inSearch = search(lib, state.q, Object.assign(filters(), { venue: "" })).groups.some(g => g.venue.id === id);
    if (picking && !inSearch) {
      $("q").value = "";
      change(Object.assign(noFilters(), { q: "", venue: id, view: "venues" }));
    } else change({ venue: picking ? id : "", view: "venues" });
    if (picking) { $("results-h").scrollIntoView({ block: "start" }); $("results-h").focus({ preventScroll: true }); }
  });
  /* Skill links anywhere: results, tree, reader, rendered Markdown. */
  document.addEventListener("click", event => {
    const a = event.target.closest("a[data-skill]");
    if (!a || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
    event.preventDefault();
    openSkill(a.dataset.skill, a.dataset.file || "", true);
  });
  wireCopyButtons(document);
  reader.addEventListener("close", () => {
    document.documentElement.style.overflow = "";
    placeToast();
    ticket++;
    document.title = BASE_TITLE;
    if (starsMoved) { starsMoved = false; if (state.starred) renderAll(); else renderFacets(); }
    const back = opener && opener !== document.body && opener.isConnected ? opener : $("results-h");
    opener = null;
    back.focus({ preventScroll: true });
    if (pushed) { pushed = false; history.back(); }
    else if (state.skill) closeState();
  });
  /* Close on a press that starts and ends on the backdrop, so that selecting
     text and letting go outside the reader does not close it. */
  let down = null;
  reader.addEventListener("pointerdown", event => { down = event.target; });
  reader.addEventListener("click", event => { if (event.target === reader && down === reader) reader.close(); });
  window.addEventListener("popstate", event => {
    const before = listUrl();
    readUrl();
    const wanted = state.skill, pack = lib.byVenue.get(event.state && event.state.pack);
    pushed = !!(wanted || pack);
    const kept = earlyQuery;
    earlyQuery = "";
    if (!pushed && reader.open) reader.close();
    /* Going back from the reader leaves the list as it was: focus and open folders stay. */
    if (listUrl() !== before) {
      if (!typing) $("q").value = state.q;
      renderAll();
    }
    if (wanted) openSkill(wanted, state.file, false);
    else if (pack) openPack(pack, false);
    else if (kept && kept !== state.q) { $("q").value = kept; change({ q: kept }); }
  });
  window.addEventListener("storage", event => {
    if (event.key !== "cce_ac_stars") return;
    stars = readStars();
    if (reader.open) starsMoved = true;
    else if (state.starred) renderAll();
    else {
      /* Leave the list alone: rebuilding it would close folders and drop focus. */
      renderFacets();
      document.querySelectorAll("#results .minibtn[data-star]").forEach(b => {
        const on = stars.has(b.dataset.star);
        b.setAttribute("aria-pressed", String(on));
        b.replaceChildren(icon("star", 15, on));
      });
    }
  });
  motion();
}

/* Depth: the backdrop drifts with scroll and the table tilts toward the
   pointer. Transform only, one write per frame, off for touch and for
   visitors who asked for less motion. */
function motion() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(pointer: coarse)").matches) return;
  const scene = document.querySelector(".scene"), wrap = $("ptwrap");
  let frame = 0, rx = 0, ry = 0, visible = true;
  const paint = () => {
    frame = 0;
    scene.style.setProperty("--sy", String(Math.min(window.scrollY, 1400)));
    wrap.style.setProperty("--rx", rx.toFixed(2));
    wrap.style.setProperty("--ry", ry.toFixed(2));
  };
  const queue = () => { if (!frame && visible) frame = requestAnimationFrame(paint); };
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; }).observe(scene);
  window.addEventListener("scroll", queue, { passive: true });
  wrap.addEventListener("pointermove", event => {
    const box = wrap.getBoundingClientRect();
    ry = ((event.clientX - box.left) / box.width - .5) * 5;
    rx = ((event.clientY - box.top) / box.height - .5) * -4;
    queue();
  });
  wrap.addEventListener("pointerleave", () => { rx = ry = 0; queue(); });
}

/* ---------- start ---------- */
const BASE_TITLE = document.title;
/* Typed while the page loaded behind an open reader: the closed entry does not have it yet. */
let earlyQuery = "";
async function start() {
  wireShell();
  try {
    const res = await fetch("data/index.json");
    if (!res.ok) throw new Error("HTTP " + res.status);
    lib = buildLibrary(await res.json());
  } catch (e) {
    const message = "The library could not be loaded";
    closeRail();
    $("results-h").textContent = message;
    $("live").textContent = message;
    $("q").value = new URLSearchParams(location.search).get("q") || $("q").value;
    $("q").disabled = $("menubtn").disabled = true;
    document.querySelector(".kbdhint").hidden = true;
    $("results").replaceChildren(h("div", { class: "empty" }, h("p", {}, "The skill index did not arrive. The venue table above still links to each venue's page."),
      h("button", { type: "button", class: "btn", onclick: () => location.reload() }, "Reload")));
    return;
  }
  /* Whatever was typed while the index loaded counts as the search. */
  const early = $("q").value;
  readUrl();
  if (early.trim()) state.q = early.slice(0, MAX_QUERY_LENGTH);
  if ($("q").value !== state.q) $("q").value = state.q;
  $("views").hidden = false;
  $("tries").classList.add("ready");
  wire();
  renderAll();
  const at = history.state || {};
  const pack = lib.byVenue.get(at.pack);
  if (state.skill && at.skill === state.skill) {
    /* A reload: the closed page is already behind this entry. */
    pushed = true;
    earlyQuery = early.trim() ? state.q : "";
    openSkill(state.skill, state.file, false);
  } else if (state.skill) {
    /* Opened from a shared link: put a closed page behind it so Back works. */
    const key = state.skill, file = state.file;
    state.skill = state.file = "";
    history.replaceState({}, "", url());
    openSkill(key, file, true);
  } else if (pack) {
    pushed = true;
    openPack(pack, false);
  } else if (early.trim()) history.replaceState({}, "", url());
}
start();

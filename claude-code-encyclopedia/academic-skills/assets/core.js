/* Pure logic for the academic-skills finder: search, filters, tags, install
   commands. No DOM, so tests/academic_skills.test.mjs can run it under Node. */

export const SITE_BASE =
  "https://www.ayanzadeh.com/claude-code-encyclopedia/academic-skills/library/";

export const CORE_FACET = ["A*", "A", "B", "other"];
export const CCF_FACET = ["A", "B", "C", "none"];
export const MAX_QUERY_LENGTH = 160;
export const MAX_QUERY_TERMS = 12;

/* ---------- text ---------- */
export function fold(value) {
  return String(value == null ? "" : value)
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}
export function tokens(value) {
  return fold(value).replace(/&/g, " ").split(/[^a-z0-9]+/).filter(Boolean);
}
/* "IEEE S&P" -> "ieeesp", "USENIX-Security" -> "usenixsecurity" */
export function squash(value) {
  return fold(value).replace(/[^a-z0-9]+/g, "");
}

const STOP = new Set(("a an and at by for from in into is it me my of on or our paper papers skill skills " +
  "that the this to venue venues want with").split(" "));

/* ---------- facets ---------- */
export function coreFacet(venue) {
  if (!venue) return null;
  const rank = venue.core && venue.core.rank;
  return rank === "A*" || rank === "A" || rank === "B" ? rank : "other";
}
export function ccfFacet(venue) {
  if (!venue) return null;
  return (venue.ccf && venue.ccf.rank) || "none";
}

/* Maps, not objects: a query such as "core:constructor" must find nothing. */
const CORE_WORDS = new Map([["a*", "A*"], ["astar", "A*"], ["a-star", "A*"], ["a", "A"], ["b", "B"],
  ["unranked", "other"], ["other", "other"], ["none", "other"]]);
const CCF_WORDS = new Map([["a", "A"], ["b", "B"], ["c", "C"], ["none", "none"], ["unlisted", "none"], ["other", "none"]]);

/* Split a raw query into free-text terms and rank filters.
   Understands: core:A*  core a  a*  ccf:B  ccf b  rank:a  icore a  stage:rebuttal
   area:vision  venue:cvpr  type:journal  new */
export function parseQuery(raw) {
  const query = String(raw || "").slice(0, MAX_QUERY_LENGTH);
  const parts = fold(query).split(/\s+/).filter(Boolean).slice(0, MAX_QUERY_TERMS);
  const out = { terms: [], core: new Set(), ccf: new Set(), stage: "", area: "", venue: "", kind: "", rising: false };
  const clean = part => part.replace(/^[("'\[]+|[)"'\],.;!?]+$/g, "");
  for (let i = 0; i < parts.length; i++) {
    const part = clean(parts[i]);
    if (!part) continue;
    const field = part.match(/^(core|icore|rank|ccf|stage|area|field|venue|conf|conference|type|kind|new):(.*)$/);
    if (field) {
      const value = field[2];
      if (!value) continue;
      switch (field[1]) {
        case "core": case "icore": case "rank":
          value.split(",").forEach(v => CORE_WORDS.has(v) && out.core.add(CORE_WORDS.get(v))); break;
        case "ccf":
          value.split(",").forEach(v => CCF_WORDS.has(v) && out.ccf.add(CCF_WORDS.get(v))); break;
        case "stage": out.stage = value; break;
        case "area": case "field": out.area = value; break;
        case "venue": case "conf": case "conference": out.venue = value; break;
        case "type": case "kind": out.kind = value; break;
        case "new": out.rising = true; break;
      }
      continue;
    }
    if (part === "a*" || part === "astar" || part === "a-star") { out.core.add("A*"); continue; }
    const next = i + 1 < parts.length ? clean(parts[i + 1]) : "";
    if ((part === "core" || part === "icore" || part === "rank" || part === "ranked") && CORE_WORDS.has(next)) {
      out.core.add(CORE_WORDS.get(next)); i++; continue;
    }
    if (part === "ccf" && CCF_WORDS.has(next)) { out.ccf.add(CCF_WORDS.get(next)); i++; continue; }
    if (part === "core" || part === "icore" || part === "rank" || part === "ranked" || part === "ccf") {
      /* A bare system name is not a filter and matches nothing useful. */
      continue;
    }
    if (STOP.has(part)) continue;
    /* "s&p", "camera-ready", "usenix-security": keep the squashed form too. */
    const bits = tokens(part);
    if (bits.length > 1) out.terms.push({ text: squash(part), parts: bits });
    else if (bits.length === 1 && !STOP.has(bits[0])) out.terms.push({ text: bits[0], parts: bits });
  }
  return out;
}

/* ---------- documents ---------- */
function addTokens(map, list, weight) {
  for (const token of list) {
    if (token && (map.get(token) || 0) < weight) map.set(token, weight);
  }
}

/* Turn the generated index into searchable records. */
export function buildLibrary(index) {
  const areas = new Map(index.areas.map(area => [area.id, area]));
  const stages = index.stages;
  const stageTokens = stages.map(stage => {
    const map = new Map();
    addTokens(map, [squash(stage.label)], 60);
    addTokens(map, tokens(stage.label), 50);
    addTokens(map, (stage.words || []).flatMap(word => [squash(word)].concat(tokens(word))), 45);
    addTokens(map, tokens(stage.phase), 14);
    return map;
  });
  const venues = index.venues.map((venue, i) => {
    const map = new Map();
    const area = areas.get(venue.area);
    addTokens(map, [squash(venue.name), squash(venue.id)], 120);
    addTokens(map, (venue.aliases || []).map(squash), 100);
    addTokens(map, tokens(venue.name).concat(tokens(venue.id)), 70);
    addTokens(map, (venue.aliases || []).flatMap(tokens), 55);
    addTokens(map, tokens(venue.fullName), 22);
    addTokens(map, tokens(venue.field).concat(tokens(area && area.label), (area && area.words) || []), 24);
    addTokens(map, tokens(venue.kind), 12);
    return Object.assign({}, venue, { i, tokens: map, areaLabel: area ? area.label : "", skills: [] });
  });
  const skills = index.skills.map((row, i) => {
    const [name, venueIndex, stageIndex, words, description, path, collection, mask] = row;
    const venue = venueIndex >= 0 ? venues[venueIndex] : null;
    const stage = stageIndex >= 0 ? stages[stageIndex] : null;
    const map = new Map();
    addTokens(map, [squash(name)], 110);
    addTokens(map, tokens(name), 30);
    addTokens(map, tokens(description), 8);
    addTokens(map, tokens(collection), 10);
    const files = mask == null ? 3 : mask;
    const skill = {
      i, name, venue, stage, words, description,
      path: path || "packs/" + venue.id + "/skills/" + name,
      collection: collection || "pack", readme: !!(files & 1), sources: !!(files & 2), tokens: map,
      stageTokens: stageIndex >= 0 ? stageTokens[stageIndex] : null
    };
    /* Pack names are unique; the older drafts reuse some, so those go by path. */
    skill.key = skill.collection === "pack" ? skill.name : skill.path;
    if (venue && skill.collection === "pack") venue.skills.push(skill);
    return skill;
  });
  return { index, areas: index.areas, stages, stageTokens, venues, skills,
    byKey: new Map(skills.map(skill => [skill.key, skill])),
    byVenue: new Map(venues.map(venue => [venue.id, venue])) };
}

/* ---------- matching ---------- */
function hit(map, term) {
  if (!map) return 0;
  const exact = map.get(term);
  if (exact) return exact;
  if (term.length < 2) return 0;
  let best = 0;
  for (const [token, weight] of map) {
    if (weight * 0.6 <= best) continue;
    if (token.startsWith(term)) best = weight * 0.6;
    else if (term.length >= 4 && token.includes(term)) best = Math.max(best, weight * 0.3);
  }
  return best;
}
/* Venue and stage maps are shared by many skills, so one search reuses their scores. */
function scorer() {
  const memo = new Map();
  const cached = (map, term) => {
    if (!map) return 0;
    let seen = memo.get(map);
    if (!seen) memo.set(map, seen = new Map());
    if (!seen.has(term)) seen.set(term, hit(map, term));
    return seen.get(term);
  };
  const both = (term, score) => {
    let best = score(term.text);
    if (term.parts.length > 1) {
      let sum = 0;
      for (const part of term.parts) {
        const s = score(part);
        if (!s) { sum = 0; break; }
        sum += s;
      }
      best = Math.max(best, sum / term.parts.length);
    }
    return best;
  };
  return {
    venue: (term, venue) => both(term, t => cached(venue && venue.tokens, t)),
    skill: (term, skill) => both(term, t => Math.max(
      cached(skill.venue && skill.venue.tokens, t), cached(skill.stageTokens, t), hit(skill.tokens, t)))
  };
}

export function matchesFilters(skill, f) {
  const venue = skill.venue;
  if (f.core && f.core.size && !(venue && f.core.has(coreFacet(venue)))) return false;
  if (f.ccf && f.ccf.size && !(venue && f.ccf.has(ccfFacet(venue)))) return false;
  if (f.area && f.area.size && !(venue && f.area.has(venue.area))) return false;
  if (f.stage && f.stage.size && !(skill.stage && f.stage.has(skill.stage.id))) return false;
  if (f.kind && f.kind.size) {
    const kind = venue ? venue.kind : "shared";
    if (!f.kind.has(kind)) return false;
  }
  if (f.tag && f.tag.size) {
    for (const tag of f.tag) if (!(venue && (venue.tags || []).includes(tag))) return false;
  }
  if (f.venue && !(venue && venue.id === f.venue)) return false;
  if (f.starred && !f.starred.has(skill.key)) return false;
  return true;
}

function queryFilter(q, skill) {
  const venue = skill.venue;
  if (q.core.size && !(venue && q.core.has(coreFacet(venue)))) return false;
  if (q.ccf.size && !(venue && q.ccf.has(ccfFacet(venue)))) return false;
  if (q.rising && !(venue && (venue.tags || []).includes("new-a-star"))) return false;
  if (q.venue) {
    const want = squash(q.venue);
    if (!venue || ![venue.id, venue.name].concat(venue.aliases || []).some(x => squash(x) === want)) return false;
  }
  if (q.area && !(venue && (hit(venue.tokens, squash(q.area)) >= 12))) return false;
  if (q.stage && !(hit(skill.stageTokens, squash(q.stage)) > 0)) return false;
  if (q.kind) {
    const kind = venue ? venue.kind : "shared";
    if (!kind.startsWith(q.kind)) return false;
  }
  return true;
}

const RANK_ORDER = { "A*": 0, "A": 1, "B": 2, "other": 3 };
const CCF_ORDER = { "A": 0, "B": 1, "C": 2, "none": 3 };
const COLLECTION_ORDER = { pack: 0, shared: 1, draft: 2 };

/* "chi accessibility", "siggraph asia" and "usenix security" are one name each. */
function joinNames(terms, isVenue) {
  const out = [];
  for (let i = 0; i < terms.length; i++) {
    let used = 1;
    for (let n = 3; n > 1; n--) {
      const run = terms.slice(i, i + n);
      if (run.length < n) continue;
      const joined = { text: run.map(t => t.text).join(""), parts: run.flatMap(t => t.parts) };
      if (isVenue(joined)) { out.push(joined); used = n; break; }
    }
    if (used === 1) out.push(terms[i]);
    i += used - 1;
  }
  return out;
}

/* The one search used by every view. Returns skills (ranked) and the same
   result grouped by venue, so counts agree between the views. */
export function search(library, rawQuery, filters) {
  const q = parseQuery(rawQuery);
  const f = filters || {};
  const score = scorer();
  const scan = accept => {
    const out = [];
    for (const skill of library.skills) {
      if (!matchesFilters(skill, f) || !queryFilter(q, skill)) continue;
      let total = accept(skill);
      if (total < 0) continue;
      if (skill.collection !== "pack") total *= 0.9;
      out.push({ skill, score: total });
    }
    return out;
  };
  /* A word that names a stage ("rebuttal") has to match the stage, the skill's
     name or the venue. A passing mention in a description is not enough. */
  const isStage = term => library.stageTokens.some(map => (map.get(term.text) || 0) >= 45);
  const every = (terms, skill) => {
    let total = 0;
    for (const term of terms) {
      const s = score.skill(term, skill);
      if (!s || (s < 14 && stageTerms.has(term))) return -1;
      total += s;
    }
    return total;
  };
  /* A word that is exactly a venue's name or alias has to match the venue, not
     a description that mentions it as a sibling ("rather than ICCV"). Several
     venue names widen the search; every other word narrows it. */
  const isVenue = term => library.venues.some(v => (v.tokens.get(term.text) || 0) >= 100);
  const terms = joinNames(q.terms, isVenue);
  const venueTerms = terms.filter(isVenue);
  const otherTerms = terms.filter(term => !venueTerms.includes(term));
  const stageTerms = new Set(otherTerms.filter(isStage));
  let kept = [];
  if (venueTerms.length) {
    kept = scan(skill => {
      let best = 0;
      for (const term of venueTerms) best = Math.max(best, score.venue(term, skill.venue));
      if (best < 55) return -1;
      const rest = every(otherTerms, skill);
      return rest < 0 ? -1 : best + rest;
    });
  }
  if (!kept.length) kept = scan(skill => every(terms, skill));
  if (!kept.length && terms.length !== q.terms.length) kept = scan(skill => every(q.terms, skill));
  kept.sort((a, b) =>
    b.score - a.score ||
    COLLECTION_ORDER[a.skill.collection] - COLLECTION_ORDER[b.skill.collection] ||
    rankKey(a.skill.venue) - rankKey(b.skill.venue) ||
    a.skill.i - b.skill.i);

  const groups = new Map();
  for (const r of kept) {
    if (!r.skill.venue || r.skill.collection !== "pack") continue;
    let group = groups.get(r.skill.venue.i);
    if (!group) groups.set(r.skill.venue.i, group = { venue: r.skill.venue, skills: [], score: 0 });
    group.skills.push(r.skill);
    group.score = Math.max(group.score, r.score);
  }
  for (const group of groups.values()) group.skills.sort((a, b) => a.i - b.i);
  return { query: q, skills: kept.map(r => r.skill), groups: Array.from(groups.values()) };
}
function rankKey(venue) {
  return venue ? RANK_ORDER[coreFacet(venue)] * 10 + CCF_ORDER[ccfFacet(venue)] : 99;
}

export const SORTS = {
  best: (a, b) => b.score - a.score || rankKey(a.venue) - rankKey(b.venue) || a.venue.name.localeCompare(b.venue.name),
  core: (a, b) => RANK_ORDER[coreFacet(a.venue)] - RANK_ORDER[coreFacet(b.venue)] || a.venue.name.localeCompare(b.venue.name),
  ccf: (a, b) => CCF_ORDER[ccfFacet(a.venue)] - CCF_ORDER[ccfFacet(b.venue)] || a.venue.name.localeCompare(b.venue.name),
  name: (a, b) => a.venue.name.localeCompare(b.venue.name)
};

/* Counts for one facet, computed with that facet's own selection removed, so a
   chip always says how many results it would give next to the other filters. */
export function facetCounts(library, rawQuery, filters, facet, keyOf) {
  const open = Object.assign({}, filters, { [facet]: new Set() });
  const counts = new Map();
  const seen = new Map();
  for (const skill of search(library, rawQuery, open).skills) {
    const key = keyOf(skill);
    if (key == null) continue;
    for (const k of Array.isArray(key) ? key : [key]) {
      counts.set(k, (counts.get(k) || 0) + 1);
      if (skill.venue && skill.collection === "pack") {
        if (!seen.has(k)) seen.set(k, new Set());
        seen.get(k).add(skill.venue.i);
      }
    }
  }
  return { skills: counts, venues: new Map(Array.from(seen, ([k, set]) => [k, set.size])) };
}

/* ---------- did you mean ---------- */
export function distance(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  let before = [], prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1);
    }
    before = prev; prev = row;
  }
  return prev[b.length];
}
export function suggest(library, rawQuery) {
  const q = parseQuery(rawQuery);
  const out = [];
  for (const term of q.terms) {
    if (term.text.length < 3) continue;
    for (const venue of library.venues) {
      for (const label of [venue.name, venue.id].concat(venue.aliases || [])) {
        const key = squash(label);
        const d = distance(term.text, key);
        if (d <= (key.length >= 6 ? 2 : 1)) { out.push({ venue, d }); break; }
      }
    }
  }
  out.sort((a, b) => a.d - b.d || a.venue.name.localeCompare(b.venue.name));
  return Array.from(new Set(out.map(x => x.venue))).slice(0, 4);
}

/* ---------- install commands ---------- */
export const AGENTS = {
  claude: { label: "Claude Code", user: ".claude/skills", project: ".claude/skills", check: "/skills" },
  codex: { label: "Codex", user: ".agents/skills", project: ".agents/skills", check: "/skills" },
  antigravity: { label: "Antigravity", user: ".gemini/config/skills", project: ".agents/skills", check: "/skills" }
};

/* skills: [{name, path, sources}]. Every name and path comes from the generated
   index, where the build rejects anything outside [a-z0-9-/]. */
export function installCommand(skills, options) {
  const opt = Object.assign({ agent: "claude", scope: "user", os: "mac", base: SITE_BASE }, options);
  const agent = Object.hasOwn(AGENTS, opt.agent) ? AGENTS[opt.agent] : AGENTS.claude;
  const folder = opt.scope === "project" ? agent.project : agent.user;
  const files = skill => skill.sources ? ["SKILL.md", "references/sources.md"] : ["SKILL.md"];
  const parent = path => path.slice(0, path.lastIndexOf("/"));
  const same = skills.length > 1 && skills.every(s => parent(s.path) === parent(skills[0].path) &&
    s.path.endsWith("/" + s.name) && !!s.sources === !!skills[0].sources);

  if (opt.os === "win") {
    const root = (opt.scope === "project" ? "" : "$HOME\\") + folder.replace(/\//g, "\\");
    const lines = ['$root = "' + root + '"'];
    const block = (name, url, list, pad) => {
      lines.push(pad + 'New-Item -ItemType Directory -Force "$root\\' + name + (list.length > 1 ? "\\references" : "") + '" | Out-Null');
      for (const file of list) {
        lines.push(pad + 'Invoke-WebRequest -UseBasicParsing "' + url + "/" + file + '" -OutFile "$root\\' + name + "\\" + file.replace(/\//g, "\\") + '"');
      }
    };
    if (same) {
      lines.push('$base = "' + opt.base + parent(skills[0].path) + '"');
      lines.push("foreach ($s in " + skills.map(s => "'" + s.name + "'").join(",") + ") {");
      block("$s", "$base/$s", files(skills[0]), "  ");
      lines.push("}");
    } else {
      skills.forEach(s => block(s.name, opt.base + s.path, files(s), ""));
    }
    return lines.join("\n");
  }

  const root = (opt.scope === "project" ? "" : "~/") + folder;
  if (same) {
    const list = files(skills[0]);
    return ["base=" + opt.base + parent(skills[0].path),
      "for s in " + skills.map(s => s.name).join(" ") + "; do",
      "  mkdir -p " + root + "/$s" + (list.length > 1 ? "/references" : "")]
      .concat(list.map(file => "  curl -fsSL $base/$s/" + file + " -o " + root + "/$s/" + file), ["done"]).join("\n");
  }
  return skills.map(s => {
    const list = files(s);
    return ["mkdir -p " + root + "/" + s.name + (list.length > 1 ? "/references" : "")]
      .concat(list.map(file => "curl -fsSL " + opt.base + s.path + "/" + file + " -o " + root + "/" + s.name + "/" + file)).join("\n");
  }).join("\n");
}

/* ---------- links inside the mirrored files ---------- */
/* Resolve a relative link found in library/<from>. Returns a library path, an
   absolute http(s) URL, or null when the link is not safe or leaves the library. */
export function resolveLink(from, href) {
  const raw = String(href || "").trim();
  if (/^https?:\/\//i.test(raw)) return { external: raw };
  if (raw.startsWith("#")) return { anchor: raw };
  if (!raw || /^[a-z][a-z0-9+.-]*:/i.test(raw) || raw.startsWith("//") || raw.startsWith("/")) return null;
  const path = raw.split(/[?#]/)[0];
  const parts = from.split("/").slice(0, -1);
  for (const bit of path.split("/")) {
    if (!bit || bit === ".") continue;
    if (bit === "..") { if (!parts.length) return null; parts.pop(); }
    else parts.push(bit);
  }
  return { path: parts.join("/"), dir: path.endsWith("/") || !/\.[a-z]+$/i.test(path) };
}

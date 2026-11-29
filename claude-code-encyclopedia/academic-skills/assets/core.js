/* Pure logic for the academic-skills finder: search, filters, tags, install
   commands. No DOM, so tests/academic_skills.test.mjs can run it under Node. */

export const SITE_BASE =
  "https://www.ayanzadeh.com/claude-code-encyclopedia/academic-skills/library/";

export const CORE_FACET = ["A*", "A", "B", "other"];
export const CCF_FACET = ["A", "B", "C", "none"];
export const MAX_QUERY_LENGTH = 160;
export const MAX_QUERY_TERMS = 24;

/* ---------- text ---------- */
export function fold(value) {
  return String(value == null ? "" : value)
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/ı/g, "i");
}
export function tokens(value) {
  return fold(value).replace(/&/g, " ").split(/[^a-z0-9]+/).filter(Boolean);
}
/* "IEEE S&P" -> "ieeesp", "USENIX-Security" -> "usenixsecurity" */
export function squash(value) {
  return fold(value).replace(/[^a-z0-9]+/g, "");
}
export function singular(word) {
  if (word.length < 4 || /(ss|us|is)$/.test(word)) return word;
  if (word.length > 4 && word.endsWith("ies")) return word.slice(0, -3) + "y";
  if (/(x|ch|sh|ss)es$/.test(word)) return word.slice(0, -2);
  return word.endsWith("s") ? word.slice(0, -1) : word;
}
const IRREGULAR = new Map([["appendices", "appendix"]]);
/* Shorter spellings to try for a word the library does not know: "rebuttals",
   "reviewing", "rejection". Never used for a known word, so ASSETS, CCS and
   NDSS stay what they are. */
function stems(word) {
  const out = [IRREGULAR.get(word), singular(word)];
  for (const end of ["ing", "ed", "ion", "ions", "ers", "er"]) {
    if (word.length > end.length + 3 && word.endsWith(end)) {
      const base = word.slice(0, -end.length);
      out.push(base, base + "e");
    }
  }
  return out.filter(x => x && x !== word);
}

/* Words that carry no search meaning, including the ones in a typed question. */
const STOP = new Set(("a an and are as at be best by can could did do does doing each every find for from get " +
  "give go good great have help how i if in into is it its im kind like list long look looking make making " +
  "me my need of on or our paper papers please prepare preparing put should show skill skills so some " +
  "start tell that the their there these this those to top use using venue venues versus vs want was we " +
  "what when where which who why will with would write you your").split(" "));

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
/* Earlier drafts that belong to no venue have no type of their own. */
export function kindOf(skill) {
  if (skill.venue) return skill.venue.kind;
  return skill.collection === "shared" ? "shared" : null;
}

/* Maps, not objects: a query such as "core:constructor" must find nothing. */
const RANKS = {
  core: new Map([["a*", "A*"], ["astar", "A*"], ["a-star", "A*"], ["a", "A"], ["b", "B"],
    ["unranked", "other"], ["other", "other"], ["none", "other"]]),
  ccf: new Map([["a", "A"], ["b", "B"], ["c", "C"], ["none", "none"], ["unlisted", "none"], ["other", "none"]])
};
const NO_RANK = { core: "other", ccf: "none" };
const FIELD = /^(core|icore|rank|ranked|ccf|stage|area|field|venue|conf|conference|type|kind|new):(.*)$/;
const LISTS = /[,/|;]+/;

/* Split a raw query into words and rank filters. With a library it also knows
   venue names, so "cvpr/iccv", "CVPR'26" and "The Web Conference" are read as
   names. Understands: core:A*  core a  A* or A  ccf:B  CCF-B  rank:a  not in ccf
   stage:rebuttal  area:vision  venue:cvpr  type:journal  new:2026  new A* */
export function parseQuery(raw, library) {
  const names = library ? library.names : new Map();
  const out = { terms: [], core: new Set(), ccf: new Set(), stage: [], area: [], venue: [], kind: [],
    rising: false, ignored: [], read: 0 };
  const text = fold(String(raw == null ? "" : raw).slice(0, MAX_QUERY_LENGTH))
    .replace(/[‘’´`]/g, "'").replace(/[“”]/g, '"')
    .replace(/[^\x00-\x7f]+/g, other => {
      if (/[\p{L}\p{N}]/u.test(other)) out.ignored.push(other);
      return " ";
    })
    .replace(/\b(stage|area|field|venue|conf|conference|type|kind):\s*"([^"]*)"/g,
      (all, field, value) => field + ":" + value.trim().replace(/\s+/g, "-"))
    /* "ICORE 2026 A*", "ccf 2026: a": the edition is not a word of its own. */
    .replace(/\b(core|icore|ccf)[ \t_-]*(?:19|20)\d\d\b/g, "$1")
    .replace(/(^|[\s:=])n\/a(?=\s|$)/g, "$1none")
    .replace(/\b(core|icore|rank|ranked|ccf)[ \t]*[:=][ \t]*/g, "$1:")
    .replace(/\b(core|icore|ccf)[-_](?=(?:a\*|[a-c])(?![a-z0-9]))/g, "$1:")
    .replace(/\bccf([abc])(?![a-z0-9*])/g, "ccf:$1")
    .replace(/(^|\s)(a\*|[ab])-(?=rank|rated)/g, "$1$2 ");
  const parts = text.split(/\s+/).filter(Boolean).slice(0, MAX_QUERY_TERMS);
  const clean = part => (part || "").replace(/^[("'\[{]+|[)"'\]},.;!?/|]+$/g, "");
  const at = i => clean(parts[i]);
  const rankOf = (system, value) => RANKS[system].get(value) || "?";
  /* One unreadable value makes the whole list unreadable: no silent half answers. */
  const addRanks = (into, system, values) => {
    const ranks = values.map(v => rankOf(system, v));
    (ranks.includes("?") ? ["?"] : ranks).forEach(r => into.add(r));
  };
  const capitalA = /(?:\b(?:or|and)|[,&/|+])\s*A(?![A-Za-z*+])/.test(String(raw == null ? "" : raw));
  /* "A* and a rebuttal" has an article, "A* or A" a rank. */
  const article = k => at(k) === "a" && !capitalA && !/[,/|;]$/.test(parts[k]) && at(k + 1) &&
    !/^(or|and|core|icore|rank|ranked|rated|ccf)$|:/.test(at(k + 1));
  /* "core A* or A", "A*, A": a bare rank after or, and or a comma joins the one before. */
  const joinRanks = (system, i, into = out[system]) => {
    for (;;) {
      let k = i + 1;
      if (/^(or|and|&|\/|,|\||\+)$/.test(parts[k] || "")) k++;
      else if (!/[,/|;]$/.test(parts[i])) return i;
      if (!RANKS[system].has(at(k)) || article(k)) return i;
      into.add(rankOf(system, at(k)));
      i = k;
    }
  };
  const words = [];
  const add = piece => {
    const bits = tokens(piece);
    if (!bits.length) return;
    const joined = bits.join("");
    if (bits.length > 1 && library && !names.has(joined)) {
      /* "cvpr-rebuttal" and "cvpr-iccv" are two words; "cvpr-poster" is a skill. */
      let k = bits.length - 1;
      while (k > 0 && !names.has(bits.slice(0, k).join(""))) k--;
      if (k > 0 && library.skillNames.has(bits.join("-"))) { words.push({ text: joined, parts: bits, raw: piece, exact: true }); return; }
      if (k > 0) {
        words.push({ text: bits.slice(0, k).join(""), parts: bits.slice(0, k), raw: bits.slice(0, k).join(" ") });
        bits.slice(k).forEach(bit => words.push({ text: bit, parts: [bit], raw: bit, stop: STOP.has(bit) }));
        return;
      }
    }
    words.push({ text: joined, parts: bits, raw: piece, stop: STOP.has(joined) });
  };
  /* Is this the end of a name, alone or with the words read so far? */
  const before = (list, text) => [0, 1, 2, 3, 4].some(n => n <= list.length &&
    names.has(list.slice(list.length - n).map(w => w.text).join("") + text));
  const undated = value => {
    const plain = value.replace(/(?:[-_']?(?:19|20)\d\d|'\d\d)$/, "");
    const short = plain.match(/^(.*[a-z])-?\d\d$/);
    return short && !names.has(squash(plain)) && names.has(squash(short[1])) ? short[1] : plain;
  };
  for (let i = 0; i < parts.length; i++) {
    /* A year says which edition; a skill pack covers them all. */
    if (/^\(?'\d\d\)?[,.;!?]*$/.test(parts[i])) { out.read++; continue; }
    let part = clean(parts[i]);
    if (!part || !/[a-z0-9*]/.test(part)) continue;
    out.read++;
    if (/^(19|20)\d\d$/.test(part)) continue;
    const field = part.match(FIELD);
    if (field) {
      const values = field[2].split(LISTS).filter(Boolean);
      switch (field[1]) {
        case "core": case "icore": case "rank": case "ranked": case "ccf": {
          const system = field[1] === "ccf" ? "ccf" : "core";
          addRanks(out[system], system, values);
          if (values.length) i = joinRanks(system, i);
          break;
        }
        case "stage": out.stage.push(...values); break;
        case "area": case "field": out.area.push(...values); break;
        case "venue": case "conf": case "conference": out.venue.push(...values.map(undated)); break;
        case "type": case "kind": out.kind.push(...values); break;
        case "new": out.rising = true; break;
      }
      continue;
    }
    if (part === "new" && at(i + 1) === "a*") { out.rising = true; i++; continue; }
    if (/^(not|no|non|without)$/.test(part)) {
      const k = /^(in|a|any)$/.test(at(i + 1)) ? i + 2 : i + 1;
      const system = /^(core|icore)$/.test(at(k)) ? "core" : at(k) === "ccf" ? "ccf" : /^(rank|ranked)$/.test(at(k)) ? "core" : "";
      const inline = at(k).match(/^(core|icore|rank|ranked|ccf):(.+)$/);
      const bare = /^(a\*|astar|a-star)$/.test(at(i + 1));
      const named = inline ? (inline[1] === "ccf" ? "ccf" : "core") : bare ? "core" : system;
      const last = inline ? k : bare ? i + 1 : /^(rank|ranked|class|level)$/.test(at(k + 1)) ? k + 2 : k + 1;
      const values = (inline ? inline[2] : named ? at(last) : "").split(LISTS).filter(Boolean);
      if (named && values.length && values.every(v => RANKS[named].has(v) || /^[a-z][*+]*$/.test(v))) {
        /* "not CCF A" is everything else, not "has no class". */
        const not = new Set();
        addRanks(not, named, values);
        i = joinRanks(named, last, not);
        if (not.has("?")) out[named].add("?");
        else (named === "ccf" ? CCF_FACET : CORE_FACET).forEach(r => { if (!not.has(r)) out[named].add(r); });
        continue;
      }
      if (system) { out[system].add(NO_RANK[system]); i = /^(rank|ranked|class|list)$/.test(at(k + 1)) ? k + 1 : k; continue; }
    }
    if (part === "non-ccf") { out.ccf.add("none"); continue; }
    if (part === "unranked") { out.core.add("other"); continue; }
    if (/^(a\*|astar|a-star)$/.test(part)) { out.core.add("A*"); i = joinRanks("core", i); continue; }
    if (part === "a" && at(i + 1) === "star") { out.core.add("A*"); i = joinRanks("core", i + 1); continue; }
    if (/^[ab]$/.test(part) && /^(rank|ranked|rated)$/.test(at(i + 1))) { out.core.add(rankOf("core", part)); i++; continue; }
    if (part.includes("a*") && part.split(LISTS).every(v => RANKS.core.has(v))) {
      part.split(LISTS).forEach(v => out.core.add(rankOf("core", v)));
      i = joinRanks("core", i);
      continue;
    }
    if (/^(core|icore|rank|ranked|ccf)$/.test(part)) {
      const system = part === "ccf" ? "ccf" : "core";
      const k = /^(rank|ranked|class|level)$/.test(at(i + 1)) ? i + 2 : i + 1;
      const values = at(k).split(LISTS).filter(Boolean);
      if (values.length && (values.length > 1 || RANKS[system].has(values[0]) || /^[a-z][*+]*$/.test(values[0])) &&
          values.some(v => RANKS[system].has(v) || /^[a-z][*+]*$/.test(v))) {
        addRanks(out[system], system, values);
        i = joinRanks(system, k);
      } else if (k > i + 1) i++;
      /* A bare system name is not a filter and matches nothing useful. */
      continue;
    }
    const year = part.match(/^(.*[a-z].*?)[-_']?(?:19|20)\d\d$/) || part.match(/^(.*[a-z].*)'\d\d$/);
    if (year) part = year[1];
    const short = part.match(/^(.*[a-z])-?\d\d$/);
    /* "cvpr26", and "SIGGRAPH Asia26" with the words before it. */
    if (short && !names.has(squash(part)) && before(words, squash(short[1]))) part = short[1];
    /* "cvpr/iccv", "cvpr,iccv" and "cvpr+iccv" list names. "a&b" does too when both sides are names.
       A name with a slash in it ("ESEC/FSE") is split here and joined again by joinNames. */
    let pieces = part.split(/[,/|;+]+/).filter(Boolean);
    const amp = part.split(/[&-]+/).filter(Boolean);
    if (pieces.length < 2 && amp.length > 1 && amp.filter(p => names.has(squash(p))).length > 1) pieces = amp;
    /* "USENIX Security&ICSE": the name may have begun before, or go on after. */
    if (pieces.length < 2 && amp.length === 2 && !names.has(squash(part))) {
      const left = before(words, squash(amp[0]));
      const right = [0, 1, 2, 3].some(n => names.has(squash([amp[1]].concat(parts.slice(i + 1, i + 1 + n)).join(""))));
      if (left && right) pieces = amp;
    }
    pieces.forEach(add);
  }
  out.terms = joinNames(words, names).filter(term => term.name || !term.stop);
  return out;
}

/* Longest first: "chi accessibility", "siggraph asia", "The Web Conference" and
   a venue's full name are one name each, stop words included. */
function joinNames(words, names) {
  const out = [];
  for (let i = 0; i < words.length; i++) {
    let used = 0;
    for (let n = Math.min(words.length - i, 16); n > 0; n--) {
      const run = words.slice(i, i + n);
      if (run.some(w => w.exact)) continue;
      const joined = run.map(w => w.text).join("");
      if (!names.has(joined)) continue;
      out.push({ text: joined, parts: run.flatMap(w => w.parts), raw: run.map(w => w.raw).join(" "), name: true });
      used = n;
      break;
    }
    if (!used) out.push(words[i]);
    else i += used - 1;
  }
  return out;
}

/* ---------- documents ---------- */
function addTokens(map, list, weight) {
  for (const token of list) {
    if (token && (map.get(token) || 0) < weight) map.set(token, weight);
  }
}
const bothForms = list => list.flatMap(token => [token, singular(token)]);

/* Turn the generated index into searchable records. */
export function buildLibrary(index) {
  const areas = new Map(index.areas.map(area => [area.id, area]));
  const areaIndex = new Map(), areaWords = new Set(), vocab = new Set();
  for (const area of index.areas) {
    for (const label of [area.id, area.label, area.short].concat(area.words || [])) {
      areaIndex.set(squash(label), area.id);
      areaIndex.set(squash(singular(label)), area.id);
    }
    for (const word of area.words || []) bothForms(tokens(word)).forEach(t => areaWords.add(t));
  }
  const stages = index.stages;
  const stageTokens = stages.map(stage => {
    const map = new Map();
    addTokens(map, [squash(stage.label)], 60);
    addTokens(map, tokens(stage.label), 50);
    addTokens(map, (stage.words || []).flatMap(word => [squash(word)].concat(tokens(word))), 45);
    addTokens(map, tokens(stage.phase), 14);
    for (const token of map.keys()) vocab.add(token);
    return map;
  });
  const names = new Map();
  const addName = (text, i, weight) => {
    if (!text) return;
    if (!names.has(text)) names.set(text, new Map());
    const at = names.get(text);
    if ((at.get(i) || 0) < weight) at.set(i, weight);
  };
  const venues = index.venues.map((venue, i) => {
    const map = new Map();
    const area = areas.get(venue.area);
    addTokens(map, [squash(venue.name), squash(venue.id)], 120);
    addTokens(map, (venue.aliases || []).map(squash), 100);
    addTokens(map, tokens(venue.name).concat(tokens(venue.id)), 70);
    addTokens(map, (venue.aliases || []).flatMap(tokens), 55);
    addTokens(map, bothForms(tokens(venue.field).concat(venue.words || [])), 34);
    addTokens(map, bothForms(tokens(venue.fullName)), 28);
    addTokens(map, bothForms(tokens(area && area.label).concat(((area && area.words) || []).flatMap(tokens))), 35);
    /* A field's own venues come first, and first of all those whose own words say it. */
    const inArea = new Set(bothForms(((area && area.words) || []).flatMap(tokens)));
    addTokens(map, bothForms(tokens(venue.field).concat(venue.words || [])).filter(t => inArea.has(t)), 40);
    addTokens(map, tokens(venue.kind), 12);
    for (const token of map.keys()) vocab.add(token);
    /* Full names count as names, with and without the sponsors in front. */
    const full = [venue.fullName, (venue.core.title || "").split(" (")[0]];
    full.slice().forEach(name => full.push(name.replace(/^(?:the |annual |\d+\w* |(?:ieee|acm|cvf|rsj|siam|usenix|aaai)[ /-])+/i, "")));
    full.forEach(name => { if (tokens(name).length > 2) addName(squash(name), i, 110); });
    (venue.aliases || []).forEach(alias => addName(squash(alias), i, 100));
    [venue.name, venue.id].forEach(name => addName(squash(name), i, 120));
    return Object.assign({}, venue, { i, tokens: map, areaLabel: area ? area.label : "", areaShort: area ? area.short : "", skills: [] });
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
  /* Domains a conference no longer owns. The mirrored files still name them. */
  const lostHosts = new Set(index.venues.map(venue => venue.lostHost).filter(Boolean));
  return { index, lostHosts, areas: index.areas, areaIndex, areaWords, stages, stageTokens, venues, skills, names, vocab,
    skillNames: new Set(skills.map(skill => skill.name)),
    byKey: new Map(skills.map(skill => [skill.key, skill])),
    byVenue: new Map(venues.map(venue => [venue.id, venue])), plan: null };
}

/* ---------- matching ---------- */
/* Exact word, or the start of one. Never the middle: "vision" is not "revision". */
function hit(map, term) {
  if (!map) return 0;
  const exact = map.get(term);
  if (exact) return exact;
  if (term.length < 2) return 0;
  let best = 0;
  for (const [token, weight] of map) {
    if (weight * 0.6 > best && token.startsWith(term)) best = weight * 0.6;
  }
  return best;
}
/* Venue and stage maps are shared by many skills, so one search reuses their scores. */
function scorer(library) {
  const memo = new Map();
  const mode = { prefix: false };
  const cached = (map, term) => {
    if (!map) return 0;
    let seen = memo.get(map);
    if (!seen) memo.set(map, seen = new Map());
    if (!seen.has(term)) seen.set(term, hit(map, term));
    return seen.get(term);
  };
  const forms = new Map();
  const formsOf = text => {
    if (!forms.has(text)) {
      const known = library.vocab.has(text) ? [] : stems(text).filter(s => library.vocab.has(s)).slice(0, 1);
      forms.set(text, [text].concat(known));
    }
    return forms.get(text);
  };
  const one = (text, skill) => {
    let best = 0;
    for (const form of formsOf(text)) {
      let s;
      /* A field word such as "vision" or "data" has to be one of the venue's own
         words, unless that finds nothing ("usenix se" on the way to "security"). */
      if (library.areaWords.has(form) && !mode.prefix) {
        s = Math.max((skill.venue ? skill.venue.tokens : skill.tokens).get(form) || 0, (skill.stageTokens && skill.stageTokens.get(form)) || 0,
          (skill.tokens.get(form) || 0) >= 30 ? 30 : 0);
      } else {
        s = Math.max(cached(skill.venue && skill.venue.tokens, form), cached(skill.stageTokens, form), hit(skill.tokens, form));
      }
      if (s > best) best = s;
    }
    return best;
  };
  const term = (t, skill) => {
    if (t.exact) return squash(skill.name) === t.text ? 110 : 0;
    let best = one(t.text, skill);
    if (t.parts.length > 1) {
      let sum = 0;
      for (const part of t.parts) {
        const s = one(part, skill);
        if (!s) { sum = 0; break; }
        sum += s;
      }
      best = Math.max(best, sum / t.parts.length);
    }
    return best;
  };
  /* A name finds the venue that has it, and venues with that word in their name
     ("chi" also finds CHI accessibility). "EC" does not find ECCV. */
  const name = (t, venue) => {
    if (!venue) return 0;
    const own = library.names.get(t.text);
    const exact = (own && own.get(venue.i)) || 0;
    const word = venue.tokens.get(t.text) || 0;
    return Math.max(exact, word >= 70 ? word : 0);
  };
  return { term, name, formsOf, mode };
}

export function matchesFilters(skill, f) {
  const venue = skill.venue;
  if (f.core && f.core.size && !(venue && f.core.has(coreFacet(venue)))) return false;
  if (f.ccf && f.ccf.size && !(venue && f.ccf.has(ccfFacet(venue)))) return false;
  if (f.area && f.area.size && !(venue && f.area.has(venue.area))) return false;
  if (f.stage && f.stage.size && !(skill.stage && f.stage.has(skill.stage.id))) return false;
  if (f.kind && f.kind.size && !f.kind.has(kindOf(skill))) return false;
  if (f.tag && f.tag.size) {
    for (const tag of f.tag) if (!(venue && (venue.tags || []).includes(tag))) return false;
  }
  if (f.venue && !(venue && venue.id === f.venue)) return false;
  if (f.starred && !f.starred.has(skill.key)) return false;
  return true;
}

function queryFilter(library, q) {
  const areas = new Set(q.area.map(v => library.areaIndex.get(squash(v)) || "?"));
  const venueNames = q.venue.map(squash);
  const kinds = q.kind.map(v => singular(squash(v)));
  const stageIds = new Set();
  for (const value of q.stage) {
    const word = squash(value);
    const forms = library.vocab.has(word) ? [word] : [word].concat(stems(word));
    library.stages.forEach((stage, i) => {
      if (forms.some(form => hit(library.stageTokens[i], form) > 0)) stageIds.add(stage.id);
    });
  }
  return skill => {
    const venue = skill.venue;
    if (q.core.size && !(venue && q.core.has(coreFacet(venue)))) return false;
    if (q.ccf.size && !(venue && q.ccf.has(ccfFacet(venue)))) return false;
    if (q.rising && !(venue && (venue.tags || []).includes("new-a-star"))) return false;
    if (venueNames.length && !(venue && venueNames.some(n => library.names.get(n) && library.names.get(n).has(venue.i)))) return false;
    if (areas.size && !(venue && areas.has(venue.area))) return false;
    if (q.stage.length && !(skill.stage && stageIds.has(skill.stage.id))) return false;
    if (kinds.length && !kinds.some(k => (kindOf(skill) || "").startsWith(k))) return false;
    return true;
  };
}

const RANK_ORDER = { "A*": 0, "A": 1, "B": 2, "other": 3 };
const CCF_ORDER = { "A": 0, "B": 1, "C": 2, "none": 3 };
const COLLECTION_ORDER = { pack: 0, shared: 1, draft: 2 };

/* What a query means, before any filter: the matching skills with their scores,
   and which words had to be left out. Filters only narrow this list, so a chip's
   count is always the count that clicking it gives. */
function queryPlan(library, rawQuery) {
  const raw = String(rawQuery == null ? "" : rawQuery);
  if (library.plan && library.plan.raw === raw) return library.plan;
  const q = parseQuery(raw, library);
  const plan = { raw, q, rows: [], ignored: q.ignored.slice(), either: [] };
  library.plan = plan;
  /* Text that could not be read at all ("计算机视觉", "???") finds nothing, not everything. */
  if (raw.trim() && !q.read) return plan;
  const score = scorer(library);
  const inQuery = queryFilter(library, q);
  const pool = library.skills.filter(inQuery);
  const nameTerms = q.terms.filter(t => t.name);
  const freeTerms = q.terms.filter(t => !t.name);
  /* A word that names a stage ("rebuttal") has to match the stage, the skill's
     name or the venue. A passing mention in a description is not enough. */
  const isStage = t => t.parts.concat(t.text).some(text => score.formsOf(text)
    .some(form => library.stageTokens.some(map => (map.get(form) || 0) >= 45)));
  const stageTerms = new Set(freeTerms.filter(isStage));
  const scoreOf = (t, skill) => {
    const s = score.term(t, skill);
    return !s || (s < 14 && stageTerms.has(t)) ? 0 : s;
  };
  const named = skill => {
    if (!nameTerms.length) return 0;
    let best = 0;
    for (const t of nameTerms) best = Math.max(best, score.name(t, skill.venue));
    return best || -1;
  };
  const scan = (terms, any, accept) => {
    const out = [];
    for (const skill of pool) {
      let total = accept(skill);
      if (total < 0) continue;
      let ok = true;
      for (const t of terms) {
        const s = scoreOf(t, skill);
        if (!s) { ok = false; break; }
        total += s;
      }
      if (ok && any.length) {
        const best = Math.max(...any.map(t => scoreOf(t, skill)));
        if (best) total += best; else ok = false;
      }
      if (ok) out.push({ skill, score: skill.collection === "pack" ? total : total * 0.9 });
    }
    return out;
  };
  const attempt = terms => {
    let rows = scan(terms, [], named);
    const stagesIn = terms.filter(t => stageTerms.has(t));
    /* Two different stages ("rebuttal poster") widen, like two venue names do. */
    if (!rows.length && stagesIn.length > 1) {
      rows = scan(terms.filter(t => !stageTerms.has(t)), stagesIn, named);
      if (rows.length) plan.either = stagesIn.map(t => t.raw);
    }
    return rows;
  };
  let rows = attempt(freeTerms);
  if (!rows.length && freeTerms.some(t => library.areaWords.has(t.text))) {
    score.mode.prefix = true;
    rows = attempt(freeTerms);
    score.mode.prefix = false;
  }
  if (!rows.length && nameTerms.length > 1 && freeTerms.length) {
    /* A long name that is not stored word for word may contain another venue's
       alias. It still has to be one of the venue's own words. */
    const own = skill => skill.venue && nameTerms.every(t => skill.venue.tokens.has(t.text)) ? 30 : -1;
    rows = scan(freeTerms, [], own);
  }
  if (!rows.length && freeTerms.length) {
    const known = freeTerms.filter(t => pool.some(skill => named(skill) >= 0 && scoreOf(t, skill)));
    const kept = known.length < freeTerms.length && (known.length || nameTerms.length) ? known : null;
    if (kept) {
      rows = attempt(kept);
      if (rows.length) freeTerms.forEach(t => { if (!kept.includes(t)) plan.ignored.push(t.raw); });
    }
  }
  rows.sort((a, b) =>
    b.score - a.score ||
    COLLECTION_ORDER[a.skill.collection] - COLLECTION_ORDER[b.skill.collection] ||
    rankKey(a.skill.venue) - rankKey(b.skill.venue) ||
    a.skill.i - b.skill.i);
  plan.rows = rows;
  return plan;
}

/* The one search used by every view. Returns skills (ranked) and the same
   result grouped by venue, so counts agree between the views. */
export function search(library, rawQuery, filters) {
  const plan = queryPlan(library, rawQuery);
  const kept = plan.rows.filter(r => matchesFilters(r.skill, filters || {}));
  const groups = new Map();
  for (const r of kept) {
    if (!r.skill.venue || r.skill.collection !== "pack") continue;
    let group = groups.get(r.skill.venue.i);
    if (!group) groups.set(r.skill.venue.i, group = { venue: r.skill.venue, skills: [], score: 0 });
    group.skills.push(r.skill);
    group.score = Math.max(group.score, r.score);
  }
  for (const group of groups.values()) group.skills.sort((a, b) => a.i - b.i);
  return { query: plan.q, ignored: plan.ignored, either: plan.either, skills: kept.map(r => r.skill), groups: Array.from(groups.values()) };
}
function rankKey(venue) {
  return venue ? RANK_ORDER[coreFacet(venue)] * 10 + CCF_ORDER[ccfFacet(venue)] : 99;
}

const byName = (a, b) => a.venue.name.localeCompare(b.venue.name, "en", { sensitivity: "base" });
export const SORTS = {
  best: (a, b) => b.score - a.score || rankKey(a.venue) - rankKey(b.venue) || byName(a, b),
  core: (a, b) => RANK_ORDER[coreFacet(a.venue)] - RANK_ORDER[coreFacet(b.venue)] || byName(a, b),
  ccf: (a, b) => CCF_ORDER[ccfFacet(a.venue)] - CCF_ORDER[ccfFacet(b.venue)] || byName(a, b),
  name: byName
};

/* How many results a chip gives. Values of one facet add to each other, so its
   own selection is removed first; tags narrow each other, so theirs is kept. */
export function facetCounts(library, rawQuery, filters, facet, keyOf) {
  const open = facet === "tag" ? filters : Object.assign({}, filters, { [facet]: new Set() });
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
/* Corrections for the words the library does not know. Each one carries the
   whole query with only that word replaced. */
export function suggest(library, rawQuery) {
  const raw = String(rawQuery == null ? "" : rawQuery).slice(0, MAX_QUERY_LENGTH);
  const q = parseQuery(raw, library);
  const out = new Map();
  for (const term of q.terms) {
    if (term.name || term.exact || term.text.length < 3 || library.vocab.has(term.text)) continue;
    const offer = (label, key, weight) => {
      const d = distance(term.text, key);
      if (!d || d > (key.length >= 6 ? 2 : 1)) return;
      /* Whole words only, in the text as typed, or rebuilt when folding moved letters. */
      const typed = fold(raw).length === raw.length;
      const m = typed && new RegExp("(^|[^a-z0-9])" + term.raw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![a-z0-9])").exec(fold(raw));
      const at = m ? m.index + m[1].length : -1;
      const query = at >= 0 ? raw.slice(0, at) + label + raw.slice(at + term.raw.length)
        : q.terms.map(t => t === term ? label : t.raw).join(" ");
      const id = squash(label), seen = out.get(id);
      if (!seen || seen.d > d) out.set(id, { label, query, d, weight });
    };
    for (const venue of library.venues) {
      for (const label of [venue.name, venue.id].concat(venue.aliases || [])) offer(venue.name, squash(label), 0);
    }
    for (const stage of library.stages) for (const word of [stage.label].concat(stage.words)) {
      [word].concat(tokens(word)).forEach(w => offer(w.toLowerCase(), squash(w), 1));
    }
    for (const area of library.areas) for (const word of area.words) [word].concat(tokens(word)).forEach(w => offer(w, squash(w), 2));
    /* One word of a longer name: "usenx security". */
    for (const venue of library.venues) if (tokens(venue.name).length > 1) tokens(venue.name).forEach(w => w.length > 3 && offer(w, w, 3));
  }
  return Array.from(out.values()).sort((a, b) => a.d - b.d || a.weight - b.weight || a.label.localeCompare(b.label)).slice(0, 4);
}

/* A word that is in no name and starts none ("neuripss") may be a slip even when
   something matched it. A name still being typed is not. */
export function unsure(library, rawQuery) {
  const known = Array.from(library.vocab).concat(Array.from(library.names.keys()));
  return parseQuery(rawQuery, library).terms.some(t => !t.name && !t.exact && t.text.length > 2 && !known.some(k => k.startsWith(t.text)) &&
    !stems(t.text).some(s => library.vocab.has(s)));
}

/* ---------- install commands ---------- */
export const AGENTS = {
  claude: { label: "Claude Code", user: ".claude/skills", project: ".claude/skills", check: "/skills" },
  codex: { label: "Codex", user: ".agents/skills", project: ".agents/skills", check: "/skills" },
  antigravity: { label: "Antigravity", user: ".gemini/config/skills", project: ".agents/skills", check: "/skills" }
};

/* skills: [{name, path, sources}]. Every name and path comes from the generated
   index, where the build rejects anything outside [a-z0-9-/]. Each file goes to
   a temporary name and replaces the old one only after a complete download, and
   the first failure stops the command. The whole command runs in a subshell (a
   script block on Windows), so nothing it sets stays in the visitor's session. */
export function installCommand(skills, options) {
  const opt = Object.assign({ agent: "claude", scope: "user", os: "mac", base: SITE_BASE }, options);
  const agent = Object.hasOwn(AGENTS, opt.agent) ? AGENTS[opt.agent] : AGENTS.claude;
  const folder = opt.scope === "project" ? agent.project : agent.user;
  const files = skill => skill.sources ? ["SKILL.md", "references/sources.md"] : ["SKILL.md"];
  const parent = path => path.slice(0, path.lastIndexOf("/"));
  /* Consecutive skills from one folder, with the same files, share one loop. */
  const runs = [];
  for (const s of skills) {
    const key = parent(s.path) + (s.sources ? "+" : "");
    const fits = s.path.endsWith("/" + s.name);
    const run = runs[runs.length - 1];
    if (run && fits && run.key === key) run.names.push(s.name);
    /* Some drafts sit in a folder that is not their name (skills/cv/cvpr holds
       cvpr-checklist): download from the folder, install under the name. */
    else runs.push({ key: fits ? key : "", base: opt.base + (fits ? parent(s.path) : s.path), from: fits ? "$base/$s/$f" : "$base/$f",
      names: [s.name], files: files(s) });
  }
  if (opt.os === "win") {
    const lines = ["& {", "  $ErrorActionPreference = 'Stop'; $ProgressPreference = 'SilentlyContinue'",
      '  $root = "' + (opt.scope === "project" ? "" : "$HOME\\") + folder.replace(/\//g, "\\") + '"'];
    for (const run of runs) {
      lines.push("  $base = '" + run.base + "'",
        "  foreach ($s in " + run.names.map(n => "'" + n + "'").join(", ") + ") {",
        '    New-Item -ItemType Directory -Force "$root\\$s' + (run.files.length > 1 ? "\\references" : "") + '" | Out-Null',
        "    foreach ($f in " + run.files.map(f => "'" + f + "'").join(", ") + ") {",
        '      Invoke-WebRequest -UseBasicParsing "' + run.from + '" -OutFile "$root\\$s\\$f.part"',
        '      Move-Item -Force "$root\\$s\\$f.part" "$root\\$s\\$f"',
        "    }", "  }");
    }
    lines.push('  "Installed ' + skills.length + (skills.length === 1 ? " skill" : " skills") + ' in $root"', "}");
    return lines.join("\n");
  }
  const lines = ["(", 'root="' + (opt.scope === "project" ? "" : "${HOME:?}/") + folder + '"'];
  for (const run of runs) {
    lines.push('base="' + run.base + '"',
      "for s in " + run.names.join(" ") + "; do",
      '  mkdir -p "$root/$s' + (run.files.length > 1 ? "/references" : "") + '" || exit 1',
      "  for f in " + run.files.join(" ") + "; do",
      '    curl -fsSL "' + run.from + '" -o "$root/$s/$f.part" && mv -f "$root/$s/$f.part" "$root/$s/$f" || exit 1',
      "  done", "done");
  }
  lines.push('echo "Installed ' + skills.length + (skills.length === 1 ? " skill" : " skills") + ' in $root"', ")");
  return lines.join("\n");
}

/* ---------- links inside the mirrored files ---------- */
/* Resolve a relative link found in library/<from>. Returns a library path, an
   absolute http(s) URL, or null when the link is not safe or leaves the library. */
export function resolveLink(from, href, lostHosts) {
  const raw = String(href || "").trim();
  if (/^https?:\/\//i.test(raw)) {
    let host = "";
    try { host = new URL(raw).hostname.replace(/^www\./, ""); } catch (e) { return null; }
    return lostHosts && lostHosts.has(host) ? null : { external: raw };
  }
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

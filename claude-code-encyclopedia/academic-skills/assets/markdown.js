/* A small Markdown reader for the mirrored skill files.

   parse() returns a plain tree and render() builds DOM nodes with textContent
   only. File contents never reach innerHTML, so a skill file cannot add markup
   or script to the page. Anything it does not recognise stays literal text. */

export function splitFrontmatter(text) {
  const src = String(text || "").replace(/\r\n?/g, "\n").replace(/^﻿/, "");
  if (!src.startsWith("---\n")) return { meta: "", body: src };
  const end = src.indexOf("\n---\n", 3);
  return end < 0 ? { meta: "", body: src } : { meta: src.slice(4, end), body: src.slice(end + 5) };
}

/* Files are read in time proportional to their size: no pattern here may retry
   the same text over and over, and nesting stops at a fixed depth. */
const MAX_DEPTH = 40;

/* Laying out a huge table can take the tab down, so it is shown as it was typed. */
const tooBig = rows => {
  const widest = rows.reduce((n, row) => Math.max(n, row.length), 0);
  return widest > 64 || widest * rows.length > 10000;
};

/* ---------- inline ---------- */
/* The end of a code span: the next run of exactly n backticks. */
function closeTicks(text, from, n) {
  for (let at = text.indexOf("`", from); at >= 0;) {
    let end = at;
    while (text[end] === "`") end++;
    if (end - at === n) return at;
    at = text.indexOf("`", end);
  }
  return -1;
}
export function inline(text) {
  const out = [];
  const openTicks = new Set();
  let buf = "", noStrong = false;
  const flush = () => { if (buf) { out.push({ t: "text", v: buf }); buf = ""; } };
  let i = 0;
  while (i < text.length) {
    const rest = text.slice(i);
    let m;
    if (text[i] === "\\" && /[\\`*_{}\[\]()#+\-.!|<>]/.test(text[i + 1] || "")) {
      buf += text[i + 1]; i += 2; continue;
    }
    if (text[i] === "`") {
      let n = 1;
      while (text[i + n] === "`") n++;
      const end = openTicks.has(n) ? -1 : closeTicks(text, i + n, n);
      if (end < 0) { openTicks.add(n); buf += "`".repeat(n); i += n; continue; }
      flush(); out.push({ t: "code", v: text.slice(i + n, end).replace(/^ (.*) $/, "$1") }); i = end + n; continue;
    }
    if ((m = rest.match(/^\[([^\[\]]*(?:\[[^\[\]]*\][^\[\]]*)*)\]\(\s*<?([^()\s<>]+(?:\([^()\s]*\)[^()\s<>]*)?)>?(?:\s+"[^"]*")?\s*\)/))) {
      flush(); out.push({ t: "link", href: m[2], c: inline(m[1]) }); i += m[0].length; continue;
    }
    if (!noStrong && text.startsWith("**", i) && /\S/.test(text[i + 2] || "")) {
      let end = text.indexOf("**", i + 3);
      while (end >= 0 && /\s/.test(text[end - 1])) end = text.indexOf("**", end + 1);
      if (end >= 0) { flush(); out.push({ t: "strong", c: inline(text.slice(i + 2, end)) }); i = end + 2; continue; }
      noStrong = true;
    }
    if ((m = rest.match(/^\*(?=[^\s*])([^*]*[^\s*])\*(?!\*)/))) {
      flush(); out.push({ t: "em", c: inline(m[1]) }); i += m[0].length; continue;
    }
    if ((m = rest.match(/^<(https?:\/\/[^\s<>]+)>/))) {
      flush(); out.push({ t: "link", href: m[1], c: [{ t: "text", v: m[1] }] }); i += m[0].length; continue;
    }
    if ((i === 0 || /[\s(]/.test(text[i - 1])) && (m = rest.match(/^https?:\/\/[^\s<>()\[\]`]+/))) {
      const url = m[0].replace(/[.,;:!?]+$/, "");
      flush(); out.push({ t: "link", href: url, c: [{ t: "text", v: url }] }); i += url.length; continue;
    }
    buf += text[i++];
  }
  flush();
  return out;
}

/* ---------- blocks ---------- */
function cells(line) {
  const body = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  const out = [];
  let cur = "", code = false;
  for (let i = 0; i < body.length; i++) {
    if (body[i] === "\\" && body[i + 1] === "|") { cur += "|"; i++; continue; }
    if (body[i] === "`") code = !code;
    if (body[i] === "|" && !code) { out.push(cur.trim()); cur = ""; continue; }
    cur += body[i];
  }
  out.push(cur.trim());
  return out;
}
const isRule = line => line.includes("-") &&
  line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").every(cell => /^:?-{2,}:?$/.test(cell.trim()));
const ITEM = /^(\s*)([-*+]|\d{1,3}[.)])\s+(.*)$/;

export function parse(markdown) {
  return blocks(String(markdown || "").replace(/\r\n?/g, "\n").split("\n"), 0);
}
/* "## Title ##" loses its closing marks, "C#" keeps its own. */
function heading(text) {
  let end = text.length;
  while (end > 0 && text[end - 1] === "#") end--;
  return end < text.length && (!end || /\s/.test(text[end - 1])) ? text.slice(0, end).trimEnd() : text;
}

function blocks(lines, depth) {
  if (depth > MAX_DEPTH) return [{ t: "p", c: [{ t: "text", v: lines.join(" ") }] }];
  const out = [];
  let i = 0;
  const startsBlock = n => {
    const line = lines[n];
    return /^#{1,6}\s/.test(line) || /^\s*(```|~~~)/.test(line) || /^\s*>/.test(line) || ITEM.test(line) ||
      (line.trim().startsWith("|")) || /^\s*([-*_])(\s*\1){2,}\s*$/.test(line);
  };
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    let m;
    if ((m = line.match(/^\s*(```+|~~~+)\s*([\w+-]*)/))) {
      const fence = m[1], body = [];
      const pad = line.match(/^\s*/)[0].length;
      i++;
      while (i < lines.length && !lines[i].trim().startsWith(fence)) {
        body.push(lines[i].slice(0, pad).trim() ? lines[i] : lines[i].slice(pad)); i++;
      }
      i++;
      out.push({ t: "pre", lang: m[2] || "", v: body.join("\n") });
      continue;
    }
    if ((m = line.trimEnd().match(/^(#{1,6})\s+(.*)$/))) {
      out.push({ t: "h", n: m[1].length, c: inline(heading(m[2])) }); i++; continue;
    }
    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) { out.push({ t: "hr" }); i++; continue; }
    const from = i;
    const asTyped = () => out.push({ t: "pre", lang: "", v: lines.slice(from, i).join("\n") });
    if (line.includes("|") && i + 1 < lines.length && isRule(lines[i + 1])) {
      const head = cells(line), rows = [];
      i += 2;
      while (i < lines.length && lines[i].trim() && lines[i].includes("|")) { rows.push(cells(lines[i])); i++; }
      if (tooBig([head].concat(rows))) { asTyped(); continue; }
      out.push({ t: "table", head: head.map(inline), rows: rows.map(row => row.map(inline)) });
      continue;
    }
    if (line.trim().startsWith("|") && line.trim().length > 1) {
      /* Pipe rows cut off from their header by a paragraph: still a table. */
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) { if (!isRule(lines[i])) rows.push(cells(lines[i])); i++; }
      if (tooBig(rows)) { asTyped(); continue; }
      out.push({ t: "table", head: [], rows: rows.map(row => row.map(inline)) });
      continue;
    }
    if (/^\s*>/.test(line)) {
      const body = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) { body.push(lines[i].replace(/^\s*>\s?/, "")); i++; }
      out.push({ t: "quote", c: blocks(body, depth + 1) });
      continue;
    }
    if ((m = line.match(ITEM))) {
      const ordered = /\d/.test(m[2]), base = m[1].length, items = [];
      while (i < lines.length) {
        const item = lines[i].match(ITEM);
        if (!item || item[1].length !== base || /\d/.test(item[2]) !== ordered) break;
        const width = lines[i].length - item[3].length;
        const body = [item[3]];
        i++;
        while (i < lines.length) {
          if (!lines[i].trim()) {
            const next = lines[i + 1] || "";
            if (next.trim() && next.match(/^\s*/)[0].length > base) { body.push(""); i++; continue; }
            break;
          }
          const indent = lines[i].match(/^\s*/)[0].length;
          if (indent > base) { body.push(lines[i].slice(Math.min(indent, width))); i++; continue; }
          if (startsBlock(i)) break;
          body.push(lines[i].trim()); i++;
        }
        items.push(blocks(body, depth + 1));
        /* One blank line between items keeps the same list. */
        if (i < lines.length && !lines[i].trim()) {
          const next = (lines[i + 1] || "").match(ITEM);
          if (next && next[1].length === base && /\d/.test(next[2]) === ordered) i++;
        }
      }
      out.push({ t: ordered ? "ol" : "ul", start: ordered ? parseInt(m[2], 10) : 1, items });
      continue;
    }
    const para = [line.trim()];
    i++;
    while (i < lines.length && lines[i].trim() && !startsBlock(i)) { para.push(lines[i].trim()); i++; }
    out.push({ t: "p", c: inline(para.join(" ")) });
  }
  return out;
}

/* ---------- DOM ---------- */
export function render(tree, doc, options) {
  const opt = Object.assign({ link: () => null, code: null, demote: 1 }, options);
  const el = (tag, cls) => { const n = doc.createElement(tag); if (cls) n.className = cls; return n; };
  const inlineInto = (parent, nodes) => {
    for (const n of nodes) {
      if (n.t === "text") parent.appendChild(doc.createTextNode(n.v));
      else if (n.t === "code") {
        const c = el("code"), target = opt.code ? opt.code(n.v) : null;
        c.textContent = n.v;
        if (target) {
          const a = el("a");
          a.href = target.href;
          if (target.data) for (const k of Object.keys(target.data)) a.dataset[k] = target.data[k];
          a.appendChild(c);
          parent.appendChild(a);
        } else parent.appendChild(c);
      }
      else if (n.t === "strong" || n.t === "em") { const s = el(n.t); inlineInto(s, n.c); parent.appendChild(s); }
      else if (n.t === "link") {
        const target = opt.link(n.href);
        const a = el(target ? "a" : "span");
        if (target) {
          a.href = target.href;
          if (target.external) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
          if (target.data) for (const k of Object.keys(target.data)) a.dataset[k] = target.data[k];
        }
        inlineInto(a, n.c);
        parent.appendChild(a);
      }
    }
  };
  const build = (nodes, parent) => {
    for (const n of nodes) {
      if (n.t === "h") { const h = el("h" + Math.min(6, n.n + opt.demote)); inlineInto(h, n.c); parent.appendChild(h); }
      else if (n.t === "p") { const p = el("p"); inlineInto(p, n.c); parent.appendChild(p); }
      else if (n.t === "hr") parent.appendChild(el("hr"));
      else if (n.t === "pre") {
        const box = el("div", "cb"), head = el("div", "cbhead"), label = el("span", "lbl");
        label.textContent = n.lang || "text";
        const copy = el("button"); copy.type = "button"; copy.className = "copycode"; copy.textContent = "Copy";
        head.append(label, copy);
        const pre = el("pre"), code = el("code");
        code.textContent = n.v; pre.tabIndex = 0; pre.appendChild(code);
        box.append(head, pre); parent.appendChild(box);
      }
      else if (n.t === "table") {
        const wrap = el("div", "tablewrap"); wrap.tabIndex = 0; wrap.setAttribute("role", "region"); wrap.setAttribute("aria-label", "Table");
        const table = el("table"), thead = el("thead"), tr = el("tr"), tbody = el("tbody");
        for (const c of n.head) { const th = el("th"); th.scope = "col"; inlineInto(th, c); tr.appendChild(th); }
        if (n.head.length) thead.appendChild(tr);
        for (const row of n.rows) {
          const r = el("tr");
          for (const c of row) { const td = el("td"); inlineInto(td, c); r.appendChild(td); }
          tbody.appendChild(r);
        }
        table.append(thead, tbody); wrap.appendChild(table); parent.appendChild(wrap);
      }
      else if (n.t === "quote") { const q = el("blockquote"); build(n.c, q); parent.appendChild(q); }
      else if (n.t === "ul" || n.t === "ol") {
        const list = el(n.t);
        if (n.t === "ol" && n.start !== 1) list.start = n.start;
        for (const item of n.items) {
          const li = el("li");
          if (item.length && item[0].t === "p") { inlineInto(li, item[0].c); build(item.slice(1), li); }
          else build(item, li);
          list.appendChild(li);
        }
        parent.appendChild(list);
      }
    }
  };
  const root = doc.createDocumentFragment();
  build(tree, root);
  return root;
}

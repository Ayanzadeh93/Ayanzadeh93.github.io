/* Just enough of a browser to run the finder's app.js under Node, so that CI
   executes it. No layout, no CSS, simple selectors only. */
class ClassList {
  constructor(el) { this.el = el; }
  get list() { return (this.el.attrs.class || "").split(/\s+/).filter(Boolean); }
  contains(c) { return this.list.includes(c); }
  add(c) { if (!this.contains(c)) this.el.attrs.class = this.list.concat(c).join(" "); }
  remove(c) { this.el.attrs.class = this.list.filter(x => x !== c).join(" "); }
  toggle(c, on = !this.contains(c)) { if (on) this.add(c); else this.remove(c); }
}
const camel = k => k.replace(/-(.)/g, (m, c) => c.toUpperCase());
const dashed = k => k.replace(/[A-Z]/g, c => "-" + c.toLowerCase());
export class El {
  constructor(tag, doc) {
    Object.assign(this, { tagName: tag.toUpperCase(), doc, attrs: {}, kids: [], parentNode: null, on: {}, value: "", scrollTop: 0, inert: false, style: { setProperty() {} } });
    this.classList = new ClassList(this);
    this.dataset = new Proxy({}, { get: (t, k) => this.attrs["data-" + dashed(String(k))], set: (t, k, v) => { this.attrs["data-" + dashed(k)] = String(v); return true; } });
  }
  get id() { return this.attrs.id || ""; }
  get className() { return this.attrs.class || ""; } set className(v) { this.attrs.class = v; }
  get hidden() { return "hidden" in this.attrs; } set hidden(v) { if (v) this.attrs.hidden = ""; else delete this.attrs.hidden; }
  get open() { return "open" in this.attrs; } set open(v) { if (v) this.attrs.open = ""; else delete this.attrs.open; }
  get disabled() { return "disabled" in this.attrs; } set disabled(v) { if (v) this.attrs.disabled = ""; else delete this.attrs.disabled; }
  get href() { return this.attrs.href; } set href(v) { this.attrs.href = v; }
  get isConnected() { for (let n = this; n; n = n.parentNode) if (n === this.doc.body) return true; return false; }
  get textContent() { return this.kids.map(k => typeof k === "string" ? k : k.textContent).join(""); }
  set textContent(v) { this.replaceChildren(String(v)); }
  set innerHTML(v) { throw new Error("innerHTML is not allowed"); }
  setAttribute(k, v) { this.attrs[k] = String(v); } getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; } removeAttribute(k) { delete this.attrs[k]; }
  append(...list) {
    for (const x of list) {
      if (typeof x === "string") { this.kids.push(x); continue; }
      if (!(x instanceof El)) throw new TypeError("parameter 1 is not of type 'Node'");
      if (x.tagName === "#FRAGMENT") { x.kids.splice(0).forEach(k => this.append(k)); continue; }
      x.remove(); x.parentNode = this; this.kids.push(x);
    }
  }
  appendChild(x) { if (!(x instanceof El)) throw new TypeError("parameter 1 is not of type 'Node'"); this.append(x); return x; }
  replaceChildren(...list) { this.kids.forEach(k => { if (k instanceof El) k.parentNode = null; }); this.kids = []; this.append(...list); }
  remove() { if (this.parentNode) { this.parentNode.kids = this.parentNode.kids.filter(k => k !== this); this.parentNode = null; } }
  contains(x) { for (let n = x; n; n = n.parentNode) if (n === this) return true; return false; }
  *walk() { for (const k of this.kids) if (k instanceof El) { yield k; yield* k.walk(); } }
  matches(sel) { return sel.split(",").some(s => this.fits(s.trim().split(/\s+/))); }
  fits(chain) {
    const part = chain[chain.length - 1];
    const ok = (part.match(/^[\w-]+|\.[\w-]+|#[\w-]+|\[[^\]]+\]/g) || []).every(p =>
      p[0] === "." ? this.classList.contains(p.slice(1)) : p[0] === "#" ? this.id === p.slice(1)
        : p[0] === "[" ? (m => m[2] === undefined ? m[1] in this.attrs : this.attrs[m[1]] === m[2])(p.match(/^\[([\w-]+)(?:="([^"]*)")?\]$/))
          : this.tagName === p.toUpperCase());
    if (!ok || chain.length === 1) return ok;
    for (let n = this.parentNode; n; n = n.parentNode) if (n.fits(chain.slice(0, -1))) return true;
    return false;
  }
  closest(sel) { for (let n = this; n; n = n.parentNode) if (n.matches(sel)) return n; return null; }
  querySelectorAll(sel) { return Array.from(this.walk()).filter(x => x.matches(sel)); }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  addEventListener(type, fn) { (this.on[type] = this.on[type] || []).push(fn); }
  fire(type, extra) {
    const event = Object.assign({ type, target: this, button: 0, key: "", preventDefault() {} }, extra);
    for (let n = this; n; n = n.parentNode) (n.on[type] || []).forEach(fn => fn(event));
    (this.doc.on[type] || []).forEach(fn => fn(event));
  }
  click() { this.fire("click"); }
  focus() { this.doc.activeElement = this; } scrollIntoView() {} select() {}
  getBoundingClientRect() { return { top: 0, bottom: 60, left: 0, width: 100, height: 60 }; }
  showModal() { this.open = true; } close() { if (this.open) { this.open = false; (this.on.close || []).forEach(fn => fn({})); } }
}
const VOID = new Set(["meta", "link", "input", "br", "hr", "img", "path", "circle"]);
export function page(html) {
  const doc = { on: {}, title: (html.match(/<title>([^<]*)/) || [])[1] || "" };
  doc.documentElement = new El("html", doc); doc.body = new El("body", doc); doc.documentElement.append(doc.body); doc.activeElement = doc.body;
  doc.createElement = t => new El(t, doc); doc.createElementNS = (ns, t) => new El(t, doc); doc.createDocumentFragment = () => new El("#fragment", doc);
  doc.createTextNode = t => { const n = new El("#text", doc); n.kids = [String(t)]; return n; };
  doc.querySelector = s => doc.documentElement.querySelector(s); doc.querySelectorAll = s => doc.documentElement.querySelectorAll(s);
  doc.getElementById = id => Array.from(doc.documentElement.walk()).find(x => x.id === id) || null;
  doc.addEventListener = (t, fn) => { (doc.on[t] = doc.on[t] || []).push(fn); };
  let at = doc.body;
  for (const [, close, tag, attrs, text] of html.slice(html.indexOf("<body")).replace(/<!--[\s\S]*?-->/g, "").replace(/<script[\s\S]*?<\/script>|<noscript>[\s\S]*?<\/noscript>/g, "").replace(/^<body[^>]*>/, "")
    .matchAll(/<(\/?)([a-z][\w-]*)((?:\s+[^\s=>\/]+(?:="[^"]*")?|\s*\/)*)\s*>|([^<]+)/g)) {
    if (text !== undefined) { if (text.trim()) at.append(text); continue; }
    if (close) { let n = at; while (n && n.tagName !== tag.toUpperCase()) n = n.parentNode; if (n && n.parentNode) at = n.parentNode; continue; }
    const el = new El(tag, doc);
    for (const [, k, v] of attrs.matchAll(/([^\s=>\/]+)(?:="([^"]*)")?/g)) el.attrs[k] = (v || "").replace(/&amp;/g, "&");
    at.append(el);
    if (!VOID.has(tag)) at = el;
  }
  return doc;
}
export function browser(html, address, files) {
  const document = page(html), win = {}, stored = new Map();
  let entries = [{ url: address, state: null }], n = 0;
  const location = { get href() { return "http://x" + entries[n].url; }, get pathname() { return entries[n].url.split("?")[0]; }, get search() { return entries[n].url.includes("?") ? "?" + entries[n].url.split("?")[1] : ""; }, reload() {} };
  const go = d => { n += d; (win.popstate || []).forEach(fn => fn({ state: entries[n].state })); };
  const history = { get state() { return entries[n].state; }, get length() { return entries.length; }, replaceState(s, t, u) { entries[n] = { url: u, state: s }; }, pushState(s, t, u) { entries = entries.slice(0, ++n).concat({ url: u, state: s }); }, back() { go(-1); } };
  const localStorage = { getItem: k => stored.has(k) ? stored.get(k) : null, setItem: (k, v) => stored.set(k, String(v)), removeItem: k => stored.delete(k) };
  return { document, location, history, localStorage, window: { addEventListener: (t, fn) => (win[t] = win[t] || []).push(fn), scrollY: 0 },
    matchMedia: q => ({ matches: /reduced-motion/.test(q), addEventListener() {} }), CSS: { escape: x => x }, navigator: { platform: "MacIntel", clipboard: { writeText: async t => { stored.set("clip", t); } } },
    fetch: async u => ({ ok: files(u) !== null, status: 404, json: async () => JSON.parse(files(u)), text: async () => files(u) }),
    emit: (type, event) => (win[type] || []).forEach(fn => fn(event)), stored, length: () => entries.length };
}

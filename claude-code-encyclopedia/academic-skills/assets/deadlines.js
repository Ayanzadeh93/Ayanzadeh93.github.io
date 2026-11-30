/* Deadlines for the finder and the venue pages. The live file is published by
   .github/workflows/update-deadlines.yml; data/deadlines.json is a copy from the day the site was built, used when
   the live one cannot be had. Nothing here is trusted: every value is checked and written as text. */
import { h } from "./ui.js";

export const LIVE = "https://raw.githubusercontent.com/Ayanzadeh93/Ayanzadeh93.github.io/deadlines-data/deadlines.json";
const FEED = LIVE.replace("deadlines.json", "deadlines.ics");
const KIND = { abstract: "Abstract", paper: "Paper", rebuttal: "Author response", notification: "Notification" };
const STATUS = {
  confirmed: ["On the official page", "ok"], "not-found": ["Not found on the official page", "unsure"],
  unreachable: ["Official page could not be read", "unsure"], unchecked: ["Not checked yet", "warn"]
};
const DAY = 864e5, STALE = 4 * DAY;
const text = (value, limit) => typeof value === "string" ? value.slice(0, limit) : "";

/* One flat list, oldest first. Throws when the file is not a deadlines file; skips single entries that are wrong. */
export function read(data) {
  const made = Date.parse(data && data.generated);
  if (!data || data.version !== 1 || !made || typeof data.venues !== "object" || !data.venues) throw new Error("not a deadlines file");
  const rows = [];
  for (const [id, venue] of Object.entries(data.venues)) {
    if (!/^[a-z0-9-]{1,40}$/.test(id) || !venue || !Array.isArray(venue.editions)) continue;
    for (const e of venue.editions) {
      if (!e || !Number.isInteger(e.year) || !Array.isArray(e.items) || !/^https:\/\/[^\s"'<>]+$/.test(e.link)) continue;
      for (const i of e.items) {
        const at = Date.parse(i && i.at);
        if (!at || !Object.hasOwn(KIND, i.kind) || !Object.hasOwn(STATUS, i.official) || !/^\d{4}-\d\d-\d\d$/.test(i.date)) continue;
        rows.push({ id, name: text(venue.name, 60) || id, year: e.year, link: e.link, when: text(e.dates, 90), place: text(e.place, 90), at, kind: i.kind,
          date: i.date, zone: text(i.zone, 10), note: text(i.note, 90), status: i.official, differs: Array.isArray(i.differs) ? i.differs.filter(d => /^\d{4}-\d\d-\d\d$/.test(d)) : [] });
      }
    }
  }
  return { made, rows: rows.sort((a, b) => a.at - b.at) };
}

export function left(at, now) {
  const ms = at - now, days = Math.floor(ms / DAY), hours = Math.floor(ms / 36e5);
  if (ms <= 0) return "passed";
  if (days >= 2) return `in ${days} days`;
  if (hours >= 1) return `in ${hours} ${hours === 1 ? "hour" : "hours"}`;
  return "within the hour";
}

async function get(url, ms) {
  const res = await fetch(url, { signal: AbortSignal.timeout(ms), credentials: "omit" });
  if (!res.ok) throw new Error("HTTP " + res.status);
  return read(await res.json());
}
/* The newer of the two: a branch that stopped updating must not hide a fresher copy. */
export async function load(local) {
  const got = await Promise.allSettled([get(LIVE, 6000), get(local, 10000)]);
  const good = got.filter(r => r.status === "fulfilled").map(r => r.value).sort((a, b) => b.made - a.made);
  if (!good.length) throw new Error("no deadlines");
  return good[0];
}

const day = date => new Date(date + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const local = at => "Your time: " + new Date(at).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
function line(row, now, withVenue) {
  const [label, tone] = STATUS[row.status];
  return h("li", { class: row.at - now < 7 * DAY ? "soon" : "" },
    h("b", {}, withVenue ? h("a", { href: `venues/${row.id}/` }, `${row.name} ${row.year}`) : KIND[row.kind]),
    h("span", {}, withVenue ? KIND[row.kind] : null, withVenue && row.note ? " · " : null, row.note),
    h("time", { datetime: new Date(row.at).toISOString(), title: local(row.at) }, `${day(row.date)} ${row.zone}`),
    h("span", { class: "left" }, left(row.at, now)),
    h("span", { class: "dlst " + tone }, label, row.differs.length ? `. Another source says ${row.differs.map(day).join(", ")}` : null));
}
function credit(data, now) {
  const old = now - data.made > STALE;
  return h("p", { class: old ? "dlnote old" : "dlnote" }, old ? "These dates have not been refreshed since " : "Collected ",
    new Date(data.made).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }), " from ",
    h("a", { href: "https://github.com/ccfddl/ccf-deadlines" }, "CCFDDL"), " and ", h("a", { href: "https://github.com/huggingface/ai-deadlines" }, "Hugging Face AI Deadlines"),
    ", both MIT licensed, and looked up on each conference's own page. Always check the call before you submit. ", h("a", { href: FEED }, "Calendar file (.ics)"));
}

async function finder(box) {
  const data = await load("data/deadlines.json"), now = Date.now();
  const coming = data.rows.filter(r => r.at > now);
  const next = coming.find(r => r.kind === "paper" || r.kind === "abstract");
  if (!next) return;
  const list = h("ul", { class: "dllist" }), count = h("span", { role: "status" });
  const kind = h("select", { "aria-label": "Kind of date" }, h("option", { value: "submit" }, "Submission dates"), h("option", { value: "all" }, "All dates"),
    ...Object.entries(KIND).map(([k, v]) => h("option", { value: k }, v)));
  const sure = h("input", { type: "checkbox" });
  const draw = () => {
    const rows = coming.filter(r => (kind.value === "all" || (kind.value === "submit" ? r.kind === "paper" || r.kind === "abstract" : r.kind === kind.value))
      && (!sure.checked || r.status === "confirmed"));
    list.replaceChildren(...rows.map(r => line(r, now, true)));
    count.textContent = rows.length === 1 ? "1 date" : rows.length + " dates";
  };
  kind.addEventListener("change", draw); sure.addEventListener("change", draw);
  box.querySelector("summary").replaceChildren(h("b", {}, "Deadlines"), ` ${next.name} ${next.year} ${KIND[next.kind].toLowerCase()} ${left(next.at, now)}`);
  box.append(h("div", { class: "dltools" }, kind, h("label", {}, sure, " Only dates found on the official page"), count), list, credit(data, now));
  draw();
  box.hidden = false;
}

async function venue(box) {
  const data = await load("../../data/deadlines.json"), now = Date.now();
  const rows = data.rows.filter(r => r.id === box.dataset.venue && r.at > now);
  if (!rows.length) return;
  const first = rows[0];
  box.append(h("h2", {}, `${first.year} dates`), h("ul", { class: "dllist" }, ...rows.map(r => line(r, now, false))),
    h("p", { class: "dlnote" }, [first.when, first.place].filter(Boolean).join(", "), " ", h("a", { href: first.link, rel: "noopener noreferrer" }, "Conference site")), credit(data, now));
  box.hidden = false;
}

const box = globalThis.document && document.getElementById("deadlines");
if (box) (box.dataset.venue ? venue : finder)(box).catch(() => {});

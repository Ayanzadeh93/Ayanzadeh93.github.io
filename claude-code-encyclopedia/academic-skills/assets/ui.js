/* Small DOM helpers shared by the finder and the venue pages. Text always goes
   through textContent; nothing here accepts an HTML string. */
import { AGENTS, installCommand } from "./core.js";

export function h(tag, props, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props || {})) {
    if (value == null || value === false) continue;
    if (key === "class") node.className = value;
    else if (key === "data") Object.assign(node.dataset, value);
    else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else if (key in node && !/^(aria|role|list|form)/.test(key) && typeof value !== "string") node[key] = value;
    else node.setAttribute(key, value === true ? "" : value);
  }
  for (const child of children.flat(3)) {
    if (child == null || child === false) continue;
    node.append(child);
  }
  return node;
}
const SVG = "http://www.w3.org/2000/svg";
const ICONS = {
  star: "m12 3.6 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.8l5.9-.9Z",
  link: "M10 13a5 5 0 0 0 7.1 0l2.4-2.4a5 5 0 0 0-7.1-7.1L11 4.9 M14 11a5 5 0 0 0-7.1 0l-2.4 2.4a5 5 0 0 0 7.1 7.1L13 19.1",
  close: "M6 6l12 12M18 6 6 18",
  sun: "M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"
};
export function icon(name, size, filled) {
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("width", size || 15); svg.setAttribute("height", size || 15);
  svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("fill", filled ? "currentColor" : "none"); svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2"); svg.setAttribute("stroke-linecap", "round"); svg.setAttribute("stroke-linejoin", "round");
  const path = document.createElementNS(SVG, "path");
  path.setAttribute("d", ICONS[name]);
  svg.appendChild(path);
  return svg;
}

export const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem("cce_" + key); return v === null ? fallback : JSON.parse(v); }
    catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem("cce_" + key, JSON.stringify(value)); return true; } catch (e) { return false; /* storage blocked or full */ }
  }
};

/* Held by reference: replacing a dialog's content must not lose the node. */
const toastNode = document.getElementById("toast");
/* A modal dialog makes the rest of the page inert, so the message goes inside it. */
export function placeToast() {
  const host = document.querySelector("dialog[open]") || document.body;
  if (toastNode && toastNode.parentNode !== host) host.appendChild(toastNode);
}
export function toast(message) {
  if (!toastNode) return;
  placeToast();
  toastNode.textContent = message;
  toastNode.classList.add("on");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => toastNode.classList.remove("on"), 1800);
}
export async function copy(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    toast(message || "Copied");
  } catch (e) {
    const area = h("textarea", { class: "sr" });
    area.value = text;
    (document.querySelector("dialog[open]") || document.body).appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    area.remove();
    toast(ok ? message || "Copied" : "Copy failed. Select the text and copy it by hand.");
  }
}
/* One listener for every code block's Copy button. */
export function wireCopyButtons(root) {
  root.addEventListener("click", event => {
    const button = event.target.closest(".copycode");
    if (!button) return;
    const code = button.closest(".cb").querySelector("code");
    copy(code.textContent, "Copied");
  });
}

export function getOS() {
  const saved = store.get("os", null);
  if (saved === "win" || saved === "mac" || saved === "linux") return saved === "win" ? "win" : "mac";
  const data = navigator.userAgentData;
  return /^win/i.test((data && data.platform) || navigator.platform || "") ? "win" : "mac";
}
export function wireChrome() {
  const dark = () => {
    const set = document.documentElement.getAttribute("data-theme");
    return set ? set === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  };
  const themeButton = document.getElementById("themebtn");
  const paintTheme = () => themeButton && themeButton.replaceChildren(icon(dark() ? "sun" : "moon", 17));
  const flip = () => {
    const next = dark() ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    store.set("theme", next);
    paintTheme();
  };
  if (themeButton) themeButton.addEventListener("click", flip);
  paintTheme();
  return { flip };
}

/* The install box: agent, scope and OS choose one command. */
export function installBox(skills, title, options) {
  const opt = options || {};
  const state = { agent: store.get("ac_agent", "claude"), scope: store.get("ac_scope", "user") };
  if (!Object.hasOwn(AGENTS, state.agent)) state.agent = "claude";
  if (state.scope !== "project") state.scope = "user";
  const code = h("code");
  const label = h("span", { class: "lbl" });
  const note = h("p");
  const agents = h("div", { class: "seg", role: "group", "aria-label": "Agent" },
    Object.entries(AGENTS).map(([id, agent]) => h("button", { type: "button", data: { agent: id } }, agent.label)));
  const scopes = h("div", { class: "seg", role: "group", "aria-label": "Where to install" },
    h("button", { type: "button", data: { scope: "user" } }, "All projects"),
    h("button", { type: "button", data: { scope: "project" } }, "This project"));
  const systems = h("div", { class: "seg", role: "group", "aria-label": "Operating system" },
    h("button", { type: "button", data: { os: "mac" } }, "macOS / Linux"),
    h("button", { type: "button", data: { os: "win" } }, "Windows"));
  const box = h("section", { class: "install", "aria-label": "Install" },
    h(opt.heading || "h3", {}, title),
    h("div", { class: "row" }, agents, scopes, systems),
    h("div", { class: "cb" },
      h("div", { class: "cbhead" }, label, h("button", { type: "button", class: "copycode" }, "Copy")),
      h("pre", { tabindex: "0" }, code)),
    note);
  const paint = () => {
    const os = getOS();
    code.textContent = installCommand(skills, { agent: state.agent, scope: state.scope, os });
    label.textContent = os === "win" ? "PowerShell" : "Terminal (bash, zsh or sh)";
    note.textContent = "Downloads " + (skills.length === 1 ? "this skill" : skills.length + " skills") +
      " from this site and replaces files with the same name. It stops at the first file that does not arrive complete. " +
      "Start a new session, then check with " + AGENTS[state.agent].check + ".";
    systems.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.os === os)));
    agents.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.agent === state.agent)));
    scopes.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.scope === state.scope)));
  };
  box.addEventListener("click", event => {
    const b = event.target.closest("[data-agent],[data-scope],[data-os]");
    if (!b) return;
    if (b.dataset.agent) { state.agent = b.dataset.agent; store.set("ac_agent", state.agent); }
    if (b.dataset.os) store.set("os", b.dataset.os);
    if (b.dataset.scope) { state.scope = b.dataset.scope; store.set("ac_scope", state.scope); }
    paint();
  });
  paint();
  return box;
}

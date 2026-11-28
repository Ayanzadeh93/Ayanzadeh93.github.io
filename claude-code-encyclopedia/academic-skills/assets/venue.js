/* A venue page: the install box, theme and OS switches. The list of skills is
   already in the HTML, so the page works without this file. */
import { installBox, wireChrome, wireCopyButtons } from "./ui.js";

const slot = document.getElementById("install");
const pack = JSON.parse(document.getElementById("pack").textContent);
const box = installBox(pack, slot.dataset.title, { heading: "h2" });
slot.replaceChildren(box);
wireChrome(() => box.repaint());
wireCopyButtons(document);

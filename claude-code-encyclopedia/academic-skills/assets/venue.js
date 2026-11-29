/* A venue page: the install box, the theme switch, and links that open the
   reader. The list of skills is already in the HTML, linked to the plain files,
   so the page works without this. */
import { installBox, wireChrome, wireCopyButtons } from "./ui.js";

const slot = document.getElementById("install");
const pack = JSON.parse(document.getElementById("pack").textContent);
slot.replaceChildren(installBox(pack, slot.dataset.title, { heading: "h2" }));
for (const link of document.querySelectorAll("a[data-skill]")) link.href = "../../?skill=" + encodeURIComponent(link.dataset.skill).replace(/%2F/g, "/");
wireChrome();
wireCopyButtons(document);

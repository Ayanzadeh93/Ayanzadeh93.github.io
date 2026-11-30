/* Loads the index. data/index.json says how many parts hold the venues and the skills, and each
   part carries the id of the index it was cut from: two builds must never be joined. */
export function joinIndex(head, parts) {
  if (!head.parts) return head;
  if (parts.length !== head.parts || parts.some(part => part.id !== head.id)) throw new Error("The index and its parts do not match");
  return { ...head, venues: parts.flatMap(part => part.venues), skills: parts.flatMap(part => part.skills) };
}

async function fetchIndex(cache) {
  const get = async path => {
    const res = await fetch(path, { cache });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return res.json();
  };
  const head = await get("data/index.json");
  const paths = Array.from({ length: head.parts || 0 }, (_, i) => `data/index-${i + 1}.json?v=${head.id}`);
  return joinIndex(head, await Promise.all(paths.map(get)));
}

/* The second try skips the browser's cache: right after a deploy it may hold files of two builds. */
export const loadIndex = () => fetchIndex("default").catch(() => fetchIndex("reload"));

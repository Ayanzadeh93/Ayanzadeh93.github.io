---
name: ipdps-related-work
description: Use when building the IPDPS comparison with recent published parallel and distributed work, including complete references with all authors and DOI or link. Does not fetch papers.
---

# IPDPS related work

## What the call asks

Discuss and distinguish your contributions from the most relevant and most recent prior work. Recency is named, so a section that stops three years ago will be noticed.

## References must be complete

Each reference needs all author names and a DOI where one exists, or a direct web link. References have no page limit, so there is no reason to abbreviate. "et al." in the bibliography breaks this rule.

```bash
BIB=refs.bib
[ -r "$BIB" ] || { echo "STOP: cannot read $BIB"; exit 1; }
python3 - "$BIB" <<'PY'
import re, sys
text = open(sys.argv[1], errors="replace").read()
entries = re.split(r"(?m)^@", text)[1:]
bad = 0
for e in entries:
    key = e.split("{", 1)[-1].split(",", 1)[0].strip()
    low = e.lower()
    miss = []
    if not re.search(r"\b(doi|url)\s*=", low): miss.append("no doi or url")
    if re.search(r"and\s+others|et\s*al", low): miss.append("truncated authors")
    if miss: bad += 1; print(key, "->", ", ".join(miss))
print(f"{len(entries)} entries, {bad} to fix")
PY
```

Also look at the compiled bibliography: some IEEE bibliography style settings shorten long author lists by themselves.

## A comparison grid for parallel work

| Work | Model or platform | Cost bound or measured scale | Assumption you drop |
|---|---|---|---|
| closest | | | |
| most recent | | | |
| most used in practice | | | |

Fill all three rows. The third is often a library or runtime rather than a paper, and reviewers who use it will ask.

## Where the neighbours publish

IPDPS and SC proceedings; PPoPP; SPAA, PODC and DISC for algorithms and theory; HPDC, ICS, ICPP, Euro-Par, CCGrid and CLUSTER; the journals TPDS and JPDC. For the architecture track add ISCA, MICRO and HPCA.

## Preprints

You are not expected to compare against arXiv papers without a formal publication. If one is plainly the same idea, a short honest mention is still wise. Never send reviewers to your own arXiv version; reviewers consider only what is in the submission.

## Self-reference under anonymity

Write about your earlier system as you would about anyone's: "Prior work [4] schedules tasks greedily." Avoid "we extend our framework". If the tool name alone identifies you, give it a placeholder in the submission.

## Distinguishing paragraph, illustrated

"Work-stealing runtimes [a] balance load but move data without regard to cost. Data-aware variants [b] need the full task graph in advance. We target graphs discovered at run time and bound the extra movement per steal." Invented positions, to show the shape of a three-sentence contrast.

## Verify every entry

Open each DOI. Check title, venue and year against the publisher page. A reference that does not exist can sink the paper on its own.

## Output

```text
[Most recent work cited] <year>
[Grid rows filled] <n>/3
[Bib check] <entries>, <to fix>
[Self-reference] third person: yes/no
```

## Reverify each cycle

- Reference completeness rule and preprint policy.

---
name: cade-submission
description: Use when auditing a CADE PDF and EasyChair entry: LIPIcs style, 16 or 10 pages before references, software link, AI disclosure, abstract first. Does not edit.
---

# CADE submission

Regular papers are up to 16 pages in LIPIcs style excluding references. Short papers are up to 10 pages excluding references.

Submit: https://easychair.org/conferences/?conf=cade31 (Main Conference track) · Style: https://www.dagstuhl.de/en/publishing/series/details/lipics

## Sweep

```bash
F=paper.pdf; KIND=regular   # regular | short
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
case $KIND in regular) M=16;; short) M=10;; *) echo "STOP: unknown kind"; exit 1;; esac
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); [ -n "$n" ] || { echo "STOP: cannot read $F"; exit 1; }
r=""; for p in $(seq 1 "$n"); do pdftotext -layout -f $p -l $p "$F" - | grep -qE '^ *([0-9]+ +)?References *$' && { r=$p; break; }; done
echo "references start on page ${r:-NOT FOUND} of $n"
[ -n "$r" ] && [ "$r" -gt $((M+1)) ] && echo "OVER $M PAGES"
[ -n "$r" ] && [ "$r" = $((M+1)) ] && echo "LOOK: page $r may hold only references"
pdfinfo "$F" | grep -E '^Page size' | grep -q '595' || echo "LOOK: LIPIcs is A4"
pdftotext "$F" - | grep -nE 'https?://|doi\.org|zenodo' | head -5 || echo "NO LINK FOUND: needed if software or data matter"
pdftotext "$F" - | grep -nE 'Author: Please|Jane Open Access|John Q\. Public' && echo "TEMPLATE TEXT LEFT"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

## Form

- Abstract by 15 February, paper by 22 February 2027.
- Category stated.
- Unpublished and not under review elsewhere.
- Substantial AI use disclosed in the paper.
- Software or data link works from a private browser window.

## Anonymity

The call says nothing about anonymous submission. Do not assume either way: ask cade31 at easychair.org if it matters to you, and follow the template's author fields unless told otherwise.

## Common failures

| Failure | Fix |
|---|---|
| Over the limit after switching to LIPIcs from another class | Draft in LIPIcs from the start |
| Appendix needed to follow Theorem 2 | Move the definition into the body |
| Repository private | Test the link logged out |
| Abstract never entered | Enter it by 15 February even if rough |
| AI use undisclosed | Add the statement where the LIPIcs policy suggests |

The LIPIcs statement says minor language corrections need no disclosure and that substantive use, such as generating text or analysing data, must be disclosed with its type, purpose and the human review applied.

## Output

```text
[CADE submission] ready / blocked by <items> · <regular|short>
[Pages] <n> before references
[Link] works: yes/no · [AI] disclosure: yes/not needed
```

## Reverify each cycle

- Limits, style version, EasyChair track.

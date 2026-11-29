---
name: hpca-supplementary
description: Use when splitting an HPCA paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap.
---

# HPCA supplementary material

Use this to decide what leaves the main file. Do not use it to hide a weak result.

References are outside the 11 pages. Any other appendix has to be checked against the current call. The 2027 submission sentence used here does not grant a free appendix.

Stored rule: HPCA 2027 main-track page: papers are at most 11 pages of single-spaced two-column text, not including references. US Letter. Body 10pt Times. Leading at least 12pt. No page limit on references, and references must list every author. Do not write et al. The 2026 camera-ready instructions were a different year and allowed a different published length. Do not use that length as the 2027 submission cap. Camera-ready for 2027 was marked TBA on the page used here.

## How to split

1. List every theorem, table, and attack in the draft.
2. Mark the ones the claim sentence needs. Those stay in the main file.
3. Mark the ones a reviewer can skip. Those may move, if the call allows an appendix.
4. If the call says the appendix is not published, treat it as review-only. Do not leave the only proof there.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The claim's theorem, attack, or table exists only in the extra file | Reviewers can miss the contribution | Move it into the main file or narrow the claim |
| The extra file is used to dodge the page cap | Over length in substance | Cut the main file honestly |
| An appendix the call says is not published, holding the only proof | The published paper will not contain it | Move the needed argument before camera-ready |
| A link that adds results the PDF does not contain | The paper is not self-contained | Put the result in the PDF or delete the claim |

## Output

```text
[HPCA supplementary] yes/no
[Moved into the main file] <list>
[Left in the extra file] <list>
```

## Reverify each cycle

- Whether appendices count toward the page limit this year.
- Whether reviewers are told they may skip them.
- Whether the appendix is published.

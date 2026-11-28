---
name: focs-supplementary
description: Use when splitting a FOCS paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap.
---

# FOCS supplementary material

Use this to decide what leaves the main file. Do not use it to hide a weak result.

There is no supplement to hide the proof in. The submission is the full version. Reviewers may still skip past the first ten pages.

Stored rule: FOCS 2026 call: there is no page limit. Authors are encouraged to submit the full version. Within the first ten pages after the title page, state the merits, the place in prior work, and the key ideas. Proofs must be in the submission so the main claims can be checked. Material other than the abstract, the references, and those first ten pages is read at the committee's discretion. Typeset in 11-point or larger, single column, single spaced, at least 1-inch margins, US Letter. Put references at the end. Confirm the year. This page is a chair's copy of the call, not the IEEE proceedings template.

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
[FOCS supplementary] yes/no
[Moved into the main file] <list>
[Left in the extra file] <list>
```

## Reverify each cycle

- Whether appendices count toward the page limit this year.
- Whether reviewers are told they may skip them.
- Whether the appendix is published.

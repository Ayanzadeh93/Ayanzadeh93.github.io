---
name: icalp-supplementary
description: Use when splitting an ICALP paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap.
---

# ICALP supplementary material

Use this to decide what leaves the main file. Do not use it to hide a weak result.

There is no extra file to hide the proof. Later pages may be skipped. The first ten pages still have to be enough to see the contribution.

Stored rule: ICALP 2026: there is no page limit. Submit the full version. The title page has the title, no author information, and an abstract. Within the first ten pages after the title page, present the merits, the contributions, and the key ideas. Proofs must be in the submission. Anything beyond the abstract, the references, and those ten pages is read at the committee's discretion. Single column, readable fonts such as 11-point, about 1-inch margins. Track A and Track B are separate HotCRP sites. Confirm the year.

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
[ICALP supplementary] yes/no
[Moved into the main file] <list>
[Left in the extra file] <list>
```

## Reverify each cycle

- Whether appendices count toward the page limit this year.
- Whether reviewers are told they may skip them.
- Whether the appendix is published.

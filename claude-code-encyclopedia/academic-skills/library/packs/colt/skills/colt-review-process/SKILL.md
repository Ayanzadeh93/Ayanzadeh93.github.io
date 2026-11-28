---
name: colt-review-process
description: Use when reading COLT reviews before any rewrite. Separates a factual error from a preference. Does not draft the response.
---

# COLT review process

Use this on the reviews you received. The response belongs to `colt-author-response`.

A reviewer who says the proof is in the appendix is asking you to move the argument, not to add an experiment. An empirical reviewer request does not turn the paper into an ICML submission.

## How to read a comment

Put each comment in one of three bins:

1. A factual error. The reviewer is wrong about a theorem, a number, or a citation. You can answer it with a pointer.
2. Missing evidence. The claim needs a proof step, a baseline, or a threat model that is not in the main file.
3. A preference. The reviewer wanted a different paper. You do not start that paper in the response.

No COLT response length is stored. Read the current instructions. Do not import an ICML rebuttal. A new theorem in the response is a new paper.

## Desk-reject and process risks

| Finding | Result | Fix |
|---|---|---|
| You answer a preference with a new contribution | The response is a different paper | Leave the preference out |
| You prepare a response for a stage that already rejected the paper | Wasted work, and it will not be read | Read the decision you actually received |
| A factual error you could have pointed at in the PDF | The reviewer may stay wrong | Cite the section |

## Output

```text
[COLT reviews] <ids>
[Missing evidence] <ids>
[Preference] <ids>
[Response exists this year] yes/no/unknown
```

## Reverify each cycle

- Whether this year has a response, a revision, or neither.
- Early-reject stages, if the venue reviews in two rounds.

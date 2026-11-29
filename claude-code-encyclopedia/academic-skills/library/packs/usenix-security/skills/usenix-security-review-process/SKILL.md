---
name: usenix-security-review-process
description: Use when reading USENIX Security reviews before any rewrite. Separates a factual error from a preference. Does not draft the response.
---

# USENIX Security review process

Use this on the reviews you received. The response belongs to `usenix-security-author-response`.

Separate a factual error, missing evidence, and a preference. A preference does not get a new paper in the response.

## How to read a comment

Put each comment in one of three bins:

1. A factual error. The reviewer is wrong about a theorem, a number, or a citation. You can answer it with a pointer.
2. Missing evidence. The claim needs a proof step, a baseline, or a threat model that is not in the main file.
3. A preference. The reviewer wanted a different paper. You do not start that paper in the response.

No USENIX Security response length is stored. If the current call has no response, do not write one. If it has one, stay inside the posted limit and do not add a contribution.

## Desk-reject and process risks

| Finding | Result | Fix |
|---|---|---|
| You answer a preference with a new contribution | The response is a different paper | Leave the preference out |
| You prepare a response for a stage that already rejected the paper | Wasted work, and it will not be read | Read the decision you actually received |
| A factual error you could have pointed at in the PDF | The reviewer may stay wrong | Cite the section |

## Output

```text
[USENIX Security reviews] <ids>
[Missing evidence] <ids>
[Preference] <ids>
[Response exists this year] yes/no/unknown
```

## Reverify each cycle

- Whether this year has a response, a revision, or neither.
- Early-reject stages, if the venue reviews in two rounds.

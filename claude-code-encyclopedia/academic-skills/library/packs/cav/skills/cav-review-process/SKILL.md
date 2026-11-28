---
name: cav-review-process
description: Use when reading CAV reviews before any rewrite. Separates a factual error from a preference. Does not draft the response.
---

# CAV review process

Use this on the reviews you received. The response belongs to `cav-author-response`.

Two early reviews can end the process before a response exists. Do not prepare a rebuttal for a paper the first stage rejected. Read the reviews you actually received.

## How to read a comment

Put each comment in one of three bins:

1. A factual error. The reviewer is wrong about a theorem, a number, or a citation. You can answer it with a pointer.
2. Missing evidence. The claim needs a proof step, a baseline, or a threat model that is not in the main file.
3. A preference. The reviewer wanted a different paper. You do not start that paper in the response.

CAV 2026 listed an author response from 30 March to 2 April 2026. No page cap for that response is stored. Confirm the year. Do not invent a one-page limit. Do not add a new algorithm.

## Desk-reject and process risks

| Finding | Result | Fix |
|---|---|---|
| You answer a preference with a new contribution | The response is a different paper | Leave the preference out |
| You prepare a response for a stage that already rejected the paper | Wasted work, and it will not be read | Read the decision you actually received |
| A factual error you could have pointed at in the PDF | The reviewer may stay wrong | Cite the section |

## Output

```text
[CAV reviews] <ids>
[Missing evidence] <ids>
[Preference] <ids>
[Response exists this year] yes/no/unknown
```

## Reverify each cycle

- Whether this year has a response, a revision, or neither.
- Early-reject stages, if the venue reviews in two rounds.

---
name: ec-review-process
description: Use when reading EC reviews before any rewrite. Separates a factual error from a preference. Does not draft the response.
---

# EC review process

Use this on the reviews you received. The response belongs to `ec-author-response`.

A comment that the proof is in the appendix is serious, because that appendix is not published. Move the argument or narrow the claim. Do not answer with a new model.

## How to read a comment

Put each comment in one of three bins:

1. A factual error. The reviewer is wrong about a theorem, a number, or a citation. You can answer it with a pointer.
2. Missing evidence. The claim needs a proof step, a baseline, or a threat model that is not in the main file.
3. A preference. The reviewer wanted a different paper. You do not start that paper in the response.

No EC response length is stored. The 2026 call listed decisions but not a rebuttal format in the excerpt used here. Read the current instructions. Do not add a new mechanism.

## Desk-reject and process risks

| Finding | Result | Fix |
|---|---|---|
| You answer a preference with a new contribution | The response is a different paper | Leave the preference out |
| You prepare a response for a stage that already rejected the paper | Wasted work, and it will not be read | Read the decision you actually received |
| A factual error you could have pointed at in the PDF | The reviewer may stay wrong | Cite the section |

## Output

```text
[EC reviews] <ids>
[Missing evidence] <ids>
[Preference] <ids>
[Response exists this year] yes/no/unknown
```

## Reverify each cycle

- Whether this year has a response, a revision, or neither.
- Early-reject stages, if the venue reviews in two rounds.

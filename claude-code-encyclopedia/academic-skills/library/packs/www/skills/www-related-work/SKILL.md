---
name: www-related-work
description: Use when writing The Web Conference related work. Keeps the closest papers and third-person self-citation while the review copy is anonymous. Does not anonymize the bibliography unless the call says to.
---

# The Web Conference related work

Use this for the related-work section. Do not use it to pick the venue or to hide an author name in the PDF metadata.

Search The Web Conference, then SIGIR, KDD, or WWW's own tracks. While the copy is anonymous, cite your own papers in the third person. Do not replace the bibliography with Anonymous unless the call says to.

## What to keep

1. Search this venue first, then the siblings named above.
2. Keep a paper only if you can finish "they do not do X, and this paper does."
3. Cite the authors' own papers in the third person while the review copy is anonymous.
4. Do not replace the bibliography with the word Anonymous unless the current call says to.

Use the shared literature skill for the reading list. This skill decides what stays in a paper for The Web Conference.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| Our prior work, or a grant number, in the review copy | Identity leak if the call is anonymous | Rewrite in the third person and move the grant to camera-ready |
| The closest paper is missing | Reviewers will name it | Add it and say what it does not do |
| A bibliography anonymized by hand when the call does not ask for that | Broken citations | Restore the real citations |
| Related work longer than the result | The paper is a survey | Cut to the papers that bound the claim |

## Output

```text
[The Web Conference related work] <citation>
[Gap sentence] <they do not X>
[Self-cites in third person] yes/no
[Removed] <count>
```

## Reverify each cycle

- Whether this year's call wants a specific section title or a comparison table.
- The self-citation rule on the current anonymity page.

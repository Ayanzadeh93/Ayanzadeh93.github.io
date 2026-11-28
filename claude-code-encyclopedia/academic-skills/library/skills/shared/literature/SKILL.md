---
name: literature
description: Use when searching and reading papers for a related-work section or a new project. Records what each paper does not do, and refuses citations that were not opened. Does not write the venue-specific related-work section.
---

# Literature search

Use this to build a reading list. The venue-shaped writeup belongs to that venue's related-work skill, or to `skills/shared/related-work/` if no venue skill exists.

## What to retrieve

Start from the user's claim, not from a keyword. Search in this order and stop when a lane is empty:

1. The target venue, about the last three years.
2. The sibling venues named in that venue's topic-selection skill.
3. The paper this work most directly extends.
4. The closest system that could make this paper unnecessary.
5. One foundational paper. Not a survey of the whole field.

For each paper you keep, write three lines: what it does, what it does not do, and the exact title, authors, year, and venue. If you cannot open the paper, mark the row unverified and do not quote it.

A preprint is not a conference paper. Check the venue field before calling it CVPR, ACL, or CHI.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Citation written from the title alone | The contrast sentence is a guess | Open the PDF or mark it unverified |
| "We are the first" with no query named | Unsupported | Write what was searched, or delete "first" |
| Closest competing paper dropped because it is strong | The section will be caught in review | Keep it and state the difference |
| Blog posts or slides used as the source of a number | The number has no paper | Find the paper or drop the number |

## Output

```text
[Literature] <claim>
[Kept] <citation> — does not: <one clause>
[Unverified] <list or none>
[Search not run] <lanes skipped>
```

## Reverify

- The query, the date, and the source. A set of papers goes stale.
- Whether a "conference" citation is a workshop or an arXiv preprint.
- Author names against the PDF, not against memory.

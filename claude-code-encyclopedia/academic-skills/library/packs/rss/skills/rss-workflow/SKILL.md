---
name: rss-workflow
description: Use when ordering an RSS paper from a falsifiable claim to the PDF. Does not treat a missing page cap as permission to submit a long, repetitive manuscript.
---

# RSS workflow

Use this to sequence the work.

The standing author page says RSS 2025 had no page-length requirement, that papers are often about 8 pages, and that a 15-page paper is not an automatic reject if the length is necessary. Confirm the year on https://roboticsconference.org/information/authorinfo. Reviewers may still reject a paper for being verbose.

## Order of work

1. Freeze the falsifiable claim with `rss-topic-selection`.
2. Choose the evidence with `rss-experiments`. If it is a demo, decide what the reviewer can actually experience.
3. Write the ledger in `rss-reproducibility` and the related work in `rss-related-work`.
4. Run `rss-submission` on an unmodified template, with fonts embedded and no page numbers.
5. After reviews, run `rss-review-process`. Do not assume a CVPR rebuttal.
6. After acceptance, run `rss-camera-ready`, then `rss-oral` or the demo session.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Length used as a reason to repeat the method three times | Reviewers are told they may treat that as too long | Cut it |
| Demo website standing in for the PDF | The submission is incomplete | The PDF states the claim |
| Template edited to look like IROS | Production delay, which the author page warns about | Rebuild from the RSS template |
| Response written before you know there is a response phase | Wasted work, and possibly the wrong artifact | Check the live instructions |

## Output

```text
[RSS workflow] <stage>
[Claim falsifiable] yes/no
[Kind] paper / demo
[Template unmodified] yes/no
[Next skill] rss-<stage>
```

## Reverify each cycle

- Submission deadline and timezone. They are not stored here.
- Whether the no-page-cap rule is still in force.
- https://roboticsconference.org/information/authorinfo

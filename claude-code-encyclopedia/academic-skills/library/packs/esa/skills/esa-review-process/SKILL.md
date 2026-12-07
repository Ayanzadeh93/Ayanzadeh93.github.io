---
name: esa-review-process
description: Use when you want to understand how ESA judges submissions, what single-blind review and appendix discretion mean, which outcomes are possible and how to read reviews. Explains from the call. Does not predict scores.
---

# ESA review process

## What the 2026 call says

- Single-blind review: reviewers see who wrote the paper. Authors still declare conflicts with PC members.
- Three tracks with separate PC member lists, each listed on the call page, under named PC chairs.
- Appendices read at the PC members' discretion.
- Strict format guidelines, with deviation risking rejection without consideration of merit.
- Best Paper and Best Student Paper awards sponsored by EATCS; the 2026 programme shows a best paper for each track and a student award.

Sources: https://algo-conference.org/2026/esa/ · https://algo-conference.org/2026/program/

The pages read do not state the number of reviews, a rebuttal, score scales, acceptance rates or conditional acceptance. Plan as though the PDF is your only chance to speak.

## What each track's reader likely asks

These are judgments about the field, not published criteria.

| Track | First question | Common reason to decline |
|---|---|---|
| A | Is the bound new and is the idea more than a combination? | Incremental, or unclear what the difficulty was |
| E | Do the experiments support the claim on realistic input? | Weak baselines, narrow instances, no insight |
| S | Is this really simpler than what exists? | A comparable short argument is already known |

## No rebuttal, so pre-empt

Write the answer to the likeliest objection into the paper:

- "Why not combine X with Y directly?" Give the sentence showing where that fails.
- "Does this matter in practice?" or "Is there theory?" State the scope plainly.
- "Is the lower bound conditional on something strong?" Name the hypothesis and what is known about it.

## Reading a decision

Sort comments into correctness, significance, comparison and presentation. For a rejection:

| Dominant comment | Before resubmitting |
|---|---|
| Gap in a proof | Fix and have it independently checked |
| Missing comparison | Add the theorem or the competitor |
| Wrong track feel | Reframe for the other kind of reader, honestly |
| Too incremental | Add the matching bound, a second application or wait |

## Confidentiality and AI

The LIPIcs publisher's statement prohibits generative AI in peer review by default, with a pilot scheme for some conferences. The ESA pages read say nothing about taking part. If you are asked to sub-review for ESA, do not upload the paper to an AI service.

Source: https://drops.dagstuhl.de/docs/gen-ai

## If you think a review is wrong

Without a response phase, the options are limited. A short factual note to the chairs is reasonable only for a clear procedural problem, such as a review about a different paper. Disagreement about significance is not one. Improve the exposition that allowed the misreading.

## Output

```text
[Stage] submitted / decided
[Review mode] single-blind
[Decision] <accept/reject>, track <x>
[Main criticism] <category, sentence>
[Next] <revise how, where, when>
```

## Reverify each cycle

- Review mode, any new response phase, awards.

---
name: icdar-review-process
description: Use when explaining ICDAR review: double-blind, desk rejection, reviews on 20 April, optional author response, decision on 15 May. Does not estimate odds.
---

# ICDAR review process

## Stages

1. Format, length and anonymity screening. Failures are rejected without review.
2. Double-blind reviews, released to authors on 20 April.
3. Optional author response by 27 April.
4. Notification on 15 May.

The call states that CMT manages the process. The pages read do not give the number of reviewers, the criteria, the score scale or an acceptance rate.

## Awards

Best paper, best student paper, best poster paper and best industry paper awards are announced in the call.

## Anonymity in both directions

Authors may post on arXiv and link code, and reviewers are advised not to try to identify authors through such sources. As an author, keep the submission itself clean; as a reviewer, do not search.

## How a document reviewer tends to read

This is experience-based guidance, not an official criterion:

| Question | Where they look |
|---|---|
| Is this the standard protocol? | Data section, table captions |
| Are the baselines current and fairly run? | Results table footnotes |
| Does it work beyond one collection? | Second dataset |
| Is segmentation assumed? | Method inputs |
| What fails? | Error figures |
| Could I use it? | Runtime, code link |

## Borderline signals

Papers often sit on the line when the method is sensible but tested on one small public set; when a dataset is introduced without agreement figures or baselines; or when a large pretrained model is applied with little analysis. Each has a cheap fix before March: a second set, a doubly annotated subset, an error taxonomy.

## Self-review in fifteen minutes

Read only the title, abstract, figures and tables. Write down what you think the paper claims. If it differs from your intention, the figures and captions need work before the prose does.

## If you are asked to review

Treat submissions as confidential. Follow the instructions given to reviewers about assistance tools; the public pages read do not state a policy on generative AI for authors or reviewers, so ask before relying on any.

## Journal track is a different process

The ICDAR-IJDAR track is not blind, runs a full journal review, offers no shortcut, and drops papers that need major revision at the first decision; those authors transfer to regular IJDAR or withdraw and prepare a shorter conference paper.

## After a rejection

Separate screening failures from scientific ones. A scientific rejection with specific requests is a to-do list for DAS, a journal or the next ICDAR.

## Output

```text
[Stage] screening / review / response / decision
[Expected concerns] <three>
[Where answered] <sections>
[Unknown] criteria, scale
```

## Reverify each cycle

- Review stages, dates, awards.

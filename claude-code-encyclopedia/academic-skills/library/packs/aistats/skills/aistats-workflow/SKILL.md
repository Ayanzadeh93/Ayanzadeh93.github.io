---
name: aistats-workflow
description: Use when scheduling an AISTATS project or tracking the 2027 cycle: profiles, abstract freeze, quotas, reviewer duties, rebuttal, decisions and camera-ready. Assigns owners and dates. Does not write sections.
---

# AISTATS workflow

## Calendar, all end of day AoE

| Event | 2027 date | Status on 7 December 2026 |
|---|---|---|
| Submission site opens | 15 September 2026 | done |
| Abstract, authors final | 29 September 2026 | done |
| Paper with all supplements | 6 October 2026 | done |
| Reviews, AI review, preliminary meta-review | 16 November 2026 | done |
| Responses become visible to reviewers | 24 November 2026 | done |
| Discussion closes | 3 December 2026 | done |
| Reviewer and area chair discussion | 4 to about 14 December 2026 | now |
| Final meta-reviews | 15 December 2026 | ahead |
| Decisions | 20 January 2027 | ahead |
| Camera-ready | to be announced | unknown |
| Conference | 3 to 6 May 2027 | ahead |

The call prints 23 November as the start of discussion, while the rebuttal and reviewer pages, updated on 20 November, give 24 November and record a 24 hour postponement of the rebuttal deadline. The later pages supersede.

## What to do while waiting

- Make the promised revisions now, with the response open beside the source.
- Fill in the reproducibility checklist if the paper went in without one; the camera-ready is one of the two accepted moments.
- Convert numeric citations to author-year, which accepted papers must use.
- Plan travel only after registration details appear; the home page says they will be announced.

## Planning a future submission

Count back from the abstract date.

| Lead time | Task |
|---|---|
| 3 months | fix the theorem statements or the primary experiment; list every author |
| 6 weeks | check each author's OpenReview profile and publication imports |
| 5 weeks | decide the reciprocal reviewer and block their autumn calendar |
| 3 weeks | full proofs written; experiment code frozen |
| 2 weeks | register the abstract; nobody joins or leaves after this |
| 1 week | AI Use Statement and checklist drafted, anonymity pass |
| 2 days | upload paper and supplement; no separate supplement date existed in 2027 |

## Quota arithmetic

No author may be on more than 12 submissions. An author without an accepted paper at ICLR, ICML, NeurIPS or AISTATS by the abstract deadline may be on at most 3. Excess papers still over quota at the paper deadline are desk rejected at random, so a busy lab should keep one shared count per person well before the abstract date. You do not get to choose which paper is removed.

## Reviewer duty

The nominee needs experience at least like a second-year PhD student in machine learning, statistics or a related field, plus several top-venue or top-journal publications. Late, thin or missing reviews, or silence during discussion, can desk reject the nominating paper and the reviewer's other submissions, and authors who review do not see their own reviews until theirs are done. An exemption for "all authors unqualified" can be requested for one paper per author.

## Output

```text
[Cycle] stage <x>, next date <date>
[Quota] <author: count/limit>
[Nominee] <name>, duties complete yes / no
[Open items] checklist, citations, revisions
[Owner per item] <names>
```

## Reverify each cycle

- Dates, quota numbers and nominee qualification.

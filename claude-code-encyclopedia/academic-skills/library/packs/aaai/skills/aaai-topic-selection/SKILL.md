---
name: aaai-topic-selection
description: Use when deciding whether a paper belongs at AAAI rather than IJCAI, NeurIPS, or ICML. Tests the claim against what AAAI reviews. Does not audit the PDF or write a response.
---

# AAAI topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://aaai.org/conference/aaai/aaai-27/submission-instructions/

## The claim test

Write the contribution as one sentence a general AI reviewer can judge: a method, a result, or a system. A vision-only detector with no broader AI question belongs at CVPR. A learning-theory proof with no algorithmic claim belongs at COLT.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| A detector or a vision benchmark is the whole claim | CVPR, ICCV, or ECCV | AAAI will read it as an application of a known model |
| The paper is a theorem about learnability | COLT | The experiment is not the contribution |
| The paper is a multimedia system evaluated on video quality | ACM Multimedia | The AI question is missing |
| You already have 10 AAAI-27 technical-track submissions | Drop one | The instructions limit an author to 10, excluding AI Alignment and AI for Social Impact |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| A detector or a vision benchmark is the whole claim | Reviewers have no AAAI question | AAAI will read it as an application of a known model |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `aaai-submission` |

## Output

```text
[AAAI topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or AAAI>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether IJCAI, NeurIPS, or ICML is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.

---
name: acmmm-topic-selection
description: Use when deciding whether a paper belongs at ACM Multimedia rather than CVPR, SIGGRAPH, or ICME. Tests the claim against what ACM Multimedia reviews. Does not audit the PDF or write a response.
---

# ACM Multimedia topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://2026.acmmm.org/site/author-instructions.html

## The claim test

Write the contribution as a multimedia claim: image, video, audio, or a multimodal system, and name the track. A vision-only detection paper belongs at CVPR. A dataset paper is a different track and is not transferred.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The novelty is a vision backbone and multimedia is one dataset | CVPR or ICCV | ACM MM reviewers will call it out of scope |
| The paper introduces a dataset and nothing else | The dataset track, not the main track | The 2026 page says papers are not transferred between those tracks |
| The paper is a 2-page demonstration | Demo and video track | That track is 2 pages, not 8 |
| This is the 11th submission by the same author on a track that caps authors at 10 | Drop it | The dataset-track page desk-rejects submissions past 10, in submission-id order |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The novelty is a vision backbone and multimedia is one dataset | Reviewers have no ACM Multimedia question | ACM MM reviewers will call it out of scope |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `acmmm-submission` |

## Output

```text
[ACM Multimedia topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or ACM Multimedia>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether CVPR, SIGGRAPH, or ICME is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.

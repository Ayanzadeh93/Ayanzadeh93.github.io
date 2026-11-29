---
name: fse-topic-selection
description: Use when deciding whether a paper belongs at FSE rather than ICSE, ASE, or ISSTA. Tests the claim against what FSE reviews. Does not audit the PDF or write a response.
---

# FSE topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://conf.researchr.org/track/fse-2026/fse-2026-how-to-submit

## The claim test

Write the contribution as software engineering research: a method, a study, or a result about building or maintaining software. This pack is the ACM conference, not the IACR Fast Software Encryption meeting. A cryptographic primitive belongs at that IACR venue or at Eurocrypt.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The paper is a block-cipher or a hash-function result | IACR FSE or Eurocrypt | This pack is ACM FSE, the software engineering conference |
| The paper is an industry experience report | The industry track | Research and industry do not share a call |
| ICSE's 10-page budget used without opening the FSE call | You may be over or under the real cap | Read the research-track call |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The paper is a block-cipher or a hash-function result | Reviewers have no FSE question | This pack is ACM FSE, the software engineering conference |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `fse-submission` |

## Output

```text
[FSE topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or FSE>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether ICSE, ASE, or ISSTA is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.

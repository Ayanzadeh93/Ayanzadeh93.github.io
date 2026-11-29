---
name: sigcomm-topic-selection
description: Use when deciding whether a paper belongs at SIGCOMM rather than NSDI, INFOCOM, or IMC. Tests the claim against what SIGCOMM reviews. Does not audit the PDF or write a response.
---

# SIGCOMM topic selection

Use this before a draft exists. Do not audit page limits, write a response, or lay out a poster here.

Open the current call before treating the notes below as final: https://www.sigcomm.org/

## The claim test

Write the contribution as a computer-networks result. A wireless-device paper may belong at MobiCom. A security paper about a protocol belongs at a security venue if the attack is the whole claim.

## Where it goes instead

| Finding | Result | Fix |
|---|---|---|
| The claim is what NSDI reviews, not what SIGCOMM reviews | NSDI | Move it or rewrite the claim |
| A page cap copied from NSDI | You may format the wrong file | Open the SIGCOMM call |
| The same paper under review at a second archival venue | Administrative rejection if the call forbids it | Pick one. Read the current rule |

## Desk-reject and early-reject risks

This stage cannot reject a PDF. These are the decisions that waste a cycle.

| Finding | Result | Fix |
|---|---|---|
| The claim is what NSDI reviews, not what SIGCOMM reviews | Reviewers have no SIGCOMM question | Move it or rewrite the claim |
| The same paper is planned for two archival venues in one window | Administrative rejection if the call forbids it | Pick one. Read the current dual-submission rule |
| The claim needs a page budget this skill does not store | You will format the wrong file | Open the call, then use `sigcomm-submission` |

## Output

```text
[SIGCOMM topic] submit / move / rewrite
[Claim] <one sentence>
[Better venue] <name or SIGCOMM>
[Do not submit because] <one line or none>
```

## Reverify each cycle

- The current subject areas and what they exclude.
- Whether NSDI, INFOCOM, or IMC is the better desk for this claim.
- The dual-submission rule on the current call.
- The track or category list, if this venue has more than one.

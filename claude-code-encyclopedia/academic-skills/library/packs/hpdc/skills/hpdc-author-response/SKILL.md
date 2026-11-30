---
name: hpdc-author-response
description: Use when someone asks for an HPDC rebuttal. States that the venue has none, moves the answers into the paper before submission, or turns reviews into a resubmission. Does not contact reviewers.
---

# HPDC author response

HPDC 2027 does not employ a review rebuttal phase: https://hpdc.sci.utah.edu/2027/calls-cfp.html

If an agent or a colleague has prepared a 500-word response, there is nowhere to send it. Choose the branch that matches the date.

## Before the deadline: answer in the paper

Write the rebuttal you would have wanted, then place each answer. Start from the questions HPDC work draws:

| Question you would have answered later | Where it goes now |
|---|---|
| Was the baseline tuned? | Setup: space, budget, and best settings of both |
| Does it hold beyond your machine? | A second system, or a limitation by name |
| What about interference? | Interleaved runs, and a shared-partition result |
| What if a node fails? | A fault figure, or "we assume no failures" on page 2 |
| How is this different from the closest system? | One row in a table, with its best number |
| Why HPDC? | The relevance part |
| Is the gain from the idea or from engineering? | An ablation with each part removed |
| Why these workloads? | One line each, and why others were left out |

Each question you cannot answer becomes a sentence in limitations. Reviewers forgive a stated limit sooner than a discovered one.

## Between upload and decision

Send nothing. Do not post an explanation in public, and do not revise the arXiv copy, which the call asks you to avoid during review. Problems with the submission itself, such as an error you discovered, go to the PC chairs by email.

## After a rejection: carry the answers forward

Write one page for yourself:

1. Each substantive comment in a line.
2. What changed, with section and figure.
3. What did not, and why.

Venues differ on whether they read such a page. MobiSys, for example, allows an optional summary. Others forbid it. Check before attaching it anywhere, and never quote a confidential review in public.

## Output

```text
[HPDC response] no rebuttal exists
[Stage] before deadline / under review / after decision
[Answers placed in paper] <question -> section>
[Became limitations] <list>
[Carried forward] <comment -> change -> place>
```

## Reverify each cycle

- The sentence about rebuttal in the review process section.

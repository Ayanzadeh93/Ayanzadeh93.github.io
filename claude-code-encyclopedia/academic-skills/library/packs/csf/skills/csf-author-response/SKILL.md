---
name: csf-author-response
description: Use when writing the CSF major revision writeup or the response that must accompany a resubmitted rejected paper, since no rebuttal phase is described. Does not rewrite proofs.
---

# CSF author response

## Where the response lives

No rebuttal window appears on the pages read on 2026-12-07. Your reply to reviewers is a document that travels with a later submission:

| Situation | Document | Mandatory |
|---|---|---|
| Major revision back within two cycles | writeup on how requirements are met | yes |
| Major revision returned later | counts as new; writeup optional | no |
| Rejected, back within 11 months | previous reviews plus explanation | yes, else desk reject |
| Rejected, back after that | either, optional | no |

The CSF resubmission wording speaks of reviews from the last deadline the paper was submitted to; if your previous reviews came from a different venue, the CSF text read does not clearly require them, so ask the chairs.

## Major revision writeup

Open with a half page: what changed in the claims. Then one entry per requirement:

```text
R1 (required): "Handle dynamic corruption or argue why not."
Change: Section 4.3 and Theorem 5 now cover corruption after session start.
What did not work: corruption during key derivation breaks Lemma 6; we state this limit (lines 512-520).
Where: lines 430-505; appendix C.
```

Use line numbers of the revised file. The same reviewers are likely, though not promised, so do not re-argue points they conceded, and do not assume memory of details.

## Worked path from 14 December to 28 January

An invented case: a Fall paper on a type system for constant-time code gets major revision with four requirements. The winter deadline leaves six and a half weeks, part of it over holidays.

| Requirement (invented) | Kind | Estimate | Decision |
|---|---|---|---|
| Cover indirect calls | new proof cases | three weeks | do, start first |
| Compare with the closest checker | experiments | one week | do |
| Justify the leakage model against caches | argument and citation | three days | do |
| Mechanise the soundness proof | large development | months | decline in part: mechanise the core calculus and say so |

Then ask two questions. Can the required items be finished with a week to spare for rewriting into 16 pages? If not, is the following cycle still inside the two-cycle window, and have the chairs confirmed its date? Send the chairs a short note if a requirement is ambiguous; guessing wrong costs the only remaining chance.

Order the work so that the riskiest proof is attempted in the first week. A failed case found on 22 December can still reshape the theorem; found on 20 January it cannot.

## If a requirement is wrong

Show a counterexample or the step that fails, propose the closest thing that is true, and put it in the paper as well. After a major revision the only outcomes are accept, possibly shepherded, or reject. There is no third round, so a refusal needs to be airtight.

## Space shock

The revision must fit 16 pages in total with bibliography and appendix. Decide first what leaves the PDF, then write the new material.

## Explanation for a resubmitted rejection

Different reviewers may be assigned. Write for a person who has not seen the old paper: state the old objection in one sentence, then the fix. Be accurate about what was not fixed; they hold the reviews.

## Tone check

Delete "as we already explained", "the reviewer misunderstood" and any thanks beyond one line. Replace with the location of the clarification.

## Output

```text
[Document] revision writeup / resubmission explanation
[Items] <n addressed>, <n declined with proof>
[Target] cycle <date>, within window: yes / no
[Anonymity] writeup checked
```

## Reverify each cycle

- Revision window, outcome options, the 11 month rule.

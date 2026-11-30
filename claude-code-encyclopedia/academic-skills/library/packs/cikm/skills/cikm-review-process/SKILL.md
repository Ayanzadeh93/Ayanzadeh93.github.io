---
name: cikm-review-process
description: Use when CIKM reviews or a decision arrive. Reads them by community, and by the published sequence of review, discussion, and meta-review with no rebuttal. Does not draft letters.
---

# CIKM review process

Use this on notification day.

Call: https://cikm2026.diag.uniroma1.it/full-research-papers/

## How the decision was reached (2026 schedule)

Bidding and assignment, four weeks of reviews, ten days of discussion among reviewers, ten days of meta-review by a senior member, then about two weeks of chairs' decisions. No stage shows anything to authors before the decision. Referees may not use AI systems to create reviews.

So the meta-review is the best guide: it is the only text written by someone who read all reviews.

## Sort reviewers by community

From vocabulary you can usually tell: "queries per second" and "isolation" (data), "pooling" and "nDCG" (retrieval), "axioms" and "completeness" (knowledge), "ablation" and "loss" (learning).

| If | Then the paper |
|---|---|
| One community likes it, another is indifferent | Lacks a sentence for that one |
| One likes, another rejects on method | Missing a standard baseline or test of theirs |
| All lukewarm | Contribution is not clear, or too many |
| All positive with a low meta-review | Read the meta-review for the deciding flaw |

Do not guess persons.

## Questions per comment

Is it about the **claim** (too large), the **evidence** (a column empty in the three-way check), the **link** (evidence does not bear on the claim), or the **text** (they did not find it)? Claims and text are cheap. Links are expensive. An evidence hole depends on the column: cost is a week, truth is a month of labelling.

## Accepted

Sixteen days. In order: registration by an author, who lists the papers; corresponding author for the fee; visa; title and abstract, which may change to the final ones if an alternative was used; requests; unblinding. See `cikm-camera-ready`.

## Not accepted

Short papers of the same edition closed in June. Candidates with autumn deadlines: ECIR, WSDM's short track, EDBT, the Web Conference, SIGMOD's rolling rounds. Choose the one whose community liked it. Rewrite the first page in its language and drop the sentences meant for the others.

## Concerns about the process

If a review appears generated, belongs to another paper, or a conflict is evident, write to the chairs with the paper number and the passage. Short. It seldom reverses a decision, but it is useful to them.

## Output

```text
[CIKM decision] accept / reject · meta-review: <one line>
[Reviewers] retrieval <n>, data <n>, knowledge <n>, learning <n>
[Comments] claim <n>, evidence <n: column>, link <n>, text <n>
[Deciding flaw] <x>
[Next] camera-ready by <date> / <venue, community that liked it>
```

## Reverify each cycle

- Whether a rebuttal has been added, and the schedule.

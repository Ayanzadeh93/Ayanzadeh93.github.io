---
name: cade-topic-selection
description: Use when deciding whether a deduction result belongs at CADE as a regular or short paper, or fits FSCD, ITP, CAV, SAT or LPAR better. Tests for an inference claim. Does not draft.
---

# CADE topic selection

CADE is the forum for all of automated deduction: logical foundations, theory, applications inside and outside computer science and mathematics, and implementations. CADE-31 runs 22 to 25 August 2027 in Nijmegen, co-located with FSCD.

Call: https://fscd-cade.science.ru.nl/calls/papers-cade

## The inference test

Say in one sentence what a machine can now derive, decide, check or search that it could not, or could not as well. A calculus, a completeness or decidability result, a redundancy criterion, a proof procedure, a heuristic with evidence, an encoding that makes a prover usable for a domain, all pass. A formalisation or verification that uses a prover as it stands needs a lesson about deduction to pass.

## Which category

| You have | Category | Limit before references |
|---|---|---|
| New theory with proofs, or a technique with a full evaluation | Regular paper | 16 pages |
| A system and what it can do | Short: system description | 10 pages |
| What happened when people used a reasoner | Short: user experience or case study | 10 pages |
| A model of a domain for reasoning | Short: domain model | 10 pages |

## Neighbours

| If the weight is on | Consider |
|---|---|
| Rewriting, lambda calculi, type theory | FSCD, in the same week with later deadlines |
| Interactive proof and large formalisations | ITP or CPP |
| Satisfiability engines | SAT |
| Program verification tools at scale | CAV or TACAS |
| Logic and complexity without a mechanisation angle | LICS or CSL |

IJCAR merges CADE with related meetings in some years, so check the series page when planning beyond 2027.

## Short paper is not a small regular paper

A system description answers: what does it do, how is it built where that matters, how does a user run it, how well does it work, and where can I get it. A case study answers: what did we try to prove, what made the reasoner fail, what did we change, and what would we tell the next user. If a draft in the short category spends five of its ten pages on a new calculus, it is a regular paper in disguise and will be judged badly as both.

## Questions to ask the author

- Is the main theorem true on paper today, or still hoped for?
- Which existing reasoner would a user try first, and what happens when they do?
- Can an expert reproduce the key example by hand in ten minutes?

## Output

```text
[CADE fit] strong / possible / elsewhere
[Inference claim] <one sentence>
[Category] regular / short (<kind>)
[Alternative] <venue, reason>
```

## Three borderline cases

**A neural premise selector.** Fits if you measure what the prover can now prove under equal time, on a standard problem library, and say what the selector learned. A ranking metric alone is a machine learning result.

**A decision procedure for a data structure theory.** Strong fit with proofs of soundness, completeness and termination and, ideally, an implementation inside an SMT solver.

**A large mathematical formalisation.** Fits CADE when it produced new automation or exposed a deduction problem. Otherwise ITP reviewers are the better judges.

## Reverify each cycle

- Categories, limits, co-located events.

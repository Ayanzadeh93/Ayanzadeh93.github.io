---
name: cade-writing-style
description: Use when writing CADE prose: a running example, precise calculus presentation, statements before proofs, and claims about tools tied to measurements. Does not format.
---

# CADE writing style

## Lead with an example

On page one or two, give a small formula set where current procedures diverge, loop, or blow up, and show your method's derivation on it. Reuse it through the paper.

## Calculus presentation

- State the logic and signature conventions first.
- Give inference rules as rules, with side conditions under each rule, not in distant prose.
- Name the ordering and selection function and their required properties.
- Say which simplifications and deletions are compatible, and where that is proved.

## Statements

A theorem stands alone: quantify variables, name the fragment, list hypotheses. "Our calculus is complete" is not a theorem. "For every set of first-order clauses without equality that is saturated up to redundancy and does not contain the empty clause, a model exists" is checkable. Adapt to your actual statement.

## Proofs in 16 pages

Give the idea, the induction measure and the one case that is hard. Put routine cases in the appendix. The paper must be convincing without it.

## Empirical claims

"Solves 214 more TPTP problems than the baseline configuration at a 60 s wall-clock limit, and loses 31" is a claim. Always give the losses.

## AI assistance

The call allows AI provided authors review results, and requires substantial use, such as generating text, proofs, code or ideas, to be disclosed following the LIPIcs policy.

## Before and after

Weak: "We present a powerful new calculus that significantly improves reasoning with equality."

Better: "Superposition derives infinitely many clauses from the associativity-like axiom in Figure 1. We add a side condition that blocks these inferences, prove that refutational completeness is kept for ground-convergent presentations, and measure the effect on the unit equality problems."

The names here illustrate the form. Your own sentence needs your own fragment and hypotheses.

## Sixteen pages

A usual split: two pages of introduction and example, two of preliminaries, five of the method, three of proof ideas, three of evaluation, one for related work and conclusion. Preliminaries are the first thing to shrink: cite standard notions and define only what you vary.

## Symbols

One meaning per letter. List the conventions in two lines: which letters are variables, constants, terms, literals, clauses.

## Output

```text
[Running example] <where introduced, reused where>
[Theorems] self-contained: yes/no
[Pages] <n>/16 or <n>/10 before references
[AI disclosure] needed yes/no
```

## Common weaknesses reviewers report

Notation introduced after use; a rule whose side condition is only in the text; "clearly" in front of the one step that is not; a definition that differs between the paper and the appendix; examples that exercise only the easy rules. Search your draft for each.

## Reverify each cycle

- Limits and AI wording.

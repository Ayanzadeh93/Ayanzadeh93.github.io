---
name: aistats-writing-style
description: Use when writing or editing AISTATS prose: assumptions and theorems that stand alone, notation economy, claims matched to evidence, and trimming padded or machine-sounding text. Does not check the template.
---

# AISTATS writing style

## Clarity is a gate here

The 2027 call tells reviewers and area chairs to treat clarity as a first-class criterion. Writing that is unclear, verbose, repetitive, unfocused or padded with generic content, typical of under-edited machine text, makes a paper a candidate for rejection and possibly desk rejection before review. The review form scores presentation from 4 down to 1, where 2 mentions inconsistent or undefined notation.

## The reader you are writing for

Assume a reviewer who knows probability well and your sub-area only roughly. They read the abstract, the first page, the theorem statements and the figures before deciding how hard to read the rest.

## State assumptions as a numbered list

```text
Assumption 1 (sampling). (X_i, Y_i), i <= n, are i.i.d. from P.
Assumption 2 (tails). The noise is sigma-sub-Gaussian given X.
Assumption 3 (design). The population covariance has smallest eigenvalue >= kappa > 0.
```

Then each theorem names the ones it uses. Follow every theorem with two sentences in words: what the rate says and which assumption is the expensive one.

## Notation budget

- Define a symbol where first used and never reuse it.
- Keep a short notation table if more than a dozen symbols recur.
- Do not use the same letter for sample size and number of arms.
- Say whether constants may depend on dimension. Hidden dimension dependence is a classic soundness complaint.

## Editing for padding

| Cut this | Keep this |
|---|---|
| A paragraph on the importance of machine learning | the concrete problem and who has it |
| "Extensive experiments demonstrate superiority" | which quantity improved, on what, by how much |
| Three restatements of the contribution | one list with section pointers |
| Adjectives such as novel, powerful, principled | the property that justifies them |
| Generic future work | the next question you cannot yet answer |

## Rewrite example

Before: "We propose a principled and highly scalable framework that robustly handles distribution shift."

After, with an illustrative bound: "Under covariate shift with density ratio at most B, our weighted estimator has excess risk of order sqrt(B d / n); without the bound on the ratio we give no guarantee."

## Eight pages, one plausible split

Introduction 1.25, setup 1, method 1.5, theory 1.75, experiments 2, discussion 0.5. Theory-heavy papers give experiments one page of simulations that test the predicted rate. Proofs go to the appendix, which has no page limit, with a proof sketch kept in the body.

## The statement about AI

The AI Use Statement is its own section and does not count. Write it plainly and specifically; the call's example names which tasks used tools, which did not, which do not apply, and how the output was checked. Generic reassurance adds nothing.

## Output

```text
[Clarity risks] <sentence or section: problem>
[Assumptions] numbered yes / no, unused <list>
[Undefined or reused symbols] <list>
[Padding to cut] <estimated lines>
[Rewrites] <before -> after>
```

## Reverify each cycle

- Wording of the clarity and AI-writing rule.

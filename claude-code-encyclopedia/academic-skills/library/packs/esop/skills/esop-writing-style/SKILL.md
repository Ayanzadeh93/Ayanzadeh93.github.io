---
name: esop-writing-style
description: Use when writing ESOP prose that joins theory to practice: intuition before definition, hard case shown, honest scope, each by category. Places the data statement. Does not format.
---

# ESOP writing style

Use this after the theorem is stable.

Call: https://etaps.org/2027/conferences/esop/

## Two readers on each page

One proves theorems about languages, one builds them. Each paragraph serves at least one, and each page serves both. After every definition write a sentence for the builder: what a compiler would check. After every example write a sentence for the prover: what it is an instance of.

## Section 2 carries the paper

Give an overview of three or four pages without a single inference rule: the program, what goes wrong, the naive repair and its counterexample, the idea, the idea on the program. A reader who stops there should be able to explain the paper. Rules that follow then confirm what is already understood.

Order inside the overview:

1. Program that one would want to write, verify, or compile.
2. Where the known approach stops, at which line.
3. The natural fix. A second program which breaks it.
4. What has to be tracked in addition.
5. Programs again, accepted and rejected correctly.

## Theorems

State as a displayed sentence in words, then formally. Name what is assumed: termination, adequacy, absence of races, total evaluation order, axioms of the meta-theory. Give the invariant on which the proof rests and **one** hard case in full in the text. Choose the one where the new ingredient is used. Easy cases reassure nobody.

| Vague | Say |
|---|---|
| "a novel modality" | what it permits that □ does not, with the program |
| "step-indexing as usual" | where the index decreases |
| "by standard techniques" | the citation and what had to be adapted |
| "we believe it extends to" | leave out, or give the example you tried |
| "fully mechanized" | in which system, what is assumed, what is not |

## Notation

One table of symbols if there are more than fifteen. Never two meanings for one letter, not even in an appendix. Colour may group, not distinguish. Metavariables by kind, all through.

## Experience report

Critical voice. Frame: goal, choices, what happened with numbers, what the choice cost, recommendation with its condition. "Definitional equality on strings cost us 40% of checking time. We would use an opaque type" is a sentence of this category. "The development is modular" is not.

## Fresh perspective

The content may be known. Therefore cite it generously and early, then show your view, and say exactly what becomes easier: a proof that shrinks, two notions that coincide, an error that students no longer make.

## Data availability statement

Mandatory at all ETAPS conferences, placed directly before the references, not counted in the limit. For review keep it anonymous. Say what exists, where, under which licence, or that there are no data and why.

```text
Data Availability Statement. The mechanization and the benchmark results are submitted as
anonymous supplementary material and will be archived with a DOI.
```

## Output

```text
[ESOP prose] category <x> · overview without rules <pages>
[Breaking program for the naive fix] <x>
[Theorem] words first, assumptions <list>, hard case <x>
[Builder/prover sentences] present after definitions/examples
[Symbols] <n>, one meaning each
[Critical evaluation] <n sentences with cost> / not this category
[Data statement] before references, anonymous
```

## Reverify each cycle

- The wording on the data statement.

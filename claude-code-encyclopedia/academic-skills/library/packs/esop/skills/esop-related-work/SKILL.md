---
name: esop-related-work
description: Use when placing an ESOP paper among calculi, logics, models, and tools, with translations, separating examples, and sister-conference literature. Anonymous. Does not prove.
---

# ESOP related work

Use this for the section and for the sentences in the introduction.

Call: https://etaps.org/2027/conferences/esop/

## Relations, not descriptions

Between formal systems there are few possible relations. State which one holds for each near neighbour and with what support:

| Relation | Support you owe |
|---|---|
| Strictly more expressive | Embedding and a separating example |
| Incomparable | Two separating examples |
| Equivalent, other presentation | Translation both ways |
| Special case of ours | The instantiation |
| Same goal, other assumptions | The assumption and a program where it fails |
| Same technique, other language feature | What had to change in the technique |
| Unknown | Say unknown, with the obstacle |

"Orthogonal" is not in the table. It mostly means unknown.

## Verify each example

A separating example that the other system in fact handles is the most embarrassing error of the genre, and its author may be your reviewer. Run it in their tool, or write the failing derivation and put it into the supplement. If their system has been extended since, compare with the extension.

## Where the neighbours publish

ESOP reviewers read POPL, ICFP, OOPSLA, LICS, FoSSaCS, CSL, CPP, ITP, TOPLAS, JFP, LMCS, and the Iris, separation logic, effects, session types, probabilistic, quantum, and weak-memory literature. Search the sister conferences on purpose: the same construction is called a doctrine at FoSSaCS, a transformer at TACAS, a logic here.

Also old sources. ESOP has been held since 1986. An idea may be in a paper whose notation hides it: write the translation table while reading.

## Own work

Refer to it in the third person, "just as prior work by others", as the joint call says. No acknowledgements that identify you. Violations, and missing conflicts, may lead to desk rejection. For mechanizations on a public framework which your group maintains, cite the framework as anybody would, and do not say "our framework".

## Overlap

Unpublished, not submitted elsewhere, and in particular **not** to another ETAPS conference in parallel. A journal-first paper at TOPLAS and a submission here of the same contribution are a double submission. Workshop abstracts without proceedings are usually fine, but ask the chair.

## For experience reports

Compare with earlier reports: same proof assistant, same size, same problem, and what they advised. Did the advice hold? That is a finding.

## For fresh perspectives

The related work is the material itself. Attribute each ingredient with care, including textbooks and folklore. Claim the view and not its parts.

## References

Open each one. Fix DOI, pages, accents in names. Cite the version you used: conference and journal versions of a system differ in their rules.

## Output

```text
[ESOP related] neighbours <n>: relation stated <n of n>, support <run / derivation / embedding>
[Unknown relations] <n, obstacle>
[Sister literature] searched under <terms>
[Own work] third person, framework wording checked
[Parallel submissions] none in ETAPS, none at TOPLAS
[Ingredients attributed] <fresh perspective only>
[Opened] <n of n>
```

## Reverify each cycle

- Rules on simultaneous submission.

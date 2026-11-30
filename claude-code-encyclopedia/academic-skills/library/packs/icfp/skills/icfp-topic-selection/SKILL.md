---
name: icfp-topic-selection
description: Use when choosing among ICFP paper, Functional Pearl, and Experience Report for functional programming work, or sending it elsewhere. Tests relevance and the category's promise. Does not draft.
---

# ICFP topic selection

Use this before 25 February 2027.

Call: https://icfp27.sigplan.org/track/icfp-2027-icfp-papers

## Is it about functional programming?

Languages that encourage it, in the wide sense: pure or imperative, with objects, concurrency, parallelism. Topics: design, implementation, software development techniques, analysis and transformation, foundations, applications, education. "AI programming" and "interactions with AI" are named in 2027.

A quick test: replace the functional language in the abstract by Java. If nothing is lost, the paper belongs elsewhere. What usually gets lost is equational reasoning, higher-order structure, types that carry meaning, laziness, effects as values, or a community's practice.

## Three promises

| | Paper | Functional Pearl | Experience Report |
|---|---|---|---|
| Says | Here is something new, true, and significant | Look at this | We used it, and this happened |
| Original research | Required | Not required | Not required |
| Judged on | Relevance, correctness, significance, originality, clarity | Concise, instructive, entertaining. As rigorously as papers | Does it illuminate some aspect of use |
| Rejected when | Any of these fails | Readers get bored, material gets complicated, too much special knowledge, inelegant writing | It only says that FP was used, or evidence is missing |
| Pages | 25 | 25 | 12 |
| Mark | | "Functional Pearl" in title or subtitle, and in the form | Title ends with "(Experience Report)" |
| Counted in acceptance rate | Yes | Yes, with papers | Separately |

The pages of a pearl are a limit and not a target. Good ones have twelve.

## Choosing

Write the first paragraph in each voice. The one which you wrote without effort is right. Two special cases from the call:

- An experience with new technical results, or one that refutes cherished beliefs of the community, may be better as a paper.
- If functional programming worked in this case as it has for others, the report summarizes that and discusses how well and in what context.

Unsure: the program chair advises, at icfp27chairs@googlegroups.com. Allow one to two working days.

## Neighbours

POPL for theorems of all languages, PLDI and OOPSLA for implementation and other paradigms, ESOP for foundations in spring. CPP and ITP when the formalization is the work, Haskell Symposium, ML, OCaml, Scheme, TyDe, and PEPM for smaller pieces, JFP for long ones, IFL, TFP for drafts. LICS and FSCD for rewriting and logic, MPC for calculation.

## Limits on people

At most four submissions per author. At least one senior author (PhD in 2022 or earlier) registers as a reserve reviewer unless exempt. Find that person before you start the form.

## Output

```text
[ICFP category] paper / pearl / experience report / elsewhere <venue>
[Lost if in Java] <x>
[First paragraph written easily in] <category>
[Pearl: bored by page] <n, according to reader> / not a pearl
[Reserve reviewer] <senior author> / exempt because <x>
[Per author] <n>/4
```

## Reverify each cycle

- Categories, marks, caps, the definition of senior.

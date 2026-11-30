---
name: esop-experiments
description: Use when choosing evidence for an ESOP paper: proofs and mechanization, case studies by others, performance, usability of a logic, and the critical evaluation of a report. Does not log runs.
---

# ESOP experiments

Use this to decide what would change a sceptic's mind.

Call: https://etaps.org/2027/conferences/esop/

## Papers are judged on

Technical soundness and originality, says the call. Soundness first: it is the one you can do something about. Spend evidence in proportion to risk, so list the riskiest statements before planning.

| Statement | Why it might be wrong | Cheapest attempt to break it |
|---|---|---|
| Type soundness | Interaction of two features | Random programs through an executable semantics |
| Logical relation is compositional | A missing closure | Try the two-hole context |
| Analysis is sound | Transfer function at merge | Differential test against concrete runs |
| Translation preserves meaning | Evaluation order | Enumerate small programs |
| Complexity bound | Hidden copying | Measure on a family built to be bad |
| Decidable | Termination measure | An adversarial input |

Cheap attempts come before mechanization. An executable version of the rules of a few hundred lines finds most errors in a day.

## Mechanization

Print axioms. State the distance: which theorems of the paper are in the development, which are on paper only, what was simplified (binding, concurrency, floating point). Give size, effort in person-months, checking time. If the mechanized statement differs from the printed one, print the mechanized one too.

## Case studies

Choose examples by others that have stopped earlier systems: a lock-free structure, a monad transformer stack, an existing library, a protocol from a standard. Report proof lines per code line, annotations, lemmas needed, time of a person. Include one that did not succeed and where it stopped.

## Implementation

If practice is claimed, test on programs that you did not write. Baseline: the closest tool, current version. For compilers: run time, compile time, size. For checkers: time, annotation burden, false alarms classified. Show the distribution instead of an average, and the program where it is worst.

Performance is not required for every paper. Claiming "efficient" makes it required.

## Critical evaluation, experience reports

| Dimension | Data |
|---|---|
| Cost | Person-months, lines rewritten, time to check |
| Friction | Workarounds counted, features avoided |
| Failure | Goals given up, date and reason |
| Benefit | Bugs found, with severity, versus how else they would be found |
| Transfer | Newcomer's time to first contribution |
| Counterfactual | What the simpler tool would have achieved |

For educational systems: cohort, task, comparison, how assessed, ethics approval, limits of a single course.

## Fresh perspective

Evidence is the reader's understanding. Test it: give a draft to two people who know the subject and two who do not. Ask each to solve one exercise afterwards. If the insight is a shorter proof, print both lengths.

## Output

```text
[ESOP evidence] riskiest statements <n>, attempted to break <n: results>
[Executable rules] <size>, random programs <n>, found <x>
[Mechanized] <theorems>, axioms, distance to paper
[Case studies] by others <n>, unsuccessful <n>
[Tool] programs not ours <n>, worst case shown
[Critical evaluation] dimensions <n of 6> / not this category
```

## Reverify each cycle

- Evaluation criteria in the call.

---
name: ecoop-experiments
description: Use when designing evidence for an ECOOP paper: corpora of real programs, proofs and mechanization, performance, user studies, replications. Does not decide the category.
---

# ECOOP experiments

Use this to choose evidence that fits the promise.

Call: https://2027.ecoop.org/track/ecoop-2027-technical-papers

## Evidence by promise

| Promise | Minimum | Stronger |
|---|---|---|
| Soundness | Proof, with assumptions listed | Mechanized, with axioms printed |
| Expressiveness | Programs by others that now check | Port of a library, every change shown |
| Precision of an analysis | Corpus, false alarms classified by hand | A client that uses the result |
| Speed | Established benchmarks, steady state shown | Programs outside the suite |
| Fewer annotations | Count against the rival on the same code | By a person who did not design it |
| Easier | Task, people, comparison | Follow-up after weeks |
| Old result holds | Different context, planned analysis | Data released |

## Corpora

Write the selection rule before seeing results: where from, which filter, which date, how many dropped and why. Star counts pick famous projects. Say so. Deduplicate: forks and vendored copies inflate numbers. Pin commits. For ecosystems (npm, crates, Maven) say how build failures were treated, because dropping them favours simple programs.

Report per program and not only a total. The interesting one is the outlier: open it, find the cause, and write two sentences.

## Port by diff

When claiming that existing code can be checked, show every change needed: lines added, lines altered, unsafe escapes, features avoided. A library that checks "with minor changes" becomes evidence when the reader sees the changes.

## Proofs

State assumptions next to the theorem. For mechanized proofs list axioms and admitted lemmas with the command that prints them, and the gap between the formal and the implemented language. Say what the mechanization found: an error repaired on the way is a result.

## Performance

Virtual machines warm up, and some never reach a steady state. Plot iterations before choosing a window. Several process invocations, interleaved builds, random order. Report intervals. Compare with the compiler's default flags and the best ones. Give compile time, code size, and memory. Show the programs that become slower.

## People

Approval, recruitment, experience, task, assignment, analysis planned in advance. Report every measure collected. Small numbers can refute "nobody can use it" and cannot support "developers are faster". Students are fine if described as what they are.

## Negative results

Welcome in the experience category. They need the same strength: show that the technique was applied as its authors meant, with enough effort, and where it stopped. Give the reader the data needed to try again.

## Replication

Register the plan. Decide in advance what counts as agreeing. Effect sizes with intervals, and not only the sign of significance. Differences of context listed with the direction in which each would push.

## Output

```text
[ECOOP evidence] promise <x> -> <minimum / stronger>
[Corpus] rule, date, n, dropped <n: why>, deduplicated
[Outliers opened] <n> · [Programs that lose] <list>
[Proof] assumptions, axioms printed, formal/implemented gap
[Performance] warm-up shown, invocations <n>, default and best flags
[People] n, planned analysis / none
[Replication] agreement criterion set on <date>
```

## Reverify each cycle

- Category text for replication and experience.

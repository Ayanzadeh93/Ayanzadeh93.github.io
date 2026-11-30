---
name: uai-related-work
description: Use when placing a UAI paper among AI, statistics, econometrics, and decision theory, citing all directly relevant work and staying anonymous. Compares by assumptions. Does not prove anything.
---

# UAI related work

Use this for the section that reviewers at this venue read with the proof.

Instructions: https://www.auai.org/uai2026/submission_instructions

## Many ancestors

Ideas about uncertainty have been found several times, under other names.

| UAI | Statistics | Econometrics, epidemiology | Control, OR |
|---|---|---|---|
| Back-door adjustment | Standardization | Selection on observables | |
| Belief propagation | Transfer recursion | | Kalman smoothing |
| Off-policy evaluation | Importance sampling | Policy evaluation | |
| Conformal prediction | Tolerance regions | | |
| Bandits | Sequential design | Adaptive trials | Dual control |
| Credal sets | Robust Bayes | Partial identification | Ambiguity |
| Variational inference | EM, mean field | | |

Search all four columns, and before 1995. The older paper often contains your special case with a better proof. Cite it and say what is new: assumption dropped, computation, finite sample, setting.

## Compare by assumptions

| Result | Assumes | Gives | Rate or cost | Computable | Tight |
|---|---|---|---|---|---|

Order the rows by strength of assumption. Your row should sit in a gap. If it sits above another with the same "gives", you improved nothing. If it is incomparable, say in which situations each one is preferable.

For empirical work add: data, metric of uncertainty, tuning, and whether the method was given information others were not.

## Directly relevant

The instructions expect citation of **all publications that are directly relevant**. Concurrent preprints: cite with date, and explain the relation in a sentence. Not citing is the more dangerous choice here, because the community is small.

## Anonymity

Third person for your work. No names in acknowledgements, no grant details. Links to external resources that may reveal authors or affiliation are forbidden, and this covers the supplement too. arXiv versions and workshops without proceedings are not dual submission. A paper under your names with the same title is easy to find, so a different title and abstract help.

## Dual submission

Nothing under review or accepted at a refereed venue with proceedings, nor substantially identical. Found by automatic methods and by people. Information may be shared with other conferences. A journal submission in parallel counts if it is refereed with publication: ask.

## Output

```text
[UAI related] columns searched AI / statistics / econometrics / OR, before 1995: yes/no
[Older form] <paper>: what is new since
[Table] rows <n> ordered by assumptions, our gap <x>
[Concurrent] <preprint, date, relation>
[Anonymous] text, links, supplement
[Dual] none
```

## Reverify each cycle

- Link and dual submission wording.

---
name: gecco-related-work
description: Use when comparing GECCO work with earlier operators and algorithms, especially old results under different names, and verifying every reference. Does not run experiments.
---

# GECCO related work

Evolutionary computation has decades of operators. The most damaging review is "this is a rename of a method from 1990-something".

## Search by behaviour

Search for what the mechanism does, not what you call it: restarts, niching, linkage learning, surrogate screening, adaptive operator selection, archive bounding. Check GECCO, PPSN, FOGA, CEC, the Evolutionary Computation journal, TEVC and TELO, plus operations research journals for metaheuristics.

## Reduce your method

Write your algorithm as a base method plus changes. For each change, name the earliest work you find that did it. What is left is the claim.

| Change | Earliest found | Difference |
|---|---|---|

## Text

Organise by mechanism. State differences in operational terms. Do not dismiss a family because one old implementation was slow.

## Anonymity

Cite your own work in the third person. Self-referential language is listed among things to remove. An arXiv version is permitted as an exception to simultaneous submission, and reviewers will not actively search for it.

## References are checked by consequence

The call says hallucinated or misused references, meaning ones that do not support the statement citing them, may result in summary desk rejection. For each entry:

```bash
command -v curl >/dev/null || { echo "STOP: curl missing"; exit 1; }
grep -oiE 'doi *= *[{"][^}"]+' refs.bib | sed -E 's/.*[{"]//' | while read -r d; do
  c=$(curl -s -o /dev/null -w '%{http_code}' -m 20 "https://doi.org/api/handles/$d"); [ "$c" = 200 ] || echo "CHECK $d ($c)"; done
```

A resolving DOI is not enough. Read the cited work and confirm it says what you say.

## A worked paragraph

"Linkage-learning methods build a model of variable dependence and mix along it [a, b]; they assume the dependence is stable over the run. Adaptive operator selection changes which operator is used from recent success [c] but not which variables move together. We update the grouping during the run from the same success signal."

The letters stand for your references. Each group is named by its assumption.

## Old work is online

Early proceedings of ICGA, FOGA and PPSN and technical reports hold many operators. Search terms of the period differ: "building blocks", "deception", "fitness sharing", "evolution strategies" self-adaptation. A short email to a senior colleague is often faster than a database.

## Metaheuristic families

When comparing with swarm or physics-named methods, compare the update equations. If two reduce to the same equations up to renaming, say that and compare with the older one.

## Output

```text
[Claim after reduction] <x>
[Closest three] <refs, difference>
[References] <n> read, <n> unverified
```

## Reverify each cycle

- Reference and preprint rules.

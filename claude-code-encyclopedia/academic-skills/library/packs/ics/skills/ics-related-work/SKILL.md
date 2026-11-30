---
name: ics-related-work
description: Use when writing ICS related work and references under a rule that forbids omitting or anonymizing your own citations. Compares by mechanism and bound. Does not measure.
---

# ICS related work

Use this for the section and the bibliography.

Call: https://dipsa-qub.github.io/ICS2026-webpage/for-authors/information.html

## Self-citation here is unusual

The author page is explicit: third person, full citation, and do NOT omit or anonymize references. It gives the pattern: earlier authors did X, Y, and Z, and this paper additionally does W. So "[Removed for review]" is wrong at ICS even though other venues accept it.

Exceptions concern your own papers in (1) workshops without archived proceedings, and (2) venues with a policy that they do not preclude longer versions, such as IEEE CAL or arXiv. In those cases the manuscript may ignore the work to preserve anonymity, and the information must be given on the submission form. The co-chairs pass it on only if needed.

Anything published in substantially similar form elsewhere, or with significant overlap under review elsewhere, leads to rejection.

arXiv: allowed. Members are advised not to consider it. You are encouraged to reduce similarity, and not to advertise.

## Compare by bound

For each close method write which limit it attacks and what is left:

| Method | Attacks | Pays with | Limited by | Machine |
|---|---|---|---|---|
| ... | memory bandwidth | extra flops | cache capacity | ... |
| ... | latency | redundancy | storage | ... |
| ... | synchronization | staleness | convergence | ... |

Yours is one row. Two rows with the same first three cells need a sentence on the difference in mechanism. That sentence is the novelty.

## Whose code

Vendor libraries are related work. Give version and settings. Academic code at a commit. If the code is not available, reimplement and validate against a published number, or compare the models rather than the measurements.

Do not compare a 2026 compiler on your code to a 2019 compiler on theirs. Rebuild both.

## Coverage

ICS, SC, IPDPS, PPoPP, PACT, CGO, HPDC, ISCA, MICRO, HPCA, ASPLOS, TOPC, TACO, TPDS, and SIAM venues for algorithms. Two old places matter in this field: papers from the 1980s and 1990s on vector and parallel machines often contain the mechanism. Citing them shows you know where your constant factor comes from.

References are unlimited. Use them for credit, and not as a substitute for comparing.

## Output

```text
[ICS closest] <method: attacks, pays, limited by, machine>
[Novelty sentence] difference in mechanism from <row>
[Own work] full, third person <n> · non-archival on form <n>
[Anonymized references] none (not allowed)
[Rebuilt with same compiler] <n of n>
[Old source checked] <one or more>
```

## Reverify each cycle

- The self-citation rule and the list of exceptions.

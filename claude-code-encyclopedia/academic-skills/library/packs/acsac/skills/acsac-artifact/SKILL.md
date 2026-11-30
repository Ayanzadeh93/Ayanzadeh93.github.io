---
name: acsac-artifact
description: Use when preparing ACSAC artifacts: the optional anonymous link in review, the declared intent, and the evaluation with Available, Functional, and Reproduced badges. Does not alter the paper.
---

# ACSAC artifact

Use this twice.

Official: https://www.acsac.org/2026/submissions/papers/artifacts/

## In review

Declaring intent to submit artifacts is expected of papers whose contributions rely on them, and reviewers see the box. A justified reason goes in the comment box. A link is optional, and reviewers may consider availability and quality. No author information in the repository or content.

## Evaluation, 2026

Ran 17 September to 21 October, beside the camera-ready, for accepted and conditionally accepted papers. Single-blind.

**Registration**: paper title, wanted badges, and a short artifact abstract: kind of content, which parts of the paper it supports, dependencies (OS, CPU, GPU, memory, storage, network, compilers, special hardware), public research infrastructure possible or not, runtime, constraints.

**Submission**: repository or access, documentation with expected output, `metadata.toml` from the artifact metadata tool (https://github.com/jelenamirkovic/artmeta), links to data and images, mapping to claims, scaled-down experiments, what will be public afterwards, access to special resources. Mark "ready for review".

**Badges**

| Badge | Condition |
|---|---|
| Available | Permanent public deposit, preferably with DOI. Mutable storage is fine at first |
| Functional | Documented, complete, exercisable. On other machines, nothing hard-coded |
| Reproduced | Main results within tolerance. Scaled-down versions, if convincingly explained |

Experiments should take at most a day. Code should run on a public research infrastructure when feasible. Paper proofs and physical objects are not accepted. No tracking of evaluators. The whole evaluated artifact is expected to be public by the camera-ready deadline unless agreed otherwise. If what is released is much less and no longer meaningful, badges may be withheld.

## Make it operator-grade

This community runs things. Beyond the badge:

1. Install and **uninstall**.
2. A dry-run mode that changes nothing.
3. What it logs and where.
4. Safe defaults, and failing in a known direction.
5. Configuration with comments.
6. A sample with expected output.

For dangerous content: encrypted, unlinked from scripts, flagged at the top. Tell the committee's chairs.

```bash
sh -n install.sh && grep -nE 'curl .*\| *(ba)?sh|chmod 777|--privileged|sudo ' -r . --include='*.sh' --include='*.md' | head
```

Each hit needs a reason in the README. Evaluators run as root on machines they care for.

## Rehearse

Another person, public infrastructure, a fresh account, from the README only. In August, before notification.

## Years later

The competition honours published artifacts with impact, at least a few years old. Keep a file of reuse: citations, forks, deployments.

## Output

```text
[ACSAC artifact] declared yes / reason · review link anonymous <y/n>
[Badges] available, functional, reproduced: wanted <x>
[Registration data] OS, CPU, GPU, memory, storage, network, runtime: ready
[metadata.toml] made · [Claims map] <n of n>
[One day] scaled-down justified <n>
[Operator-grade] uninstall, dry run, logs, defaults
[Rehearsed] <date, infrastructure, who>
```

## Reverify each cycle

- Dates, metadata tool, badge names, and public release rule.

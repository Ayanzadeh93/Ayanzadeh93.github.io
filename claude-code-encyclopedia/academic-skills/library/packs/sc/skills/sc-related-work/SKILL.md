---
name: sc-related-work
description: Use when positioning an SC contribution against prior HPC systems, algorithms and tools, with comparisons that name machine, scale and version, and anonymous self-citation. Does not search for you.
---

# SC related work

## Organise by what is held fixed

HPC papers are rarely comparable at face value because hardware, problem size and precision differ. A related work section that says "X achieves 70 percent efficiency, we achieve 85" compares nothing. Group prior work by the constraint it assumes:

| Question | Record for each close work |
|---|---|
| What is distributed? | Data, pipeline stages, tasks, none |
| Memory model | Fits in device memory, or streams |
| Accuracy | Exact, mixed precision with refinement, lossy |
| Largest scale shown | Nodes, devices, problem size |
| Code available | Release and version, or no |

The row where your answer differs from everyone is your contribution. If no row differs, the paper is an engineering report and State of the Practice may be the honest home.

## Where reviewers will have read

Look through SC proceedings in the ACM Digital Library and IEEE Xplore, then IPDPS, PPoPP, HPDC, ICS, CLUSTER, and for storage FAST, for networks SIGCOMM and Hot Interconnects, for ML systems MLSys. Vendor libraries move faster than papers: if a current release of a communication or math library already does part of what you propose, a reviewer who uses it daily will say so.

## Baselines hide in documentation

For tuned libraries, the best-known configuration often lives in a README or a release note, not in a paper. Cite the version you ran and the options you set.

## DOIs

The call strongly encourages DOIs for every cited work that has one. Check them rather than letting a tool guess.

```bash
BIB=refs.bib
[ -r "$BIB" ] || { echo "STOP: cannot read $BIB"; exit 1; }
awk 'BEGIN{RS="@"} NR>1 && tolower($0) !~ /doi *=/ {split($0,a,/[,{]/); print "no DOI:", a[2]}' "$BIB"
```

Some web pages, manuals and old technical reports have none. Leave those and do not invent one.

## Your own prior paper

If this extends your workshop paper, the 30 percent rule applies and the old paper must be cited. In the double-anonymous text, cite it as anyone's work and describe the delta factually: "The method of [7] handles a single node; we add the distributed case, a new load balancer and all multi-node experiments."

## Concurrent preprints

A preprint of your own does not make the submission ineligible. Do not point the reviewers to it. A preprint by others that appeared weeks ago should be cited and described briefly, with no claim of priority you cannot support.

## Output

```text
[Distinguishing row] <constraint where only you differ>
[Closest three] <ref, machine, scale, gap>
[Library check] <release that overlaps, or none found>
[Self-citations] third person: yes/no · prior workshop delta <pct>
```

## Reverify each cycle

- DOI and eligibility wording; library releases since the last draft.

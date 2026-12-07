---
name: icsme-related-work
description: Use when positioning an ICSME paper against maintenance and evolution literature, including your own prior work under double-anonymous rules. Does not search for you.
---

# ICSME related work

## What reviewers check

The call lists appropriate comparison with related work as an assessment point and requires every submission to position itself in the literature. In this field the typical complaint is not a missing citation count but a missing comparison: the paper cites the closest technique and then evaluates against something older.

## Build the map by task

Organise related work around the maintenance task, not around methods. For a paper on migrating deprecated API calls:

1. How the problem has been described: studies of deprecation and client reaction.
2. Techniques that rewrite client code: rule mining, example-based transformation, learned models.
3. Tools in practice: what ecosystems already ship, such as codemods or upgrade scripts.
4. The gap your work fills, stated against group 2 or 3 by name.

Industrial tooling belongs in the map. A reviewer who has written a codemod will ask why yours is better.

## Where to look

Search the proceedings of ICSME, SANER, ICPC, MSR, SCAM, ICSE, FSE, ASE and ISSTA, and the journals the ICSME journal-first track lists: Empirical Software Engineering, Journal of Software: Evolution and Process, Journal of Systems and Software, Automated Software Engineering, Science of Computer Programming, and Information and Software Technology. ICSME was called ICSM before 2014, so search both names or older work disappears.

## Citing yourself without being seen

| Situation | Do |
|---|---|
| You extend your published tool | Name the tool as usual and cite it in third person |
| You extend your workshop paper | Cite it openly in third person; choose a title unlike the old one |
| Closely related paper of yours is under review | Ask the track chairs how to refer to it |
| Your dataset from an earlier paper | Cite the paper in third person; do not write "our dataset" |

The double-blind FAQ linked from the call says system names need not be changed and that important references should not be dropped for anonymity. That FAQ is a series resource written for earlier editions, so where it and the 2027 call differ, follow the call.

## Comparison table

A compact table earns its space when there are three or more close techniques:

```text
Work     Input             Handles renames  Evaluated on          Code available
[a]      commit pairs      no               4 Java projects       yes
[b]      docs and history  partly           1 ecosystem           no
this     history and types yes              15 projects, 2 langs  yes
```

Columns must be properties a user cares about. A column that only your work ticks, invented for the table, is noticed.

## Output

```text
[Groups] <3-4 named groups>
[Closest] <paper> - difference <one sentence>
[Compared experimentally] <list> / not comparable because <reason>
[Self-citations] <n>, all third person: yes / fix
```

## Reverify each cycle

- Journal-first venue list and self-citation wording on the call.

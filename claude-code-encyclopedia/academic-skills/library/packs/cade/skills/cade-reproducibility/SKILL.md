---
name: cade-reproducibility
description: Use when recording prover versions, strategies, problem lists, limits and proof outputs so CADE tables can be regenerated. Does not publish.
---

# CADE reproducibility

## Record

```text
tool, commit, build flags, compiler
strategy string or options, exactly as run
problem list file with library release
time and memory limits, wrapper and version
machine, cores used, parallel jobs
per problem: status, time, memory, proof file hash
```

## Determinism

Run a sample twice. Differences usually come from timeouts near the limit, hash ordering, or threads. Fix a seed option if the solver has one, and report how many problems flipped.

## Parallel jobs

Running many jobs on one machine changes times. Pin jobs to cores or state the load. Do not compare numbers from differently loaded runs.

## Proofs of theorems

Keep a version history of statements. If a proof was machine checked, record the proof assistant and library versions and any axioms or `sorry`-like gaps. Say plainly which parts are mechanised.

## One script

`make tables` reads logs and writes the LaTeX tables included by the paper.

## Problem lists, not descriptions

Commit the list of file names actually run. "All unit equality problems" resolves differently across library releases.

## Archived binaries

Keep the exact binary or container image that produced the tables. Rebuilding with a newer compiler can shift which problems finish inside the limit.

## Output

```text
[Logs] complete: yes/no
[Repeat sample] <flips>/<n>
[Mechanised] <which results, gaps>
[Tables] generated: yes/no
```

## Environment capture

```bash
{ date -u; uname -a; for t in gcc clang cmake ocaml; do command -v $t >/dev/null && $t --version | head -1; done; git rev-parse HEAD 2>/dev/null; } > env.txt; wc -l env.txt
```

Store it with each log directory. A table whose environment is unknown should be rerun.

## What a reviewer asks first

The options string. Print the full command for the headline configuration in the paper or the linked README, not "default settings with our technique enabled".

## Reverify each cycle

- Link requirement in the call.

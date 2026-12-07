---
name: sc-reproducibility
description: Use when capturing the environment, job scripts, inputs and run logs behind an SC paper so the AD appendix can be answered truthfully weeks after submission. Does not fill the form.
---

# SC reproducibility

## Why this starts before submission

The AD appendix is mandatory for every submitted paper. It is generated from your answers to a form, and the committee considers the AD/AE material through the stages of paper review. The answers are only as good as what you recorded when the runs happened.

Process: https://sc27.supercomputing.org/program/papers/reproducibility-appendices-badges/

## What the AD asks you to know

Part one lists the contributions that have computational artifacts and maps each artifact to contributions and to the figures or tables it supports. Part two asks, per artifact: relation to contributions, expected results, expected time in minutes split into setup, execution and analysis, hardware, software with versions and URLs, datasets, installation including compiler versions, the task workflow with its parameters and number of repetitions, and how raw results become plots.

Layout: https://sc27.supercomputing.org/program/papers/ad-ae-appendices/

## Capture per job

```bash
# source this inside every batch script
OUT=${OUT:-env}; mkdir -p "$OUT"
j=${SLURM_JOB_ID:-local-$$}
{ date -u; hostname; uname -r
  command -v module >/dev/null 2>&1 && module list 2>&1
  for t in mpicc mpiexec gcc nvcc rocminfo; do command -v $t >/dev/null && { echo "## $t"; $t --version 2>&1 | head -3; }; done
  command -v nvidia-smi >/dev/null && nvidia-smi --query-gpu=name,driver_version --format=csv
  env | grep -E '^(OMP|MPICH|OMPI|UCX|FI_|NCCL|CUDA|ROCR|HSA)' | sort
  git rev-parse HEAD 2>/dev/null; git status --porcelain 2>/dev/null | head
} > "$OUT/env-$j.txt"
echo "wrote $OUT/env-$j.txt"
```

A dirty working tree shows in the last lines. A table whose job came from uncommitted code should be rerun.

## Mapping table, started on day one

```text
figure/table | contribution | script | raw log dir | nodes | walltime | commit
```

Every figure in the paper needs a row. A row with an empty script column is a figure someone drew by hand, and it will not be reproducible by anyone, including you.

## Inputs

State where each matrix, mesh, trace or training set comes from, its size, and its licence. Generated inputs need the generator, its seed and parameters. Data that cannot leave a site should be described as such, with a surrogate that shows the code runs.

## When there is nothing to share

The reproducibility page accepts an AD stating that no artifacts were created or used, with proprietary reasons given as an example, and warns that a thin explanation brings further questions. Say precisely what is closed (the application, the traces, the firmware), why, and what remains checkable.

## Output

```text
[Figures with a mapping row] <n>/<n>
[Env files] <jobs covered>
[Inputs] public <n>, generated <n>, closed <n>
[AD readiness] ready / missing <fields>
```

## Reverify each cycle

- AD parts and fields, and whether the form or template changed.

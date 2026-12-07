---
name: gecco-reproducibility
description: Use when recording seeds, configurations, evaluation counts and versions so GECCO runs can be repeated, with the 2027 code pilot in mind. Does not package.
---

# GECCO reproducibility

A single seed list and a config file separate a result from an anecdote.

## Record per run

```text
run_id, algorithm, version, problem, instance, dim, seed, budget,
parameters, best fitness over evaluations, wall time, machine
```

Log the trajectory, not only the end value. Later questions about targets or smaller budgets are then answered without new runs.

## Randomness

One generator per run, seeded from the run id. Parallel evaluation must not change results through ordering. Test it: run seed 7 twice with different worker counts and compare logs.

## Tables from logs

A script reads logs and writes every table and figure. No number is typed by hand.

## Expensive or external fitness

Record simulator versions. For model-in-the-loop evaluation, store each query and answer, since the model may change.

## The 2027 code pilot

The call says that for papers where code is central, runnable code that could reproduce the main results is expected for review. It would be accessed only by authorised organisers to verify reproducibility, and code style is not inspected. Details were to be communicated later. Check them before the deadline.

## A config that is enough

```
algorithm: grouping_ea
version: <commit>
population: 100
offspring: 100
mutation: {type: bitflip, rate: "1/n"}
crossover: {type: group, prob: 0.9}
budget: 100000
seeds: "0..30"
problems: {suite: <name>, instances: [1,2,3], dims: [20,40,80]}
```

Every default that your library fills in should appear. Defaults change between releases.

## Floating point

Different BLAS builds and compilers can change trajectories of continuous optimizers. State the machine and report that medians were stable on a second one if you checked.

## Archive logs

Keep raw logs with the paper's tag. Analysts later may compare at budgets you never tabulated, and that is a citation.

## Output

```text
[Logs] complete: yes/no
[Same seed twice] identical: yes/no
[Tables] script-generated: yes/no
[Code pilot] applies: yes/no, instructions read <date>
```

## Reverify each cycle

- Code submission instructions.

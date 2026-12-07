---
name: gecco-artifact
description: Use when packaging GECCO code to run for review under the 2027 pilot and to release after acceptance. One command reproduces a main result. Does not promise badges.
---

# GECCO artifact

For 2027 the call announces a pilot: where code is central to the results, runnable code that could reproduce the main results is expected with the submission. Authorised organisers use it only to check reproducibility.

Call: https://gecco-2027.sigevo.org/Call-for-Papers

## Package

```
code/
  README      what it reproduces, command, expected time and output
  env         pinned dependencies or container file
  run_small   one table row with fewer seeds, minutes not days
  run_full    the paper's settings
  data/       instances, or how to obtain them
  expected/   output to compare with
```

## Test it clean

Fresh virtual machine or container, no home directory, follow only the README. Time `run_small`.

## Say what cannot be shared

Proprietary simulators or client data: provide a stand-in problem that exercises the same code path, and state the gap in the paper.

## After acceptance

Release under a licence, archive with a DOI, and update the paper link in the camera-ready. The call page read does not describe artifact badges for GECCO 2027. Check the proceedings instructions before claiming one.

## One-command contract

```
./run_small   ->  writes out/table2_row.csv in <minutes>
./compare out/table2_row.csv expected/table2_row.csv
```

`compare` should accept a stated tolerance for stochastic results and print which cells differ.

## Dependencies

Prefer a container file or a lock file. Vendor small libraries you modified and say what changed. Compiled operators need their build command and compiler version.

## What organisers look for

The pilot as described checks that code runs and can reproduce main results. A clean failure message beats a stack trace: check inputs and exit with a sentence.

## Output

```text
[Code needed] yes/no, why
[Small run] <minutes>, matches expected: yes/no
[Not shareable] <x, stand-in>
[Release plan] licence, archive
```

## Reverify each cycle

- Pilot details and upload route.

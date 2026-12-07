---
name: csf-reproducibility
description: Use when making CSF proofs, models and tool results checkable by others: pinned prover versions, clean builds, run scripts and honest scope notes. Does not host anything.
---

# CSF reproducibility

## What the call provides

Anonymized supplementary material such as proof scripts may be uploaded as a tar ball on the submission site. The pages read on 2026-12-07 do not require it, and do not describe a reproducibility check. Reviewers are not obliged to read it.

## Why do it anyway

A reviewer who doubts one lemma can look. A reviewer who finds the scripts do not build will doubt all of them. Ship something that builds or ship nothing and say proofs are in the appendix.

## Pin the toolchain

Provers change behaviour between releases. Record the exact version, library versions, solver versions behind automation, and the operating system. Prefer a container recipe plus a plain build file.

```bash
{ date -u; uname -sm; for t in coqc rocq isabelle lake tamarin-prover proverif cryptoverif easycrypt z3; do
  command -v $t >/dev/null 2>&1 && { echo "== $t"; $t --version 2>&1 | head -3; }; done; } > VERSIONS.txt
```

Some tools use other flags for their version; check the file by eye and strip any path that names you.

## One command, one answer

```text
make check      # builds all proofs, ends with a summary of admitted statements
make tables     # regenerates the benchmark table from logs
make run        # reruns benchmarks, states expected hours
```

## Correspondence table

| Paper | File | Statement name |
|---|---|---|
| Definition 2 | Model.v | noninterference |
| Theorem 4 | Soundness.v | typing_sound |

This is the most valuable page of the package. A reviewer checks that the formal statement says what the paper says, which no build can do for them. Where the formal version differs, say how.

## Protocol models

Include each model file with the command line used, the oracle or helper script, and the saved output. Note memory needs: some analyses require far more than a laptop.

## Clean-room test

Unpack the tar ball in a fresh container, follow only your readme, time it. Then check for identity: comments with initials, repository metadata, absolute paths, e-mail in headers.

## Keeping a public version

After acceptance deposit the tagged release in a persistent archive and cite it. The pages read set no deadline or obligation for this; it is good practice.

## Output

```text
[Package] builds clean: yes / no, <time>
[Versions] recorded / missing
[Correspondence table] <n> rows
[Identity scan] clean / <hits>
```

## Reverify each cycle

- Supplement format and any new artifact expectation.

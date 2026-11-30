---
name: pets-reproducibility
description: Use when keeping PoPETs experiments repeatable and minimal in personal data, with logs of AI use, seeds, privacy accounting, and consent, through up to four months of revision. Does not release.
---

# PETS reproducibility

Use this from the beginning. A revision is judged on work you will redo months later under the eyes of one editor.

Authors: https://petsymposium.org/authors-2027.php · Artifacts: https://petsymposium.org/artifacts.php

## Keep little, keep it well

A privacy project applies its own principles. List each store with purpose, people it is about, legal basis or consent, who reads it, and a date of deletion. Review the list monthly. Delete on time and note that you did.

| Store | Purpose | About | Basis | Access | Delete |
|---|---|---|---|---|---|

Scripts read pseudonymized copies. The linkage table is stored elsewhere and destroyed first.

## Run directory

```bash
R=runs/$(date -u +%Y%m%dT%H%M%SZ); mkdir -p "$R"
git rev-parse HEAD > "$R/commit" 2>/dev/null || echo "NO GIT" > "$R/commit"
git status --porcelain > "$R/dirty" 2>/dev/null || true
cp config.yml "$R/" 2>/dev/null || echo "LOOK: no config.yml"
{ python3 -V; pip freeze 2>/dev/null; } > "$R/python" 2>&1
{ uname -a; nproc 2>/dev/null; nvidia-smi --query-gpu=name,driver_version --format=csv,noheader 2>/dev/null; } > "$R/machine"
sha256sum data/*.parquet data/*.csv 2>/dev/null > "$R/data.sha256" || true
test -s "$R/dirty" && echo "LOOK: uncommitted changes in this run"
ls "$R"
```

Seeds in the configuration. For cryptographic randomness no seed: store transcripts of test vectors instead, and never reuse a research seed in the released library.

## Accounting

Privacy budget is a result as well. Log every training or query that touched private data, including those abandoned. A table with mechanism, sampling rate, steps, noise, and cumulative ε goes next to the results. Reviewers have asked for tuning runs since they are often missing.

## Attack logs

Adversary's knowledge, training data, hyperparameters tried, time. The strongest configuration is reported, the others in the appendix. If a defence is changed afterwards, all attacks are repeated. Automate that.

## AI use log

Mandatory disclosure, and omission counts as misconduct. A file with date, tool and version, what for (text, code, analysis, figures, references), and who checked how. Write it on the day. Include assistants in editors and the translation tool.

## Studies

Instrument versions, consent text as shown, dates, payments, exclusions with reasons, codebook versions. Withdrawals propagate to derived data: test that your scripts do it.

## Freeze for the editor

Tag at submission, and per draft of the revision. Each criterion of the meta-review has a directory with the runs which answer it.

## Output

```text
[PETS record] stores <n>, deletion dates set, linkage separate
[Runs] committed <n of n>, data hashes
[Budget table] includes tuning <yes>
[Attacks rerun after last change] <date>
[AI log] entries <n>, checked by
[Withdrawals propagate] tested <date>
[Tags] submission, draft <n>
```

## Reverify each cycle

- AI policy and what Open Science asks.

---
name: issta-reproducibility
description: Use when recording tool runs, subjects, triage, model calls, and seeds for an ISSTA study so that a reviewer can check them and a four-week revision can extend them. Does not publish.
---

# ISSTA reproducibility

Use this from the pilot.

Call: https://conf.researchr.org/track/issta-2027/issta-2027-research-papers

## What will be checked

Verifiability and transparency is a criterion for all types, and at least one reviewer checks the provided data. They have an hour. They choose a number in a table and try to reach it. Build the path from the beginning.

## Layout

```text
subjects/   one recipe per subject: url, commit, build command, checksum of the result
tools/      one container per tool, ours and theirs, built from a pinned base
runs/       tool/subject/seed/ : config, start, end, exit, raw output (compressed)
triage/     one line per report: id, verdict, reason, labeller, date
analysis/   scripts; tables/ and figures/ are outputs only
```

A run directory without `exit` is an interrupted run and is not counted. Timeouts have their own code.

```bash
R=runs; test -d "$R" || { echo "STOP: no $R folder"; exit 1; }
echo "run directories: $(find "$R" -mindepth 3 -maxdepth 3 -type d | wc -l | tr -d ' ')"
find "$R" -mindepth 3 -maxdepth 3 -type d | while read -r d; do test -s "$d/exit" || echo "NO EXIT CODE $d"; test -s "$d/config" || echo "NO CONFIG $d"; done | head -20
find "$R" -mindepth 3 -maxdepth 3 -type d | awk -F/ '{print $2" "$3}' | sort | uniq -c | awk '{print $1}' | sort | uniq -c | sed 's/^/groups x repetitions: /'
test -s triage/reports.csv && awk -F, 'NR>1 && $2==""{n++} END{print "untriaged: " n+0}' triage/reports.csv || echo "LOOK: triage/reports.csv missing"
```

The third command shows immediately if one tool has fewer repetitions than another.

## Builds decay

Subjects stop building within months. Store the built artifact (image or binary) with checksum, not merely the recipe. Same for baselines and their dependencies.

## Model calls

Keep each request and response with model identifier, date, parameters, tokens, and cost. Providers retire models: the responses are the only record. The artifact replays them. A rerun with a new model is another experiment.

## Randomness

Seeds per repetition, stored. Where a tool ignores seeds, say so and repeat more.

## Labels

Guideline file with examples and version. Labels before and after discussion. Tool name hidden in the sheet by a script.

## Generator of numbers

Each number in the text is a macro written by a script. A check that fails the build if a macro is missing. It keeps the abstract honest in the revision month.

## Tags

`submission`, `response`, `revision`. In the response you may need a number quickly: the queries are in `analysis/` and parameterized.

## Output

```text
[ISSTA record] runs <n>, without exit <0>, repetitions equal <yes>
[Subjects stored built] <n of n> · [Baselines] containers <n of n>
[Model calls stored] <n>, replay works
[Triage] <n>, untriaged 0, guideline v<x>
[Number to raw path] tried by <who>, minutes <x>
[Tags] submission / response / revision
```

## Reverify each cycle

- What reviewers are asked to verify.

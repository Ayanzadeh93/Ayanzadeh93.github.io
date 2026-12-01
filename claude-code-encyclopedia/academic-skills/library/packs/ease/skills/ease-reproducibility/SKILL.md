---
name: ease-reproducibility
description: Use when organizing protocol, data, scripts, codebooks, and consent for an EASE study under open science policy, so that others can verify without exposing participants. Does not publish.
---

# EASE reproducibility

Use this from the protocol on.

Call: https://conf.researchr.org/track/ease-2027/ease-2027-papers

## What verifiability asks

"Sufficient information to understand how an innovation works, how data was obtained, analyzed, and interpreted, and how the paper supports independent verification or replication". Authors must comply with the SIGSOFT Open Science Policy: share, or explain.

## Structure

```text
01-protocol/    dated versions, registration, deviations.csv
02-instruments/ questionnaire as shown, guide, tasks, consent text, recruitment
03-raw/         restricted, never in the package
04-data/        shareable, with codebook.csv (variable, meaning, unit, values, missing)
05-scripts/     01_clean -> 02_analyze -> 03_tables ; one runner
06-output/      tables and figures, written only by scripts
07-log/         decisions, dates, who; AI use
```

## Codebook before analysis

Each variable: definition, unit, valid values, code for missing, how derived. A check that data agree with it:

```bash
D=04-data/data.csv; C=04-data/codebook.csv; test -s "$D" && test -s "$C" || { echo "STOP: need $D and $C (variable,type,min,max,values,missing)"; exit 1; }
python3 - "$D" "$C" <<'PY'
import csv, sys
rows = list(csv.DictReader(open(sys.argv[1], newline='', encoding='utf-8'))); book = {r['variable']: r for r in csv.DictReader(open(sys.argv[2], newline='', encoding='utf-8'))}
cols = list(rows[0]) if rows else []
print('rows', len(rows), 'variables', len(cols))
for c in cols:
    if c not in book: print('NOT IN CODEBOOK', c); continue
    b, miss, bad = book[c], 0, 0
    for r in rows:
        v = (r[c] or '').strip()
        if v in ('', (b.get('missing') or '').strip()): miss += 1; continue
        try:
            if b.get('min') and float(v) < float(b['min']) or b.get('max') and float(v) > float(b['max']): bad += 1
        except ValueError: bad += 1
        if b.get('values') and v not in [x.strip() for x in b['values'].split('|')]: bad += 1
    print(f'{c}: missing {miss}' + (f', OUT OF RANGE {bad}' if bad else ''))
for v in book:
    if v not in cols: print('IN CODEBOOK, NOT IN DATA', v)
PY
```

## Flow

A script prints: approached, answered, eligible, complete, excluded by reason, analyzed. The numbers in the paper come from there.

## Qualitative trail

Codebook versions with examples and counter-examples, memos dated, decisions log, theme to quote table with pseudonyms. Shareable version with quotes cleared one by one.

## Participants

Pseudonyms by a table kept elsewhere. Small cells suppressed. Free text reviewed by a person. Job title plus company size plus country identifies. Consent covers which sharing? If not, share instruments, scripts, synthetic data, and say it.

## Second analyst

Receives question, data, codebook, and not the script. Compare the main result. It takes a day. Plan time for what it finds.

## Freeze

Tag at submission. The anonymous package is built from the tag by a script that removes names.

## Output

```text
[EASE record] protocol <date>, deviations <n>
[Codebook] variables <n>, out of range <0>, missing explained
[Flow] approached <n> -> analyzed <n>
[Second analyst] <who>, main result same <y/n>
[Shareable] data <all / part / synthetic>, reason
[Package] built from tag <x> by script
```

## Reverify each cycle

- SIGSOFT Open Science Policy.

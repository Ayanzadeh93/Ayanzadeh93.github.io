---
name: www-reproducibility
description: Use when recording the proof, split, or command behind a result for The Web Conference. Marks anything not yet done as planned. Does not invent a number.
---

# The Web Conference reproducibility

Use this to record how a result was produced. Do not use it to choose the venue.

One ledger row for the result in the abstract: data or assumptions, metric or theorem, command or proof location, and what you will not release. Mark anything not done as planned.

## One row, then stop

1. Copy the result named in the abstract. If the abstract names two results, make two rows.
2. Write the assumption, the data, or the machine. "Various benchmarks" is not a row.
3. Point at the section or the command. A row without a location is a guess.
4. Write what you will not release. A blank cell here becomes a false promise later.

## The ledger

One row for the result in the abstract:

| Result | What it depends on | Where it lives | Not released |
|---|---|---|---|
| <theorem or number> | <assumption, data, or machine> | <proof section or command> | <what you will withhold> |

If the row is a plan, write "planned." Do not fill it with a guess so the checklist looks finished.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| A number in the PDF with no ledger row | The result cannot be defended | Add the row or delete the number |
| The venue's checklist or data-availability statement disagrees with the ledger | The submission contradicts itself | Make them match |
| A planned run described as finished | The paper reports work you did not do | Mark it planned or run it |

## Output

```text
[The Web Conference reproducibility] <count>
[Planned, not done] <list or none>
[Checklist or statement] matches / missing / not required>
```

## Reverify each cycle

- Whether a reproducibility checklist or a data-availability statement is mandatory this year.
- What that form counts toward the page limit.

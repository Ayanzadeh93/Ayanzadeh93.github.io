---
name: msr-supplementary
description: Use when sorting MSR material between the page-limited paper and the replication archive, keeping appendices out of the reference pages. Does not build archives.
---

# MSR supplementary

## The page rule settles most of it

Main text of a full paper is at most 10 pages and includes figures, tables and appendices. The two extra pages are for references only. A work-in-progress paper has the same structure at 4 plus 1. Anything that does not fit lives in the archive.

The pages read on 2026-12-07 do not promise that reviewers will open the archive, and give no size limit for it. Write so that the paper stands alone.

## Sorting guide for mining studies

| Material | Paper | Archive |
|---|---|---|
| Sampling rule and funnel counts | yes | exact query text |
| Definitions of every measure | yes | code |
| List of repositories | count and breakdown | full list with hashes |
| Labelling guide | categories and one example each | full guide |
| Model hyperparameters | those that change results | full config |
| Per-project results | distribution figure | table |
| Robustness checks | one sentence each with outcome | full output |
| Interview guide | topics | full questions |

## Do not hide a fragile result

If a conclusion flips under a different threshold, that belongs in the paper under threats, with the numbers. Putting it in the archive only is a form of selective reporting.

## Pointing from the paper

Cite file paths: "`analysis/rq2_sensitivity.csv`". Number robustness checks S1, S2 and use those names in both places.

## Large data

Archive services have per-record limits that change; check the current one. The challenge page, for comparison, says Zenodo accepts up to 50GB per dataset with more on request. If yours is larger, release derived tables plus the collection code and say which step cannot be repeated cheaply.

## Showcase and registered reports

A showcase paper's dataset or tool must be available when the paper is submitted; it is treated as confidential until publication. A registered report's detail goes into the report itself within 6 pages plus references, since the protocol is what is reviewed.

## Inventory check before upload

```bash
D=package
[ -d "$D" ] || { echo "STOP: no $D folder"; exit 1; }
for f in README.md LICENSE; do [ -s "$D/$f" ] || echo "missing $f"; done
find "$D" -name '.git' -o -name '.env' -o -name '*.pem' -o -name '.DS_Store'
grep -rniE 'ghp_[A-Za-z0-9]{20,}|github_pat_|api[_-]?key *=|/Users/|/home/' "$D" | head -20
du -sh "$D"
```

Mining scripts are a classic place to leave a personal access token. Revoke any token that was ever written to a file you share.

## Output

```text
[Paper alone sufficient] yes / no: <gap>
[Archive index] present / missing
[Secrets and paths] clean / <hits>
[Appendix after references] none
```

## Reverify each cycle

- Page wording on appendices and any supplement rules.

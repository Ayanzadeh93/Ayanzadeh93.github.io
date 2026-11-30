---
name: recsys-artifact
description: Use when preparing code and data for RecSys: an anonymous link in the main track, mandatory artifacts in the reproducibility track, or a public resource paper. Does not design the study.
---

# RecSys artifact

Use this after deciding the track. What is optional in one is a condition in another.

Call: https://recsys.acm.org/recsys26/call/

## Three regimes (2026)

| | Main track | Reproducibility and replicability | Resource |
|---|---|---|---|
| Artifact | Encouraged | Required at submission | Required, already public |
| Anonymous | Yes | Yes, paper and artifact | No, names shown |
| Missing | No penalty stated | Desk rejection | Desk rejection |
| Poorly documented or not running | Not read, perhaps | Hurts the outcome | Hurts the outcome |
| Must state | | Installation, hardware tested | Permanent location, access terms |
| Questions in review | | Chairs may email you. Answer fast | Same |

A link that reveals an author, even implicitly, is listed as a ground for desk rejection. The call mentions https://anonymous.4open.science/.

## Anonymous repository check

```bash
D=../recsys-anon; mkdir -p "$D" && git archive HEAD | tar -x -C "$D"
grep -RInEi "$(git log --format='%an|%ae' | tr '|' '\n' | sort -u | grep . | paste -sd'|' -)" "$D" || echo "no author names in files"
grep -RInE '/home/|/Users/|s3://|gs://|jdbc:|wandb\.ai|internal' "$D" || echo "no paths or hosts"
```

The first command takes names and addresses from your own history and searches the export for them. Names with special characters may break the pattern: read what it searched for. Dataset hosts count too: a file on your university's drive identifies it.

## What to include

1. `prepare` from raw file to split, printing the counts of the paper's pipeline table.
2. Configurations for every method in every table.
3. The tuning log.
4. Saved top lists and the metric script.
5. One command per table. One quick path under ten minutes on a laptop.
6. Versions pinned, plus a container for the GPU path.

## Reproducibility papers

Separate what is theirs, what you changed, and what you added. Keep their code at its commit with your patches as files. Report hardware tested. Make part of it run on common machines, which the call strongly encourages.

## Resource papers

It exists before submission. Public site, documentation, permanent deposit (Zenodo and similar), licence, example use, maintenance. If access needs registration, give reviewers a folder. Not described in a peer-reviewed publication before, except briefly.

## Data about people

Interactions identify: five ratings with dates may be enough. Release what consent or terms allow, coarsen time, drop rare items or people, and say what that does to the results.

## Output

```text
[RecSys artifact] track <x> -> optional / required anonymous / required public
[Anonymity] history names searched, hosts checked, opened logged out
[Commands] prepare, per table, quick path <min>
[Hardware tested] <list>
[Logs and lists] included: yes/no
[Their code] commit <x>, patches separate (reproduction)
[Deposit] <identifier> / after acceptance
```

## Reverify each cycle

- Track rules. Two paper classes were removed from the reproducibility track in 2026.

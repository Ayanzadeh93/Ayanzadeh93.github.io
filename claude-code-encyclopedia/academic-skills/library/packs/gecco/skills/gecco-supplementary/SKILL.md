---
name: gecco-supplementary
description: Use when moving proofs, full result tables, videos and parameter lists out of the 8 pages into anonymized GECCO supplementary material. Does not hide core claims there.
---

# GECCO supplementary

The call is explicit: content or appendix beyond the 8-page limit, references excluded, goes in supplementary material, not in the paper.

## Split

| Paper | Supplement |
|---|---|
| Claim, algorithm, protocol | Full per-problem tables |
| Summary table and one or two figures | All convergence plots |
| Statistics method | All p-values and effect sizes |
| Theorem and proof idea | Complete proofs |
| Representative solutions | Videos of evolved behaviour, data |

A reviewer must be able to judge the paper alone.

## Build

Give the supplement a contents list and number items so the paper can point to them: "Table S3". Check every pointer.

## Anonymize all of it

All supplementary material must be anonymized at submission.

```bash
rm -rf x && mkdir x && unzip -q supp.zip -d x
grep -rnIE '/Users/|/home/|C:\\Users|@[a-z0-9.-]+\.(edu|ac\.)' x | head
find x -name .git -o -name .DS_Store -o -name '*.pyc' | head
```

Also open videos and notebooks: author fields and cell outputs often keep names.

## Order of the appendix

1. Parameter and tuning details.
2. Full tables per problem and dimension.
3. All plots.
4. Proofs.
5. Extra instances, negative results included.

## Videos of behaviour

For evolved controllers or designs, show the best, a median and a failure from one run set. Say which seed each is. Showing only the best of thirty runs misleads.

## Do not rely on it

Reviewers decide on the paper. A sentence like "statistics confirm this (Table S4)" needs the headline number in the paper too.

## Output

```text
[Supplement] <items, size>
[Pointers] all resolve: yes/no
[Anonymity] paths, metadata, media: clean
[Paper stands alone] yes/no
```

## Reverify each cycle

- Upload limits and accepted formats on the submission site.

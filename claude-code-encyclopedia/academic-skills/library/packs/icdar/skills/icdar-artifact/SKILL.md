---
name: icdar-artifact
description: Use when releasing an ICDAR dataset, model or competition benchmark: rights, annotation format, IAPR TC10 and TC11 archiving, evaluation server. Does not run artifact review.
---

# ICDAR artifact

## No artifact track for papers

The pages read describe no artifact evaluation or badges for conference papers. There is one concrete community practice, written into the competition call: organisers release data soon after the competition ends, release evaluation scripts, keep a way to score test results automatically, and submit new datasets to IAPR TC10 or TC11 for archiving.

Competition call: https://icdar2027.org/call-for-competitions

The same practice is a sensible model for a dataset paper, though the call does not require it there.

## Rights before release

Documents have owners and subjects.

| Source | Ask |
|---|---|
| Library or archive scans | Does the licence allow redistribution and model training? |
| Web collected PDFs | Per document licence, or distribute links and annotations only |
| Business or medical forms | Consent, anonymisation, legal review; often not releasable |
| Handwriting from volunteers | Written consent covering publication |
| Signatures | Treat as biometric data |

## A usable dataset package

```text
README          what, how many, scripts and languages, licence
images/         original resolution
annotations/    one documented format, with a schema
splits/         file lists, and the grouping rule
guideline.pdf   what annotators were told
eval.py         the metric, with a toy example and expected score
CHANGELOG       corrections, versioned
```

## Validate before shipping

```bash
D=dataset
[ -d "$D/images" ] && [ -d "$D/splits" ] || { echo "STOP: expected $D/images and $D/splits"; exit 1; }
cat "$D"/splits/*.lst | sort | uniq -d | sed 's/^/IN TWO SPLITS: /' | head
cat "$D"/splits/*.lst | while read -r f; do [ -e "$D/images/$f" ] || echo "MISSING: $f"; done | head
```

## Models

A model card should say the scripts and document types seen in training, those it fails on, and the licence inherited from data. State plainly that a recogniser trained on printed modern text should not be trusted on manuscripts, if you have not shown otherwise.

## Evaluation servers

If test labels stay private, say who runs the server and until when. A server that dies after a year freezes the benchmark.

## Errors will be found

Provide a way to report annotation mistakes and release corrected versions with a version number, never silent replacement.

## Generated documents

Synthetic identity documents, cheques or certificates can be misused. Watermark them, leave out security features, and consider access on request.

## Timing

Plan the public release between notification on 15 May and the August conference, and put the link in the camera-ready by 5 June, even if it initially hosts only the README.

## Output

```text
[Artifact] data / model / scripts
[Rights] cleared <how> / not releasable
[Archive] TC10 or TC11 submission planned yes/no
[Scoring] script public / server run by <x> until <date>
```

## Reverify each cycle

- Competition release conditions and archiving committees.

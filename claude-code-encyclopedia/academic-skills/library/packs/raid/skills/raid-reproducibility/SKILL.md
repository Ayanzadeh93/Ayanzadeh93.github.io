---
name: raid-reproducibility
description: Use when ensuring a RAID paper gives enough detail for others to repeat its experiments: environments, versions, sample hashes, collection dates and configurations. Checks completeness. Does not release anything.
---

# RAID reproducibility

## The stated expectation

"We expect submissions to include enough detail to support the reproducibility of experimental results," says the 2026 call, which also strongly encourages public tools and datasets where possible. No separate checklist or data availability section was found on the pages read on 2026-12-07.

Source: https://raid2026.org/call.html

## Detail table to put in the paper or appendix

| Area | Report |
|---|---|
| Targets | Product, version, build, configuration, patch level |
| Samples | Count, source, collection window, hash list available how |
| Network data | Capture point, duration, sampling, anonymisation method |
| Models | Architecture, features, split dates, seeds, training budget |
| Environment | CPU, memory, GPU, OS, hypervisor, isolation |
| Third parties | Service names and access dates, since answers change |

Reviewers need not read appendices, so anything required to believe a headline result sits in the body.

## Malware and unstable targets

Samples stop working when their servers die. Record behaviour at analysis time, keep sandbox images, and note which samples were inert. A hash list lets others fetch the same files from repositories they have access to.

## Hosted models and services

If results depend on a remote API or model, record the identifier and date, keep raw responses, and say what happens if the provider changes it. Cache outputs so the analysis can be rerun even if the service cannot.

## A repeat script

```bash
set -eu
for f in env.lock samples.sha256 configs/main.yaml; do [ -s "$f" ] || { echo "STOP: missing $f"; exit 1; }; done
( cd samples && shasum -a 256 -c ../samples.sha256 --quiet ) || { echo "STOP: sample set differs"; exit 1; }
./run.sh configs/main.yaml out/
diff <(sort out/results.csv) <(sort paper/results.csv) && echo "tables match" || echo "STALE tables in paper"
```

File names are placeholders. Run it from a clean machine or container once before the deadline.

## Randomness

For learned detectors and fuzzers, one run proves little. Report several seeds or trials with spread, and say how many. For fuzzing, give campaign length, number of trials, seed corpus and how crashes were deduplicated into bugs.

## Limits you cannot remove

Private enterprise logs, non-disclosure agreements and unpatched flaws are legitimate. State the reason and give a substitute: a synthetic trace with the same schema, code that runs on public data, or a description precise enough to rebuild.

## Output

```text
[Detail table] complete / gaps: <rows>
[Unshareable] <item, reason, substitute>
[Clean-machine run] done / not done
[Variation reported] runs <n>
```

## Reverify each cycle

- Reproducibility wording, any new mandatory statement.

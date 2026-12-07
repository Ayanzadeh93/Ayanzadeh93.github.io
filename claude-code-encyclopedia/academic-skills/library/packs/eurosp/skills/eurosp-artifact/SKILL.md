---
name: eurosp-artifact
description: Use when packaging exploits, defences, datasets or tools behind a EuroS&P paper for safe review and later open release. Does not assume an artifact evaluation committee or badge.
---

# EuroS&P artifact

## No badge process found

The 2027 pages read on 2026-12-07 describe open science expectations and describe no artifact evaluation, badges or artifact deadline. Do not claim one. If the chairs announce a process later, follow its text.

## Review-time package

Aim for a reviewer who has twenty minutes and will not run unknown binaries on a laptop.

- A container or virtual machine recipe that builds from sources.
- A smoke run under five minutes with expected output pasted in the readme.
- Pre-computed results for the long experiments, with the script that turns them into figures.
- No outbound network needed, or a clear list of what is contacted and why.

## By artifact class

| Class | Care needed |
|---|---|
| Exploit or attack tool | Run only against a bundled vulnerable target |
| Fuzzer or analyser | Seeds, campaign length, deduplication rule for bugs |
| Defence | Build flags, workload, overhead script |
| Traffic or telemetry data | Anonymization method and what it fails to hide |
| Malware corpus | Hashes and sources, never live samples in an open package |
| Study data | Consent scope first |

## Fuzzing evidence

Give trials per target, time per trial, the baseline's identical budget, and the list of found bugs with states. Bug identifiers can reveal who reported them; use your own labels during review.

## After acceptance

1. Choose an open source licence for code and a data licence for data.
2. Archive a tagged release somewhere persistent.
3. Update the Data Availability statement with the real address.
4. Recheck disclosure: is the flaw fixed or is the agreed date reached?
5. Remove credentials and internal hosts.

## Maintenance honesty

State what is supported. "Research prototype, tested on one kernel version, not maintained" prevents misuse and sets expectations.

## Output

```text
[Package] smoke run <minutes>, passes: yes / no
[Network] none / <destinations>
[Hazard] <description> and containment
[Release plan] licence <x>, archive <x>, date <x>
```

## Reverify each cycle

- Any artifact process, and the open science expectation.

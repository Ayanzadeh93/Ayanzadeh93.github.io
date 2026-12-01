---
name: ches-artifact
description: Use when preparing the CHES artifact after acceptance for Available or Functional, including hardware, attacks, and data, for archiving by IACR. Does not change scientific claims.
---

# CHES artifact

Use this from notification. Deadlines: 21 January, 21 April, 21 July 2027 for issues 2, 3, 4.

Guide: https://ches.iacr.org/2027/artifacts.php

## How it differs

Two badges in 2027: **Artifacts Available** and **Artifacts Functional**. The authors do **not** choose. Reviewers look at what was submitted and decide, and may request changes so that it can become Functional. Accepted ones are archived beside the paper and at artifacts.iacr.org.

| Badge | Means |
|---|---|
| Available | Retrievable. No demand on function or correctness. For data, documents, or things impractical to evaluate (custom silicon) |
| Functional | Documented, complete, exercisable, reusable, as the paper leads one to expect |

Single-blind, two or more reviewers, continuous dialogue on HotCRP, aim of six weeks. No tracking. Updates that affect scientific characteristics (such as performance) are documented. You choose whether reviewers may use AI assistance on your artifact.

## Contents required

`LICENSE`. `README` with dependencies and exact versions, paper metadata, build and run, configuration, interpretation of outputs with a map to results, organization of the source. With the submission: title, abstract, authors, contacts, PDF, description, archive if under 20 MB or instructions, and a link with commit.

## By kind

**Software**: source, harness, expected cycle counts on the platform, script from raw to table, a run on a common machine or emulator with a note that cycles mean nothing there.
**Hardware**: RTL with open flow if possible, testbench with vectors, constraints, reports, bitstream for a common board. The site links guidance for hardware.
**Attack**: precise description of the setup with photographs, firmware source and binary, capture scripts, **traces**, and analysis that recovers the key from the stored traces in an hour without any equipment.
**Commercial tools or special equipment**: reviewers confirm that it could plausibly be used by someone who has them. A video helps.
**Data**: open formats, schema, reading script, checksums.

Primary form is source. Containers and images in addition.

```bash
A=artifact; test -d "$A" || { echo "STOP: no $A folder"; exit 1; }
ls "$A"/LICENSE* >/dev/null 2>&1 || echo "MISSING LICENSE"
ls "$A"/README* >/dev/null 2>&1 || echo "MISSING README"
for w in depend version build run output result; do grep -qi "$w" "$A"/README* 2>/dev/null || echo "README says nothing about: $w"; done
grep -RInE '/home/[a-z]|/Users/[A-Za-z]|[A-Z]:\\\\Users' "$A" | head -5 && echo "LOOK: absolute paths"
grep -RIlE 'analytics|gtag\(|google-analytics' "$A" | head -2 && echo "LOOK: tracking"
grep -RIliE 'proprietary|confidential|all rights reserved' "$A" | head -5 && echo "LOOK: may you redistribute these?"
du -sk "$A" | awk '{print ($1>20480)?"over 20 MB: give instructions to obtain it":"under 20 MB"}'
```

## Licence

You permit IACR to distribute under an open-source licence of your choice. Third-party parts need a licence to redistribute: vendor headers, IP cores, and SDKs usually do not have it. Patent rights need not be granted.

## The student of 2032

The site's own picture: a first-year student told to change this artifact to do X. Write the README for that person. Let one try in 2027.

## Harm

Attacks on devices in the field: embargo kept, inputs for a laboratory target only, state said in README.

## Output

```text
[CHES artifact] kind <x>, due <date> · expecting available / functional
[README] complete, map results <n of n>
[Equipment-free path] key from stored traces in <minutes> / n.a.
[Licences] third party cleared <list>, removed <list>
[AI by reviewers] allowed / not
[Student run] <who, stuck at>
[Scientific changes since paper] <none / documented>
```

## Reverify each cycle

- Badges offered and dates.

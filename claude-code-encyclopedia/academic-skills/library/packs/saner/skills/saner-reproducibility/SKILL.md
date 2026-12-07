---
name: saner-reproducibility
description: Use when writing SANER's Data Availability section and preparing extractors, datasets and agent logs for double-anonymous review. Does not handle badge evaluation.
---

# SANER reproducibility

## The policy

SANER 2027 supports open science and encourages disclosure of anonymised, curated data and artifacts. Sharing is not mandatory for submission or acceptance. The research call says authors should include a section named "Data Availability" after the conclusions. The criteria include open science and verifiability: whether there is enough information to check or replicate the claims.

## What the section states

1. Where the artifact is, by anonymous link, and how to access it; or
2. why that is not possible or desirable; and
3. if you do not intend to publish materials after acceptance, why not.

Example, with invented content:

> Data Availability. The fact extractor, the 18 studied snapshots (as commit identifiers) and the labelled dependency sample are in the additional material. The industrial system cannot be shared under our agreement; its size and language profile appear in Table 1.

## Two delivery routes

The instructions prefer the EasyChair additional material field, as a zip or tgz, for small attachments. Larger material can go to anonymised links, with a warning that following them may reveal identity. If anonymising is too hard, you may state that the link will come in the camera-ready; reviewers are asked not to demand full availability at submission. Zenodo and Figshare are suggested as services with DOIs.

## What to save for an analysis paper

| Item | Why |
|---|---|
| Extractor source | Others cannot rebuild facts from the description |
| Parser or grammar version | Results change with the front end |
| Subject identifiers and commit hashes | Histories get rewritten |
| Extracted facts | Lets others skip the slow step |
| Oracle with labeller notes | The part most open to dispute |
| Scripts to tables | Links numbers to data |

For agents also keep prompts, tool definitions, full trajectories, model identifiers and dates.

## Anonymise a code archive

```bash
Z=material.zip
unzip -tq "$Z" >/dev/null 2>&1 || { echo "STOP: cannot read $Z"; exit 1; }
unzip -Z1 "$Z" | grep -E '(^|/)(\.git|\.idea|\.DS_Store|__MACOSX)(/|$)' && echo "remove these"
unzip -p "$Z" | grep -aiEo 'Copyright .{0,60}|@author .{0,40}|[a-z0-9._-]+@[a-z0-9.-]+\.(edu|org|com)' | sort -u | head -20
```

Read each hit; third-party licence headers are legitimate and must stay. Ask a team member who did not build the archive to try to find out who you are, which the instructions recommend.

## Package names

A Java package or namespace built from your university domain unblinds you. Renaming it in a copy is usually mechanical; rebuild afterwards.

## Output

```text
[Section] "Data Availability" after conclusions: yes
[Route] EasyChair upload / anonymous link / camera-ready later
[Included] <>
[Excluded] <item: reason>
[Anonymity probe] done by <>
```

## Reverify each cycle

- Policy wording and upload option.

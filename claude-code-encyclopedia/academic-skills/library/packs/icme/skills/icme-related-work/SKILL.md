---
name: icme-related-work
description: Use when positioning ICME work against prior methods across multimedia, vision, speech, coding and networking within about half a page. Groups by difference. Does not run experiments.
---

# ICME related work

Half a page has to show that you know which community solved which part.

## Search outward, then cut

Look in ICME and ACM Multimedia first, then the neighbour that owns your signal: ICASSP and Interspeech for audio, CVPR and ICCV for vision, DCC and PCS for coding, MMSys and NOSSDAV for streaming, TMM and TCSVT for journal versions. A missing journal version is a common complaint.

## Organise by what differs

Make two or three groups, each defined by an assumption that you break.

- Methods that assume clean, aligned modalities.
- Methods that handle misalignment but only offline.
- Methods that run online but lose quality at low bitrate.

End each group with one clause saying what you do instead. A list of "X did Y" sentences wastes the space.

## Build a private comparison table

| Work | Signal | Supervision | Causal or offline | Code | Same data as ours |
|---|---|---|---|---|---|

It does not go in the paper. It tells you which baselines are mandatory.

## Your own prior papers

Review is double-blind. Cite your earlier work in the third person with full reference. Do not write "our previous system". If an overlapping paper of yours is under review elsewhere, you may not submit significant overlap at all, and anonymized related submissions can be placed in the supplement so reviewers can see the difference.

## Verify every entry

Open each reference and check title, authors, venue and year. Compare the claim you attach to it with its abstract. A wrong citation in a six-page paper is visible.

## A worked paragraph

"Lip-sync scoring methods assume a visible frontal face and fail when the mouth is occluded [a, b]. Audio-only spoofing detectors are robust to occlusion but cannot see a mismatch between speaker identity and face [c, d]. We keep the cross-modal test of the first group and make it conditional on visibility, which neither group does."

Three sentences, two groups, one difference. The letters stand for your references.

## Concurrent work

Preprints appear weekly in this area. Cite a closely related one with its date, state the difference plainly, and do not hide that it exists. If you could not compare because no code is released, say that.

## Journal and challenge versions

Challenge reports often hold the strongest numbers on a dataset. Check the last two editions of any challenge tied to your task and either compare under the same protocol or explain why your setting differs.

## Output

```text
[Groups] <3 lines, each: assumption we break>
[Mandatory baselines] <list with code status>
[Missing communities] <list>
[Self-citations] third person: yes/no
```

## Reverify each cycle

- Dual-submission wording.

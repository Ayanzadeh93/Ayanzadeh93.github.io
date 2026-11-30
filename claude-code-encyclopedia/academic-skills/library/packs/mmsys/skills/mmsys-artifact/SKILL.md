---
name: mmsys-artifact
description: Use when preparing an MMSys dataset, tool, or the release that goes with a research paper. Follows the Open Source Software and Datasets call. Does not write the research claims.
---

# MMSys artifact

Use this for the open source and datasets track, or to release a research paper's material.

Track page: https://2027.acmmmsys.org/open-source-track.html

## What the track asks (2027)

- Up to 6 pages plus references, two columns, `\documentclass[sigconf,review]{acmart}`, single-blind.
- The URL of a public repository with the dataset, source, or container image and installation instructions.
- Software: broad applicability and potential impact, novelty, technical depth.
- Data: soundness of collection, value as a resource.
- Licences that let others use it legally and freely, at least in academic research.
- Accepted papers get ACM artifact review and badging, appear in the proceedings, and are presented or demonstrated.
- Due 11 January 2027, decision 1 February, camera-ready 19 February.

The research track page has no artifact rule of its own.

## The paper is about use

Six pages: why existing ones do not serve, design, one worked use from a clean machine, validation, limits, maintenance. Show a question someone could answer with it that they could not answer before. Include the part that is unpleasant: gaps, biases, noise.

## Dataset

Collection protocol, devices, people, places, dates. Sampling: what was sought and what was obtained. Agreement between annotators. Known errors. Splits with a reason. Baseline numbers. A card for intended and unsuitable uses. Checksums and a mirror. Formats that will open in ten years.

People in media: consent for distribution, faces and voices, minors, bystanders, private rooms seen in 360 degrees, head traces that identify. Withdrawal must work after release: versioned removal.

## Software

Install in one command in a container, and from source on a named system. A sample that runs in five minutes with bundled media you may distribute. Tests. Documented interfaces. Version tag. Codec patents and library licences: a permissive licence on your code does not make a GPL dependency permissive, and some encoder builds may not be redistributed.

## Traces

Network: measured how, clock, resolution, carrier neutralized if needed, replay tool. Player logs: schema. Head traces: frame of reference, rate, content.

## Try it as a stranger

Give the repository to someone with no help. Time them to first picture. Everything they ask belongs in the README. Repeat on a computer without a GPU, and say what does not work there.

## Output

```text
[MMSys artifact] track open source / research release
[Repository] <URL>, public, installs in <min>
[Type] dataset <protocol, consent, card> / software <tests, container> / traces <clock, replay>
[Licences] code <x> · media <x> · models <x> · dependencies compatible: yes/no
[Worked use] new question answered: <one>
[Stranger test] time to first picture <min>, questions <n> fixed
[Maintenance] owner <name>, until <date>
```

## Reverify each cycle

- The track's length, blinding, badges, and dates.

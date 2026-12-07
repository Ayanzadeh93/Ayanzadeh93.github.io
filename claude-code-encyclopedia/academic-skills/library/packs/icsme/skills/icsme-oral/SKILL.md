---
name: icsme-oral
description: Use when preparing the ICSME conference presentation of an accepted paper: structure around a real change, demo safety, timing and questions. Does not make slide files.
---

# ICSME oral

## What is known

At least one author must register and present. The call says presentation details follow acceptance notifications, so the pages read on 2026-12-07 give no slot length, question time, or slide format. Build a talk that can be 10, 15 or 20 minutes by removing whole blocks, and fix the length when the programme appears.

## Spine of a maintenance talk

1. A change that went wrong or took too long. Show the actual diff or trace, reduced.
2. Why existing practice does not catch it.
3. Your idea in one picture.
4. Two results: the headline and the surprising one.
5. Where it fails.
6. What an attendee can do or use.

The audience maintains software or studies people who do. They respond to a concrete artefact far more than to an architecture diagram.

## Questions to rehearse

- Does this hold outside Java, or outside open source?
- What did the developers say when you sent the patches?
- Could a language model do this with a good prompt, and did you try?
- How much does it cost per commit?
- What happens with a monorepo?

Answer in two sentences, then offer to continue at the break. "We did not test that" is a complete answer.

## ROSE Festival

If your artifact receives a badge, the artifact page says awarded artifacts are invited to present at the ROSE Festival, a session on open science. Prepare a separate very short version: what the artifact contains and what others could build on it.

## Demo and timing

Record any demo and keep it ready even if you run it live on a frozen repository. Time it aloud and mark droppable slides.

## Output

```text
[Slot] <min> or unknown
[Opening artefact] <diff / trace / timeline>
[Slides] <n>: <one line each>
[Backup] recording, extra results, threats
[Likely questions] <3 with short answers>
```

## Reverify each cycle

- Slot length, format, remote options, ROSE session.

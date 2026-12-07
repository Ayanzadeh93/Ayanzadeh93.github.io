---
name: icsme-artifact
description: Use when preparing an artifact for ICSME 2027 Artifact Evaluation and its two IEEE badges after acceptance: README, licence, packaging, DOI. Does not cover paper submission.
---

# ICSME artifact

## The track in brief

Authors of accepted papers in ICSME, SCAM and VISSOFT 2027 tracks, journal-first excepted, may submit artifacts. The process is single-anonymous, uses an Artifact Evaluation track in the ICSME EasyChair, and lets authors talk to reviewers through the system or chairs to fix installation and documentation problems. Dates and the submission link were not yet announced on 2026-12-07.

Page: https://conf.researchr.org/track/icsme-2027/icsme-2027-artifact

## Two badges

| Badge | What the page requires |
|---|---|
| Open Research Object | Artifact in a publicly accessible archival repository with a DOI or persistent link, documented at least by a README explaining each file; for this badge the licence must be OSI-compliant open source |
| Research Object Reviewed | Documented, consistent with the paper, complete as far as possible, exercisable, with evidence of verification and validation, organised well enough for reuse |

Both can be awarded together. The page explains that IEEE's Results Reproduced and Results Replicated are not given here, since they need a later study by others.

For Research Object Reviewed alone, a private or password-protected link is accepted. For Open Research Object, personal web pages and temporary drive links do not count.

## Required files

The page asks for Markdown documents in the root folder:

- `README.md`: what the artifact does, where to get it, step-by-step reproduction, an explicit mapping from the paper's claims and results to README steps, a link to the paper, and for code, sections on requirements and installation with a basic usage test and the tested configuration.
- `LICENSE.md`: distribution rights.

## Skeleton

```text
Title: <paper title>
Paper: <preprint link>
## Claims to steps
| Paper item | Command | Output file | Time |
| Table 2    | make rq1 | out/rq1.csv | 12 min |
## Requirements
CPU, RAM, disk, GPU if any, OS, tools with versions
## Installation
commands; what success looks like; tested on <configuration>
## Usage
## Data
## Known limits
```

The times in the example are illustrations.

## Packaging

A tool needs an installation package or procedure; special or non-trivial software must come as a Docker or VirtualBox image. Document-only artifacts can be one zip or tar.gz. Setup within 30 minutes is recommended, not strict, so state the expected time. Do not require proprietary software unless reviewers get access, and for ML models make inference runnable with training optional.

## The submission form content

Title and authors of the paper, then an abstract with: a one-paragraph description, preprint link, artifact link, badges claimed with reasons, reviewer skills needed, and run requirements.

## Self-test before submission

```bash
A=artifact
for f in README.md LICENSE.md; do [ -f "$A/$f" ] || echo "MISSING $f"; done
grep -qiE '^#+ *requirements' "$A/README.md" || echo "no Requirements heading"
grep -qiE '^#+ *install' "$A/README.md" || echo "no Installation heading"
grep -qiE 'table|figure|RQ' "$A/README.md" || echo "no claim-to-step mapping found"
grep -rnE '/Users/|/home/[a-z]+/' "$A" | head
```

## Output

```text
[Badges claimed] open / reviewed / both, why
[README] claims mapped <n of n>
[Archive] DOI <> or private link
[Clean machine] tested on <config>, setup <min>
[Blockers] <>
```

## Reverify each cycle

- Artifact dates, link, badge criteria.

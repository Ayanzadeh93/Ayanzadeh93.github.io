---
name: facct-workflow
description: Use when ordering a FAccT paper from a frozen claim to the upload. Does not write the sections.
---

# FAccT: workflow

Freeze the claim with the topic-selection skill. Then the evidence, related work, the submission audit, the response, and camera-ready.

The claim is about fairness, accountability, or transparency of a computational system, including who is harmed. A leaderboard paper with a fairness number in one table is a weak fit. If people took part, use the study-ethics skill.

Open the current call before acting on a number. If it disagrees with this file, follow the live page.

- https://fatconference.org/2026/authorguide.html
- https://fatconference.org/2026/authorguide.html

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Using another venue's template or a stored cap from the wrong year | Desk reject or a wasted cycle | Rebuild from the call above |
| A claim this venue does not review | Early reject | Move it to CHI or the venue named in the topic test |
| Identity left in a review file the call says must be anonymous | Anonymity failure | Strip names, grants, and identifying URLs |

## Output

```text
[FAccT workflow] ready / blocked / not this stage
[Checked URL] <url or not opened>
[Blocker] <one line or none>
```

## Reverify each cycle

- FAccT 2026 author guide: up to 14 pages in the single-column format, including figures and tables, plus unlimited references. One extra page is allowed only for endmatter statements. Reviewers are not obligated to read appendices. Accepted papers and revisions may use up to 15 content pages, excluding references and endmatter.
- FAccT 2026 has an accept path and a revise path. A revision is not a one-page CVPR rebuttal. The guide says reviewers re-review the revision.
- Confirm whether this year has a separate non-archival or poster track. Non-archival references may use another format.

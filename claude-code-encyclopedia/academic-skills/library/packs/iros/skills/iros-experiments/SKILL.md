---
name: iros-experiments
description: Use when choosing IROS evidence for one robot claim. Covers the platform, the task, the baseline, and whether the run was on a robot or in simulation. Does not fill PaperPlaza.
---

# IROS experiments

Use this to decide what goes in the paper. The command and the seed belong to `iros-reproducibility`. Extra plots belong to `iros-supplementary`.

## The evidence the claim needs

1. The platform: robot model, or simulator name and version.
2. The task, in one sentence a roboticist can rerun.
3. One baseline that does the same task. A comparison against a weaker setup is not a baseline.
4. The metric the abstract quotes, and the failure you already saw.
5. If you claim a real robot, the result is from that robot. A sim number does not become a robot number.

Do not invent a success rate. A number needs a run log.

A 1-minute video can show the motion. It does not replace the table.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| "Real-world" and the log is a simulator | The claim is false | Relabel it |
| No baseline on the same task | The gain is not interpretable | Add one, or narrow the claim to a demonstration |
| The abstract's number is not in a table | Reviewers cannot check it | Put the cell in the paper |
| A video used as the only evidence | The PDF does not stand alone | Add the number, or drop the claim |
| Unrun trials written as results | Fabricated evidence | Mark them planned or delete them |

## Output

```text
[IROS evidence] sufficient / missing
[Platform] <robot or simulator and version>
[Task] <one line>
[Baseline] <name or missing>
[Failure] <one line or missing>
[Video presented as the result] yes/no
```

## Reverify each cycle

- What the call says must be in the 8 pages. References and appendices count in the 2026 snapshot.
- https://2026.ieee-iros.org/contribute/call-for-papers/

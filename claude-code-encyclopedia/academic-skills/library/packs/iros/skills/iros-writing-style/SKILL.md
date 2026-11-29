---
name: iros-writing-style
description: Use when revising IROS prose. Puts the robot, the task, and the result on the first page, and refuses a simulation result written as a field result. Does not check the page count.
---

# IROS writing style

Use this on the sentences. The page count and the 6 MB cap belong to `iros-submission`.

## What the first page has to do

Name the platform and the task. A reader who stops after the introduction should know what changed for that robot. "We propose a novel framework" is not a result.

If the evidence is simulation, say the simulator in the introduction, not in a footnote. If the evidence is a robot, name it. Do not write a field deployment you did not run.

The 2026 call counts references and appendices inside the 8 pages. Extra explanation that does not change the claim comes out. Do not shrink the template.

Call: https://2026.ieee-iros.org/contribute/call-for-papers/

## Failure table

| Finding | Result | Fix |
|---|---|---|
| The robot appears only in the experiments | Reviewers do not know the setting | Move the platform to the first page |
| Simulation written as "real-world" | The result is overclaimed | Name the simulator |
| A related-work tour before the claim | The contribution is late | One paragraph of context, then the claim |
| A number with no table or section | The sentence is not auditable | Point at the table or delete the number |

## Output

```text
[IROS writing] ready / revise
[Platform on page one] <name or missing>
[Setting] robot / simulation / mixed up
[Unsupported numbers] <list or none>
```

## Reverify each cycle

- Whether the page cap still includes references. The 2026 call does.
- The template's heading style. Do not invent a required "contributions" box unless the kit has one.

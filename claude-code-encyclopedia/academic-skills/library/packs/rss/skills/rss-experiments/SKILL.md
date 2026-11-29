---
name: rss-experiments
description: Use when choosing RSS evidence for one falsifiable robotics claim. Covers what would disprove the claim, the comparison, and what a demo paper still has to show. Does not write the PDF.
---

# RSS experiments

Use this to decide the evidence. The command belongs to `rss-reproducibility`.

## The evidence the claim needs

1. The observation that would falsify the claim, and whether you ran it.
2. The platform: robot, or simulator name and version.
3. One comparison that answers the same question.
4. The number or the qualitative result the abstract states.
5. For a demo paper: what the reviewer can experience, and the sentence in the PDF that states what that experience shows.

Do not invent a trial. A single demonstration is a demonstration. Do not call it a statistical result.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| No observation that could falsify the claim | The paper is a demo tour | Write the test, or send it to a systems venue |
| Simulator hidden | The result is overclaimed | Name it |
| A demo website with no result in the PDF | Reviewers are not required to treat the website as the paper | State the result |
| Unrun comparisons written as results | Fabricated evidence | Delete them |

## Output

```text
[RSS evidence] sufficient / missing
[Would falsify it] <one line>
[Platform] <robot or simulator>
[Comparison] <name or missing>
[Demo-only] yes/no
```

## Reverify each cycle

- What a demo submission must include besides the PDF.
- https://roboticsconference.org/information/authorinfo

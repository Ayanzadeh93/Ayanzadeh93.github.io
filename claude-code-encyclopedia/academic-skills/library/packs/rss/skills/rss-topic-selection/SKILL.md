---
name: rss-topic-selection
description: Use when deciding whether a paper belongs at RSS rather than ICRA, IROS, or CoRL. Tests that the claim is a scientific result about robots, not a systems demo with no question. Does not audit the PDF.
---

# RSS topic selection

Use this before a draft exists. The PDF audit is `rss-submission`.

Author page: https://roboticsconference.org/information/authorinfo

RSS is a small robotics meeting. The claim has to be a result someone could be wrong about: a model, a bound, a measured behavior, or a demo that establishes a fact. A long systems paper whose point is "we built it" is usually IROS or ICRA. A learned policy whose point is the learning belongs at CoRL or an ML venue.

## The claim test

Write the sentence a skeptical reader could falsify. If you cannot, it is not ready for RSS.

Demo papers are allowed. The author page says a demo paper can be shorter when the demo is the evidence. The paper still has to state the claim. A website is not a substitute for that sentence.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| The paper is a system tour with no falsifiable sentence | Early reject at RSS | Move it to IROS or ICRA, or write the sentence |
| The same manuscript under review at IROS | Dual submission if both calls forbid it | Pick one |
| A demo with no claim in the PDF | Reviewers have nothing to judge | State the claim. The demo can be shorter, not empty |
| Simulation written as a field result | The claim is false | Label the simulator |

## Output

```text
[RSS topic] submit / move
[Falsifiable claim] <one sentence or missing>
[Kind] paper / demo
[Better venue] RSS or <other>
```

## Reverify each cycle

- Whether this year's RSS still has no page cap. The standing page describes RSS 2025 that way.
- IROS, ICRA, and CoRL dual-submission rules.
- https://roboticsconference.org/information/authorinfo

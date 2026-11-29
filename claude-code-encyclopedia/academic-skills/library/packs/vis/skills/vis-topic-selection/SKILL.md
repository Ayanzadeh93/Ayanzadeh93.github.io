---
name: vis-topic-selection
description: Use when deciding whether a paper belongs at IEEE VIS rather than CHI, EuroVis, or a graphics venue. Tests that the claim is about how a person reads a visual encoding. Does not audit the PDF.
---

# IEEE VIS topic selection

Use this before a draft exists. The PDF audit is `vis-submission`.

Guidelines: https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines

IEEE VIS full papers are about visualization: a visual encoding, a technique, a system for looking at data, or a study of how people read pictures of data. A model with a chart in the appendix is not a VIS paper. A rendering paper whose point is the image, not the reading task, belongs at a graphics venue. A general interface study belongs at CHI.

## The claim test

Write one sentence: a person can do task T better, or differently, because of encoding E. Name the person. If nobody tried the encoding, the paper has to say so.

VIS 2026 full papers are the track these skills cover. Short papers and posters have their own calls. Do not use this skill for those until you have opened them.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| No visual encoding and no reading task | Out of scope. The 2026 page lists out-of-scope papers as a desk-reject reason | Move the paper or rewrite the claim |
| A graphics or vision result with a chart added | The claim is the model, not the visualization | Send it to that venue |
| The same paper under review at EuroVis or CHI | Dual submission if those calls forbid it | Pick one |
| "Users" with no task | Reviewers cannot tell what the picture is for | Name the task |

## Output

```text
[VIS topic] submit / move
[Encoding] <one line or missing>
[Task] <one line or missing>
[People] tried it / nobody did, stated / overclaimed
[Track] full papers / wrong track
```

## Reverify each cycle

- Full, short, and poster deadlines. They differ.
- https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines

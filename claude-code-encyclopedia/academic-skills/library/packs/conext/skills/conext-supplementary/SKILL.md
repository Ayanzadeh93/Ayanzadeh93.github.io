---
name: conext-supplementary
description: Use when dividing a CoNEXT paper between counted pages and appendix. Applies the long and short limits, the artifact summary, and AI disclosure that live in the appendix. Does not write them.
---

# CoNEXT supplementary

Use this when you are over the limit or tempted to move things.

Call: https://conferences.sigcomm.org/co-next/2027/#!/cfp

## Allowance

| | Body | Appendix | References |
|---|---|---|---|
| Long | 16 | up to 4 | unlimited |
| Short | 10 | up to 2 | unlimited |
| After review | up to 2 more, if given | | |

Single column, 10pt, ACM small. A page of `acmsmall` holds less than a two-column page, so a paper moved from a two-column venue does not convert page for page. Pour it into the template early and measure.

## Two things the appendix must carry

1. The **artifact summary**, if you plan to release anything: what it is and how it will be available. This becomes a commitment that is checked.
2. The **AI disclosure**, if more than phrases were generated: what, with which tools and versions.

Reserve about a third of a page for them before filling the rest. In a short paper that is a sixth of the appendix.

The ethics statement may be a statement or a subsection. The call does not place it in the appendix. Put it where every reviewer will see it, in the body.

## What may move

Proof details, parameter tables, extra traces of a conclusion already shown, questionnaire text, and packet formats. Each needs a pointer from the body which states the result: "The same holds for the other three carriers (Appendix B), within 4%."

## What may not

The control that makes the main experiment believable. Deployment answers. The losing case. Competition with standard flows. If moving it makes a reviewer say "but did you", it belongs in the body.

## Shortening a long paper honestly

1. Delete the tutorial on the protocol.
2. Merge design and implementation where they say the same.
3. Replace four CDFs with one, plus a table of medians and tails.
4. Drop the simulation if the testbed shows it, or the reverse.
5. Consider the short form. A 16-page paper cut to 10 is often better. A 10-page paper stretched to 16 never is.

## The extra two pages

They are given in response to review, not requested. Do not design around them.

## Output

```text
[CoNEXT space] type <long/short> · body <n>/<16 or 10> · appendix <n>/<4 or 2>
[Reserved] artifact summary <lines> · AI disclosure <lines>
[Moved] <item -> pointer sentence>
[Kept] control, deployment, losing case, competition, ethics
[Fits after template check] yes/no
```

## Reverify each cycle

- Limits for both types and which statements go in the appendix.

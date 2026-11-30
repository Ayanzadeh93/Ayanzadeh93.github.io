---
name: cidr-author-response
description: Use when someone wants to answer CIDR reviews. No rebuttal exists, so objections are answered in the paper before August, in the final version, or in the room. Does not message reviewers.
---

# CIDR author response

The CIDR 2027 call has submission, notification, and camera-ready, and no author response: https://www.cidrdb.org/cidr2027/cfp.html

An argument meant to provoke will get objections. There are three places to answer, and an inbox is not one of them.

## Before: inside the six pages

Write the hostile review yourself, in August's first days. Two hundred words, as if by the person who built what you criticize. Then choose the strongest of its points and give it a paragraph in the paper: their claim in their words, what is right in it, why you still think otherwise, what would settle it.

Papers with this paragraph are argued about. Papers without it are dismissed.

```text
Objection. "Separating these layers costs a network round trip on every lookup."
True: on our prototype the p50 rises from 90 to 210 microseconds (measured).
But the layer is read 40 times less often once caching is above it (measured, Fig. 2),
and it removes the only component that must be upgraded in lockstep (experience, Sec. 4).
If lookups cannot be cached, we are wrong, and the design should not be used.
```

Numbers are illustrations. Structure is what to copy: concede, weigh, bound.

## After acceptance: the final version

There is no page limit. Add the reviewers' objections that were better than yours, and thank them as anonymous reviewers. Do not name guesses. If a review changed your mind, say what you changed. Expanding the objections is usually a better use of unlimited pages than adding benchmarks.

## In the room

Single track, limited attendance, long evenings. People who wrote the reviews may be at the table. Prepare one-sentence answers to the five objections, and one sentence for when you do not know: "What would convince you?" It is not a trick: write down what they say.

## Messages to the chairs

Legitimate: an error in your paper, a factual problem in the process, who can present, registration trouble, a co-author discovered on two submissions. Short and factual. Not: scores.

## If rejected

Give the hostile review and the real ones to a friend who did not write the paper, and ask which is stronger. If yours was weaker, the idea was better defended against your fears than against the world. That is worth knowing before building it.

## Output

```text
[CIDR response] rebuttal: none
[Hostile review] written, strongest point answered on p. <n>: concede, weigh, bound
[Final version] objections added <n>, mind changed on <x>
[Five answers] one sentence each
[Chairs] no message / <factual reason>
```

## Reverify each cycle

- That no response phase was added.

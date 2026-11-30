---
name: hpdc-writing-style
description: Use when drafting or revising HPDC prose, above all the first two pages that may be read alone. Builds the six-part introduction and the relevance item. Does not run the format checks.
---

# HPDC writing style

Use this on words. The title, abstract, and the whole introduction must fit in the first two pages, and a first-phase reader may see nothing else.

Call: https://hpdc.sci.utah.edu/2027/calls-cfp.html

## Budget for two pages

Title and paper-type line, abstract, and six short parts. A budget that fits a two-column page: abstract 180 words, then about 220, 220, 300, 180, 120, and 180 words for the parts below. Put no figure there unless it replaces a paragraph.

## The six parts

The call suggests this order as headings and says other formats are not penalized. Relevance is the exception: the scope section says authors must make that case in the introduction.

1. **Motivation.** Objective, then a measurement. "Checkpointing takes 23% of wall time on our 512-node jobs" is motivation. "Checkpointing is increasingly important" is not.
2. **Limitation of state of the art.** Two or three recent works, each with the assumption that fails for your case. Keep the full comparison for related work.
3. **Key insights and contributions.** The observation that makes your design possible comes before the design. Then list contributions, with the main empirical result against the best prior number.
4. **Experimental methodology and artifact availability.** Machine, node counts, workloads, and why these are the accepted way to test this. One line on whether the artifact will be available on acceptance.
5. **Limitations of the proposed approach.** Name the assumptions your conclusions depend on. A reader with no rebuttal to wait for will look for these. Better that they find yours than invent worse ones.
6. **Relevance to HPDC Community.** Which applications or systems change, and what a center or developer would do differently. Avoid repeating the motivation.

## Relevance, before and after

Weak: "This work is relevant to HPDC because it improves the performance of distributed training."

Stronger: "Sites that mix training and simulation jobs reserve a partition for each. Our scheduler removes the split on two production clusters without raising the 99th percentile wait for either class, so a site can drop the reservation."

The second names who acts, what they stop doing, and the cost that was checked.

## Sentences that cause trouble here

| You wrote | Reviewer thinks | Write |
|---|---|---|
| "up to 3.2x faster" | Once, somewhere | Median and range, over named runs |
| "scales linearly" | To what | The largest count, and the efficiency there |
| "negligible overhead" | Unmeasured | The number, with load |
| "will be addressed in the final version" | There is no exchange | Do it or state the limit |
| "our cluster at ..." | Identity | An anonymous name plus its properties |

## Text from a model

Generative tools are allowed and must be disclosed under ACM policy. HPDC recommends them for readability only, not for technical content, and holds you responsible for what they wrote.

## Output

```text
[HPDC first two pages] fits / over by <lines>
[Six parts] motivation, limits, insight, method, limitations, relevance: <present or missing>
[Relevance names an actor and a change] yes/no
[Main result] <number, scale, baseline>
[Rewritten] <old> -> <new>
[AI use] disclosed where: <place>
```

## Reverify each cycle

- The two-page rule and the suggested headings.
- Whether the relevance item is still required.
- The AI paragraph.

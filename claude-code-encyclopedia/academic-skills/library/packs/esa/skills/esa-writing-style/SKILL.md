---
name: esa-writing-style
description: Use when writing ESA prose within the 500-line limit: abstract, introduction that shows merits and key ideas, theorem statements, experimental narrative or simplified proofs per track. Gives patterns. Does not count lines.
---

# ESA writing style

## What the main part has to do

Appendices of accepted ESA papers are not published, and the committee reads them only at its discretion. The 2026 call asks the main part to contain a clear technical presentation of the merits: why the paper matters relative to prior work, and the key technical and conceptual ideas behind the main claims. Write so that the 500 lines are a complete argument for acceptance.

Call: https://algo-conference.org/2026/esa/

## Opening paragraphs

First paragraph: the problem in plain words with one concrete setting. Second: what was known, with numbers. Third: what you prove or build. Reach your own result within the first 60 lines.

**Invented Track A opening.** "Given a stream of edge insertions, we maintain a maximal independent set. The best deterministic update time is O(m^(2/3)). We give a deterministic algorithm with amortized O(m^(1/2)) update time."

**Invented Track E opening.** "Static maps from integers to values dominate the query time of several genome tools. We describe a layout that answers a query with one cache miss in the common case and measure it against three libraries on four key sets."

**Invented Track S opening.** "The greedy spanner's size bound is usually proved through a weight-charging argument. We give a counting proof using only the girth property."

## Line-efficient writing

Every line is counted, including abstract, pseudocode, tables and captions. So:

- Say each contribution once in full; the abstract summarises it, the conclusion does not repeat it.
- Replace a roadmap paragraph with informative section titles.
- Short last lines of paragraphs cost a whole line; tighten the sentence.
- Pseudocode of 30 lines costs 30 lines. Keep only what the analysis refers to.
- Captions should state the takeaway in one or two lines.

Do not move text into graphics to dodge the counter. The call says the real text content, as judged by the committee, replaces the automatic count when in doubt.

## Style by track

| Track | Lead with | Avoid |
|---|---|---|
| A | Informal theorem, then the obstacle | Preliminaries before the reader knows the goal |
| E | The question the experiments answer | Tables without a sentence of conclusion |
| S | The old difficulty, then why it vanishes | Disparaging the earlier authors |

## Theorem hygiene

State model (word RAM, comparison, external memory with block size B), amortized or worst case, expected or high probability, and adversary type for dynamic and online results. An unspecified adversary is the most common ambiguity in dynamic randomized bounds.

## Overview before detail

Put a half page that walks the idea on a small instance. Name the invariant. A reader who only reads this should be able to explain the algorithm on a whiteboard.

## Revision pass

1. Underline every claim in the introduction; find the line that supports it.
2. Delete each "novel", "efficient" and "simple" that is not backed by a number or comparison. In Track S, "simple" must be shown.
3. Check that every symbol in a theorem is defined before it.

## Output

```text
[Opening] result reached by line <n>
[Main part self-contained] yes/no (<missing idea>)
[Model and adversary] stated: yes/no
[Cuttable lines] <where, how many>
```

## Reverify each cycle

- Line limit, what counts, what the main part must contain.

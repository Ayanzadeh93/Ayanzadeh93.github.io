---
name: approx-random-related-work
description: Use when writing the comparison with prior bounds that APPROX/RANDOM requires inside the first ten pages, citing your own work in the third person, and handling concurrent or published overlap. Does not perform the search.
---

# APPROX/RANDOM related work

## It must be in the front

The call names a clear comparison with related work among the things the first ten pages should contain. A related-work section placed at page 30 does not satisfy it.

Call: https://randomconference.com/wp-content/uploads/2026/04/approx_random_2026_cfp.pdf

## Compare on the right axes

| Area | Axes a reader expects |
|---|---|
| Approximation | ratio, running time, deterministic or not, integrality gap, hardness and its assumption |
| Streaming | passes, space, arrival order, insertion-only or turnstile |
| Property testing | queries, sample access model, tolerance, error sidedness |
| Pseudorandomness | seed length, error, class fooled, explicitness |
| Markov chains | mixing bound, parameter regime, degree condition |
| Codes | rate, distance, alphabet, query or list size |

An invented table for a mixing result:

| Work | Regime | Mixing time |
|---|---|---|
| Earlier A | maximum degree D, q > 2D | O(n log n) |
| Earlier B | q > 1.85 D | O(n^2) |
| This paper | q > 1.85 D | O(n log n) |

Follow it with the reason B's method loses a factor of n and how you avoid it.

## Hardness side

An algorithm paper should say what is known to be impossible, and under what assumption: NP-hardness, Unique Games, Small Set Expansion, an ETH variant. If nothing is known, say that the gap is open in both directions.

## Self-citation under double-blind

The call asks authors to refer to their own work in the third person, and also says important references should not be omitted or anonymized.

| Good | Bad |
|---|---|
| "Rao and Chen [12] gave the first such sampler; we shorten its seed." | "We previously gave the first such sampler [12]." |
| "The decomposition of [12] is our starting point." | "[12] Reference withheld for blind review." |

Names and e-mail addresses must not appear in the body either, including in a footnote about discussions.

## Overlap rules

Work already published in a conference proceedings or journal, or to be published before the end of the conference, is not considered. Simultaneous submission of the same or an overlapping paper to another conference with published proceedings is not allowed. The 2026 wording does not forbid preprints; authors are encouraged to post drafts online.

## Concurrent work

Search arXiv and ECCC in the final week. If someone has overlapping results, say what each side proves, whether methods differ, and that the work was concurrent if it was. Avoid claiming you were first.

## Build the entry list carefully

Open every paper you cite and check the theorem number you quote. Merged versions and journal versions often change constants. The publisher's generative AI statement, which APPROX/RANDOM says it follows, does not permit generated references.

Policy: https://drops.dagstuhl.de/docs/gen-ai

## Output

```text
[Comparison inside ten pages] yes/no
[Closest result] <ref, bound> [Ours] <bound>
[Lower bound or hardness] <statement>
[Third person] yes/no
[Overlap] none / <item to raise with chairs>
```

## Reverify each cycle

- Prior publication, simultaneous submission and self-reference wording.

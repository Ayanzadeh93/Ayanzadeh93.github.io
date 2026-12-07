---
name: esa-camera-ready
description: Use when preparing the accepted ESA paper for LIPIcs: reviewer changes, line budget, metadata, public full version replacing the appendix, AI disclosure and registration. Gives a checklist. Does not know the chairs' final deadline.
---

# ESA camera-ready

## What is known

ESA 2026 proceedings were announced for LIPIcs, and appendices of accepted papers are not published. The call page read states no camera-ready date, final line limit or copyright form. Take these from the acceptance message and do not assume the final limit equals the submission limit.

Sources: https://algo-conference.org/2026/esa/ · https://submission.dagstuhl.de/documentation/authors

## First steps after 'accept'

1. Read the chairs' instructions fully; note date, limit, class.
2. Register the presenter. At ALGO 2026 a fee was required per accepted paper, one fee covered at most one paper, and ESA participants needed EATCS membership.
3. Post the full version.

Source: https://algo-conference.org/2026/registration/

## The class may change

The submission used socg-lipics-v2021 for its line counting. Publication uses LIPIcs. Check which class the final upload expects, and rebuild early: a different class setup can move floats and change line breaks.

## Replacing the appendix

Because it will not be printed:

| In the submission | In the final paper |
|---|---|
| "Proof in Appendix B" | "Proof in the full version [n]" |
| Full tables in appendix | Aggregates in body, full set in full version or archive |
| Definitions only in appendix | Move into the body |

```bash
grep -nE 'Appendix|appendix|\\ref\{app:' *.tex | grep -v '^%' || echo "no pointers to a missing appendix"
grep -nE 'TODO|FIXME|\\todo' *.tex || echo "no leftovers"
```

## LIPIcs metadata

Fill subject classification codes, keywords, running heads, ORCID identifiers, funding and acknowledgements, the related version field (your full version) and supplementary material (your archived code). Check that the author list and order match what all authors agreed.

## Reviewer changes

Correctness remarks first, then missing comparisons, then clarity. Do not add new unreviewed theorems; if you have strengthened a result since submission, mention it as being in the full version and label it, or ask the chairs.

## Experiments in the final version

If you rerun for the camera-ready, rerun all compared methods, not only yours, and update every number in text and abstract. Mixed old and new measurements are a quiet error that readers do find.

## AI disclosure

The Dagstuhl statement asks for substantive generative AI use to be disclosed in a suitable place, such as the acknowledgments or before the references, with type, purpose and human oversight. Minor grammar help needs none. AI tools cannot be authors.

Source: https://drops.dagstuhl.de/docs/gen-ai

## Final read

One author reads the produced PDF end to end, including reference list entries: broken diacritics, lowercased acronyms in titles, arXiv entries now published.

## Output

```text
[Final] due <from chairs> limit <from chairs> class <x>
[Appendix pointers] replaced: yes/no
[Full version] <identifier>
[Metadata] complete: yes/no
[Registration] done, presenter <name>
```

## Reverify each cycle

- Chairs' final instructions, class, registration terms.

---
name: esa-related-work
description: Use when positioning an ESA paper against previous bounds, competing implementations or earlier proofs, with single-blind self-citation and dual-submission limits. Gives comparison formats. Does not search for you.
---

# ESA related work

## Single-blind changes the tone

ESA 2026 submissions are not anonymous. Cite your own earlier work directly and say what is new relative to it. Reviewers will know the lineage, so a vague account of the increment hurts more than it would under anonymity.

Call: https://algo-conference.org/2026/esa/

## Track A: the bounds table

Invented illustration:

| Reference | Update time | Guarantee | Adversary |
|---|---|---|---|
| Prior 1 | O(n) | deterministic | any |
| Prior 2 | polylog n expected | randomized | oblivious |
| This paper | O(n^0.5) | deterministic | any |

State the columns where you are worse. A reviewer will find them, and a sentence like "Prior 2 is faster but needs an oblivious adversary" shows control.

## Track E: the competitor list

For each competing implementation record: paper, code location, version or commit, language, and whether the authors' parameters were used. If a known method is missing, give the reason: no code, does not handle your input size, solves a variant. "We could not make it compile" should include what you tried.

## Track S: the proof lineage

Trace the result: first proof, later simplifications, textbook treatment, any lecture notes in common use. Simplicity claims fail most often because a similar short argument already circulates in course notes. Search for it, ask a senior colleague, and cite what you find. Then say precisely what your version removes.

## Prior publication and parallel submission

The 2026 call says results already published or scheduled in another conference proceedings or journal should not be submitted, and that simultaneous submission to other conferences with proceedings, journals or several ESA tracks is not permitted. For Track S the call explicitly accepts that the *result* may be known; your *presentation* still has to be new.

| Situation | Judgment |
|---|---|
| arXiv preprint of this paper | Normally fine; the call does not mention preprints as publication |
| Workshop abstract without proceedings | Usually fine; mention it |
| Conference version exists, you add experiments | Not suitable as the same result; ask the chairs |
| New proof of your own published theorem | Track S candidate; say so openly |

## Concurrent work

Check arXiv in the final week. Report overlaps with date and difference. Do not bury a stronger concurrent bound in a footnote.

## Keep it short

Related work is counted in the 500 lines; references are not. Cite densely, narrate only the three or four results the reader needs to judge yours. A table plus ten lines usually suffices.

## Citation checks

- Does the cited theorem really say that, in the version you cite?
- Are model assumptions of the old bound the same as yours?
- Is each reference opened and read by an author? The LIPIcs publisher's generative AI statement does not permit generating references.

Policy: https://drops.dagstuhl.de/docs/gen-ai

## Output

```text
[Closest prior] <ref, statement>
[Our difference] <one sentence> [Where we are worse] <one sentence>
[Competitors or earlier proofs] <list>
[Overlap with own work] <ref, increment>
[Parallel submissions] none / problem
```

## Reverify each cycle

- Anonymity mode and the prior publication wording.

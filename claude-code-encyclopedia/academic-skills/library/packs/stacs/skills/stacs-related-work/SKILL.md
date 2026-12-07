---
name: stacs-related-work
description: Use when positioning a STACS result against prior bounds, concurrent arXiv work and your own earlier papers under lightweight double-blind review. Gives comparison tables and citation wording. Does not run the literature search for you.
---

# STACS related work

## Compare statements, not topics

Theory reviewers want to see the previous theorem next to yours. A table does this in less space than prose. Invented illustration:

| Source | Graph class | Time | Randomness |
|---|---|---|---|
| Earlier paper A | planar | O(n^2) | deterministic |
| Earlier paper B | bounded genus | O(n^1.8) | Monte Carlo |
| This paper | planar | O(n^1.5) | deterministic |

Then explain in prose what the table cannot: whether B's method could give your bound with care, and why not.

## Four comparisons every result needs

1. **Upper and lower bound together.** If you improve an algorithm, say what the best lower bound is and how far apart they remain.
2. **Same problem under other models.** Streaming, dynamic or distributed versions often have techniques a reviewer expects you to know.
3. **The technique's origin.** Cite the paper that introduced the sparsifier, the pumping argument or the algebraic method you adapt, and state your change.
4. **Folklore.** If part of your result is known informally, say so and cite the nearest written form.

## Anonymity and citations

STACS 2027 states that submissions should not reveal author identity in any way, and also that important references should not be omitted or anonymized. Both hold at once if you cite yourself in the third person.

| Write | Avoid |
|---|---|
| "Nowak and Li [4] showed O(n^2); we improve this." | "In our earlier work [4] we showed O(n^2)." |
| "The framework of [4] extends as follows." | "We reuse our framework." |
| Full reference entry with names | "[4] Anonymous. Removed for review." |

If your submission continues an unpublished manuscript of yours that the reader needs, cite it if it is public. If it is not public, put the needed statements and proofs in the appendix. Do not link to a repository that carries your account name.

## Concurrent and independent work

Search arXiv again in the last week. If a paper appeared that overlaps:

- State plainly what both prove and where they differ.
- Do not claim priority in the text; dates on arXiv already exist.
- If theirs subsumes yours entirely, rethink the submission; a rebuttal cannot rescue it.

## Dual submission boundary

The call forbids simultaneous submission to other conferences with published proceedings or to journals. A journal submission of a preliminary part counts. Posting on arXiv does not, since the call encourages it. If part of your result already appeared in a workshop with formal proceedings, ask the chairs before submitting.

## Output

```text
[Best prior] <statement> [Ours] <statement> [Gap left] <statement>
[Technique source] <ref> + <what changes>
[Concurrent work] <none found on date / ref and relation>
[Self citations] third person: yes/no
[Missing community] <model or area>
```

## Reverify each cycle

- The anonymity wording and the dual submission sentence.
- arXiv listings for your problem, on the day you submit.

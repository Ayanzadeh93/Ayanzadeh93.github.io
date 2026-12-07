---
name: icpc-related-work
description: Use when building the related work and novelty argument of an ICPC paper across comprehension theory, empirical studies, tools and newer LLM studies, while keeping self-citation anonymous. Does not invent citations.
---

# ICPC related work

## Four shelves to search

| Shelf | What to pull | Where |
|---|---|---|
| Theory | Top-down, bottom-up, integrated and information foraging accounts | Journals in psychology of programming and software engineering |
| Controlled studies | Earlier experiments on your artifact or task | ICPC, EMSE, TSE, TOSEM |
| Tools | Visualizers, summarizers, navigation aids | ICPC, ICSME, VISSOFT, ASE |
| Recent AI work | Studies of assistants and generated code | ICPC, ICSE, FSE, CHI, preprints |

The older theory shelf is the one authors skip, and reviewers from this community notice. A study of generated code that cites nothing before the assistant era looks like it has no model of comprehension at all.

## Desk rejection on bad references

The research call states that submissions are screened for hallucinated, fabricated or unverifiable references, data or results, that confirmed fabrication leads to desk rejection without review, and that unverifiable items can too if authors cannot substantiate them when asked. Treat the bibliography as evidence you may have to defend.

## Verification pass

For every entry:

1. Open the publisher or archive record, not a search snippet.
2. Match title, all authors, venue, year and pages.
3. Read at least the part that supports your sentence.
4. Record who checked it.

A quick inventory from the compiled PDF:

```bash
pdftotext paper.pdf - | grep -oE '10\.[0-9]{4,9}/[^ ]+|arXiv:[0-9]{4}\.[0-9]{4,5}|https?://[^ ]+' | sort -u
```

This only lists identifiers that survived line breaking. It verifies nothing; a person still opens each one. Entries with no identifier need the most care.

## Contrast by claim, not by pile

For each of your claims, write a row: the closest prior result, the population and artifact it used, and what yours adds. In prose, one paragraph per row. A paragraph that lists nine tools and ends with "none of these does what we do" tells a reviewer nothing about novelty.

## Illustration of a good contrast sentence

"Earlier experiments on identifier names used short snippets and student readers [refs]; we test the same manipulation on methods taken from the participants' own project, where prior knowledge could remove the effect." The sentence names the difference and why it could change the outcome.

## Your own earlier work

Research and ERA are double-anonymous: refer to your own papers in the third person and never signal authorship. "We extend our ICPC tool" becomes "Doe et al. built a view that [ref]; we study". Do not delete the citation; a missing closest paper is worse than a neutrally cited one. RENE and Tool Demonstration are not anonymous, so write naturally there.

## RENE specifics

A replication is expected to point clearly at the artifacts it builds on and link all of them, with an exception for proprietary data that cannot be released. The related work section should open with the original study: its question, sample, measures and headline numbers.

## Output

```text
[Closest work] <ref>: differs by <population / artifact / measure>
[Theory cited] <which account> or MISSING
[References checked] <n of n>, by <name>
[Self-citations] third person: yes / not needed (RENE, tool)
```

## Reverify each cycle

- The fabrication screening statement and the anonymity rule for each track.

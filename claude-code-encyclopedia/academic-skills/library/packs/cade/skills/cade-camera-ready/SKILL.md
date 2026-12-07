---
name: cade-camera-ready
description: Use after CADE acceptance: LIPIcs final version by 31 May 2027, appendix rule, author agreement, AI disclosure, metadata and archived software. Does not add new theorems.
---

# CADE camera-ready

Final versions are due 31 May 2027, two weeks after notification. Proceedings are published in LIPIcs, open access.

## Tasks

- Apply reviewer edits and those promised in the rebuttal.
- Respect the appendix rule: it appears only if the whole paper including it fits the limit. Otherwise cite the long version.
- Fill LIPIcs metadata: authors with ORCID and affiliation, ACM subject classification, keywords, funding, related version, supplementary material links.
- Replace repository links with archived versions.
- Include the AI disclosure where required.
- Sign the author agreement that Dagstuhl asks for.

Author instructions: https://submission.dagstuhl.de/documentation/authors

## Build cleanly

LIPIcs final files must compile from your sources. Remove private macros you do not use, put figures in the archive, and keep the bibliography as the template expects.

```bash
[ -f paper.log ] || { echo "STOP: build first"; exit 1; }
grep -cE 'Overfull \\hbox' paper.log; grep -nE 'LaTeX Warning: (Reference|Citation).*undefined' paper.log | head
```

Fix undefined references and visible overfull lines.

## Do not

Add a theorem no reviewer saw as a headline result.

## Student paper award

If a student authored the work, check how the chairs identify eligibility and confirm it in the system.

## Title and abstract

Keep them recognisably the reviewed ones. Update the abstract only for corrections the reviews led to.

## Output

```text
[Final] ready / blocked
[Appendix] included and within limit / moved to long version
[Metadata] complete · [Agreement] signed
```

## Related version field

Give the long version's permanent identifier there and say in the text which statements have proofs only in it.

## Reverify each cycle

- Dates, template, metadata fields.

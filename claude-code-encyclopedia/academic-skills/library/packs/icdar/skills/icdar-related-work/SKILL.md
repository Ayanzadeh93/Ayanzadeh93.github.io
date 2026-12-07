---
name: icdar-related-work
description: Use when positioning an ICDAR paper across document analysis, vision and NLP literature, citing datasets and competitions, and self-citing under double-blind. Does not fabricate references.
---

# ICDAR related work

## Three literatures meet here

1. The document analysis line: ICDAR, DAS and handwriting conferences, IJDAR, and the pattern recognition journals.
2. Computer vision, for detection, recognition and generative backbones.
3. Language processing and multimodal models, for understanding and question answering over documents.

A paper citing only the second two reads as a visitor's paper. Look for the problem under its older names: "zoning" and "page segmentation" before "layout detection", "word spotting" before "keyword retrieval from images".

## Competitions are part of the record

Many standard tasks were defined by an ICDAR competition. If you evaluate on such data, cite the competition report, use its protocol, and compare with the methods it reported, as well as newer ones. If you deviate from the protocol, say exactly how.

## Cite the dataset properly

Give the descriptive paper, the version and the subset. Several widely used collections have been re-annotated or re-split; numbers across versions are not comparable.

## Positioning grid, for your notes

| Prior work | Input | Needs | Evaluated on | Gap |
|---|---|---|---|---|
| <line recogniser> | cropped lines | line boxes | <set> | assumes segmentation |
| <page level model> | page image | large pretraining | <set> | weak on small scripts |

## Space

Two pages of related work out of seventeen is generous enough. Organise by the decision each strand informs: how to represent the page, how to supervise, how to evaluate.

## Anonymous self-citation

The call asks that identity not be revealed indirectly: cite your earlier work in the third person. Do not remove the citation; a missing obvious predecessor is noticed, and reviewers will assume you did not know it.

arXiv posting and GitHub links to data and code are permitted, and reviewers are told not to search for identities that way. Still, the PDF itself must not carry names.

## Your earlier version

Prior publication in substantially similar form in a peer-reviewed venue disqualifies. The IAPR requirements add that if earlier versions were published or presented, they must be referenced and the new version substantially justified. Technical reports and non-reviewed archive postings do not trigger the restriction on the instruction page. Note that the IAPR statement is worded more strictly than the conference page about earlier submission to journals; if a version has been to a journal, ask the programme chairs.

## Reference hygiene

```bash
B=refs.bib
[ -r "$B" ] || { echo "STOP: cannot read $B"; exit 1; }
grep -ciE '^@' "$B"
grep -niE 'arxiv|corr' "$B"
grep -iE '^ *title *=' "$B" | tr 'A-Z' 'a-z' | tr -d '{}",' | sort | uniq -d
```

The last line prints titles entered twice under different keys, which happens when preprint and published versions are both kept.

## Output

```text
[Strands] <3 or fewer>
[Competition protocol] cited and followed / deviation <x>
[Closest work] <paper, difference>
[Self-cites] third person yes/no
```

## Reverify each cycle

- Dual submission and prior publication wording.

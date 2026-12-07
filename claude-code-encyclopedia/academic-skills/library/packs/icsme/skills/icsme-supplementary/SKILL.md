---
name: icsme-supplementary
description: Use when deciding what goes inside the 10 ICSME pages and what may sit in an anonymised external package or upload, given appendices count toward the limit. Does not build badges.
---

# ICSME supplementary

## The rule that shapes everything

The research call counts figures and appendices inside the 10 pages. The two extra pages hold references and nothing else. So there is no appendix after the bibliography, and anything long lives outside the PDF.

## Where each item belongs

| Item | In the paper | Outside |
|---|---|---|
| Research questions and answers | Yes | |
| Definition of every metric | Yes | |
| Selection filters with counts | Yes | |
| Codebook categories with one example each | Yes, compact | Full codebook |
| Per-project results | Summary and spread | Full table |
| Prompts | The essential structure | Verbatim files |
| Interview guide | Topics | Full guide |
| Proofs about an analysis | The statement and idea | Long proof |
| Extra ablations | The one that matters | Others |

Rule of thumb: if removing the external item makes a claim unbelievable, it was not supplementary.

## Uploading versus linking

The series double-blind FAQ says anonymised supplemental material can be submitted through EasyChair, and discourages external links because their content can change after the deadline, except for things such as live demos. The 2027 open science page, by contrast, asks for data on an archival site with a DOI. These are compatible if you use an archive that freezes a version: upload there, and cite the frozen version. Whether the 2027 submission form accepts a supplement upload was not stated on the pages read on 2026-12-07; look at the form when it opens.

## Anonymity of the supplement

- Remove names from file metadata, notebooks, licence headers and configuration files.
- Replace organisation names in package namespaces if they identify you.
- Delete the version control directory, or publish a fresh single commit.
- Search for your username, your institution and your project domain.

```bash
D=package
grep -rniE 'YOURNAME|YOURUNI|yourlab\.|@[a-z0-9.-]+\.(edu|ac\.)' "$D" | head -20
find "$D" -name '.git' -o -name '.DS_Store' -o -name '*.ipynb_checkpoints'
```

Put your own strings in place of the capitals. An empty result from the first command means those strings are absent, not that nothing identifies you.

## Output

```text
[Inside] <items moved in>
[Outside] <items, where>
[Link] frozen version: yes / no
[Anonymity scan] clean / <hits>
[Pages] <n>/10 with availability paragraph
```

## Reverify each cycle

- Appendix counting and any supplement upload field.

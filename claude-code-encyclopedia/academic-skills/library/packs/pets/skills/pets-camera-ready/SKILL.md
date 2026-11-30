---
name: pets-camera-ready
description: Use after PoPETs acceptance: main.tex in the 2027 template under TeX Live 2026, acknowledgements with funding, metadata.json, licence, ZIP. Keeps 13 pages. Does not change results.
---

# PETS camera-ready

Use this from acceptance. Issue 3: 15 March 2027. Issue 4: 15 June 2027.

Instructions: https://petsymposium.org/authors-2027.php

## They compile it, you do not

The published PDF is built from your ZIP in their environment (TeX Live 2026). A validation service is linked in the camera-ready mail. A failure delays the issue for everybody.

```text
paper.zip
└─ paper/
   ├─ metadata.json
   ├─ license.pdf
   ├─ main.tex        starts with \documentclass[sigconf]{acmart}
   ├─ main.bib
   └─ figures ...     no extra dots in names: image_1.png
```

## Rules collected

| Item | Rule |
|---|---|
| Body | At most 13 pages |
| Macros | `\usepackage{popets}`, copyright and issue tags in `main.tex`, unmodified |
| Author blocks | Leave the blank `\city{}`, `\state{}`, `\country{}` commands |
| Subtitle | None |
| CCS concepts | Omit |
| Acknowledgements | Required, in `\begin{acks}`, naming funders of **all** authors, or the fixed sentence for none |
| Fonts | Template's. No `times`. Type 1 or TrueType, embedded and subset |
| Headings | Sentence or title case consistently, never ALL CAPS in source |
| Layout | Nothing outside the column, no widows or orphans, two lines under a heading |
| Licence | CC BY 4.0. Printed, signed, scanned by one author. If some are US federal employees, by one who is not |
| Metadata | UTF-8, abstract without LaTeX, names correct, attestation sentence |

Sentence when nothing funded it: "This research received no specific grant from any funding agency in the public, commercial, or not-for-profit sectors."

## Check

```bash
D=paper; test -s "$D/main.tex" || { echo "STOP: $D/main.tex not found"; exit 1; }
head -1 "$D/main.tex" | grep -q '\\documentclass\[sigconf\]{acmart}' || echo "FIRST LINE of main.tex must be \\documentclass[sigconf]{acmart}"
grep -q 'usepackage{popets}' "$D/main.tex" || echo "MISSING popets package in main.tex"
grep -nE '\\subtitle|\\begin\{CCSXML\}|usepackage\{times\}|anonymous' "$D/main.tex" && echo "REMOVE these"
grep -q '\\begin{acks}' "$D"/*.tex || echo "MISSING acknowledgements"
for f in metadata.json license.pdf; do test -s "$D/$f" || echo "MISSING $f"; done
python3 -c "import json;d=json.load(open('$D/metadata.json',encoding='utf-8'));s=json.dumps(d);print('LOOK: LaTeX in metadata') if '\\\\\\\\' in s else print('metadata parses')" 2>&1 | tail -1
find "$D" -type f | sed 's#.*/##' | grep -E '\..*\.' && echo "EXTRA DOT in these names"
pdflatex --version 2>/dev/null | head -1 | grep -q 2026 || echo "LOOK: they compile with TeX Live 2026"
```

## Content

Meta-review followed, since nobody verifies an accept. Names, links, thanks restored. Real name of the system and public repository. Ethics, open science, and AI sections stay and are updated. Claims that were reduced stay reduced in the abstract as well as in `metadata.json`, which is indexed and forgotten.

Name changes: accommodated before the deadline, later only with effort and locally.

## No fees

Self-published. No charges for submission or articles. Authors keep copyright.

## Artifact

Submit now if you take part. The guide is separate.

## Output

```text
[PETS final] issue <n>, due <date> · body <n>/13
[ZIP] structure ok, builds in TeX Live 2026 / validation service <result>
[Acks] funders for every author / fixed sentence
[Metadata] attested, abstract equals PDF
[Licence] signed by <who>
[Sections] ethics, open science, AI updated
[Artifact] submitted / not
```

## Reverify each cycle

- TeX Live year, template, and checklist.

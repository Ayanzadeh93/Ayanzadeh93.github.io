---
name: ease-artifact
description: Use when building the anonymous replication package for EASE review and the public one after acceptance, for quantitative, qualitative, mining, and review studies. Does not assume badges.
---

# EASE artifact

Use this for two versions of the same thing.

Call: https://conf.researchr.org/track/ease-2027/ease-2027-papers

## What is known

Compliance with the SIGSOFT Open Science Policy is required, and online supplements must be anonymous. The research call does not describe an artifact evaluation or badges. There are separate tracks for reproducibility and negative results and for AI models / data: a strong package may be a paper there.

## Review version

Reviewers spend ten minutes. First screen of the README:

```text
Paper    <title>
Open     1. 02-instruments/questionnaire.pdf   what participants saw
         2. 01-protocol/deviations.csv         planned / done / why
         3. 06-output/table2.csv               made by `make table2` (40 s, no network)
Not here raw interviews: consent does not cover release. Codebook and quotes are.
```

Anonymous: no names in documents' metadata, scripts, commit history, consent forms (institution, board number), recruitment mails, server addresses in logs, project names of your group, language of variable names that tells the country.

```bash
P=package; test -d "$P" || { echo "STOP: no $P folder"; exit 1; }
for f in README.md 01-protocol 02-instruments 04-data 05-scripts; do test -e "$P/$f" || echo "MISSING $f"; done
grep -RInEi '[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}|universit|institut|/home/[a-z]|/Users/[A-Za-z]|irb|ethics (committee|board) (no|number|approval)' "$P" --include='*.md' --include='*.txt' --include='*.csv' --include='*.R' --include='*.py' --include='*.ipynb' --include='*.html' | head -15
find "$P" \( -name '*.docx' -o -name '*.xlsx' -o -name '*.pptx' \) | while read -r f; do unzip -p "$f" docProps/core.xml 2>/dev/null | grep -oE '<(dc:creator|cp:lastModifiedBy)>[^<]+' | sed "s|^|$f |"; done
find "$P" -name '*.pdf' | while read -r f; do pdfinfo "$f" 2>/dev/null | grep -E '^Author: +[^ ]' | sed "s|^|$f |"; done
find "$P" \( -name .git -o -name .Rhistory -o -name .DS_Store -o -name '*.Rproj.user' \) | head
grep -RInEi '\b(linkedin|github)\.com/[A-Za-z0-9_-]+' "$P" | head -5
```

## Public version

Archive with DOI (Zenodo, Figshare, OSF). Licence for data and for code apart. Names back. Version that corresponds to the paper. Contact.

## By type

**Quantitative**: data, codebook, scripts, environment file, output.
**Qualitative**: guide, codebook, theme-quote table, memos if possible, positionality. Transcripts rarely.
**Mining**: list of projects with commit, queries, extraction scripts, derived data. Respect licences and deletion requests. Emails hashed and, better, removed.
**Review**: protocol, search strings with dates and hits, screening decisions of both, extraction, quality, PRISMA numbers.
**LLM**: prompts, outputs, versions, human labels.

## Re-identification test

Give the data to a colleague with two facts about a participant. Five minutes. If found: coarsen.

## Reuse

What would a replicator do first? Write `REPLICATE.md`: steps, weeks, skills, money, decisions you would change.

## Output

```text
[EASE package] review version anonymous <date>, public DOI <x>
[First screen] three items, works in <minutes>
[Metadata] office, PDF, notebooks clean
[Not shared] <x> because <x>, replaced by <x>
[Re-identification] tried by <who>: <result>
[REPLICATE.md] weeks <n>, would change <x>
```

## Reverify each cycle

- Whether an artifact track or badges appear.

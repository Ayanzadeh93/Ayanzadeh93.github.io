---
name: msr-related-work
description: Use when positioning an MSR submission against prior mining studies, datasets and tools, and checking that every citation exists and says what you claim. Does not fabricate or auto-complete references.
---

# MSR related work

## Fabrication is a stated ground for rejection

The technical page says submissions may be desk rejected for fabricated references, meaning citations to papers, authors, venues, datasets, tools or other artifacts that do not exist, or findings and quotations attributed to a source that does not contain them. Ordinary mistakes in real references, such as a wrong year or stale link, are not grounds on their own. A single nonexistent work may be. The checks can happen at any stage of review, and properly anonymized self-citations do not count as fabricated.

## What follows for your process

- No reference enters the bibliography from a chat assistant or memory without a retrieved record.
- Claims about a paper are checked against its text, not its abstract.
- Dataset and tool names are checked too: they are in the list.

Keep a ledger:

| Key | Record opened | Sentence it supports | Where in source | Checked by |
|---|---|---|---|---|
| smith21 | DOI page | "squash merges hide authorship" | Sec. 4.2 | AB |

A row with an empty fourth column is an unverified claim.

## Helper to find citation keys without a DOI

```bash
python3 - <<'PY'
import re,sys,pathlib
bib=pathlib.Path("refs.bib")
if not bib.exists(): sys.exit("STOP: refs.bib not found")
for e in re.split(r'(?m)^@', bib.read_text(errors="replace"))[1:]:
    if not re.search(r'(?i)\b(doi|url|eprint)\s*=', e):
        print("no identifier:", e.split(",",1)[0].split("{",1)[-1])
PY
```

It finds entries that need more care. It does not prove that the others are real.

## Where the prior work sits

MSR proceedings and mining challenge papers, ICSE, FSE, ASE, ICSME, SANER, EMSE, TSE and TOSEM, plus CSCW and CHI for collaboration questions. For datasets, search the showcase track of earlier years and the common archives before claiming nothing similar exists; the showcase call asks you to describe similar datasets.

## Comparing with earlier numbers

When your figure differs from a published one, line up sampling frame, time window, unit and definition before suggesting a real change. A table with those four columns for each study is a compact and strong novelty argument.

## Earlier work of your own

Technical and challenge submissions refer to it in the third person. Showcase submissions list authors and are expected to cite where the data or tool has been used, including your own studies. A showcase paper may build on a dataset used in a published study, but the complete description of the dataset must be unpublished.

## Challenge citations

The challenge page gives BibTeX entries for the GitSkills and SpecMine papers with preprint identifiers. Cite the one you use and state which snapshot or version you analysed.

## Output

```text
[Closest studies] <ref>: sample / window / unit / definition
[Ledger] <n> verified of <n>
[Entries without identifier] <keys>
[Self-citations] anonymized / named (showcase)
```

## Reverify each cycle

- The desk rejection wording and how self-citations are treated.

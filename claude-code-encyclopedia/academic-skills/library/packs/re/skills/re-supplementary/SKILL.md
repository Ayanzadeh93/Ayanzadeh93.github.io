---
name: re-supplementary
description: Use when choosing what an RE paper keeps within 10 pages and what moves to an anonymised repository, such as codebooks, interview guides, prompts and models. Does not seek badges.
---

# RE supplementary

## The space available

The research call allows 10 pages of main body and up to 2 further pages for references. The two pages are for references. Anything else that does not fit goes to a repository linked from the paper, which the call's blinding instructions say must not disclose identity.

The pages read on 2026-12-07 do not describe a supplementary file upload in the submission system, and do not say reviewers will open linked material. Write the paper so that it stands alone.

## Decide by the reviewer's question

| A reviewer will ask | Keep in the paper | Put outside |
|---|---|---|
| What did you ask people? | Topics and two sample questions | Full guide |
| How did you code? | Coding process and a code table with one example each | Full codebook |
| What went into the model? | Prompt structure and the decisive instruction | All prompts verbatim |
| Does the language work on real cases? | One worked model, legible | Remaining models |
| Can the review be redone? | Search string, sources, counts per stage | Extraction sheet |
| How were requirements labelled? | Label definitions with a hard example | Labelled set and guideline |

## Writing the pointer

Refer to a specific file: "the full codebook (codebook.xlsx)", not "see our repository". If a number in the paper is computed from material outside, give the script name.

## Repository layout

```text
README.md             contents and which section each folder supports
instruments/          guides, questionnaires, consent text (blinded)
coding/               codebook, anonymised excerpts
data/                 shareable datasets with licence
models/               full diagrams
analysis/             scripts, notebooks with outputs cleared of paths
```

## Blinding the extras

Consent forms and information sheets carry university letterheads and ethics reference numbers. Replace them with placeholders for review. Recordings and screenshots show faces, desktop names and company logos; leave them out. Spreadsheet files keep an author property; save a fresh export.

## Output

```text
[Moved out] <items> -> <folders>
[Pointers] file-level: yes / fix
[Blinding] forms, logos, file properties checked
[Standalone] paper convinces without the link: yes / no
```

## Reverify each cycle

- Page allowance and any upload option.

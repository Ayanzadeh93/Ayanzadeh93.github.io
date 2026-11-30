---
name: cikm-related-work
description: Use when writing CIKM related work across retrieval, databases, and knowledge with only two pages of references. Selects citations and handles the preprint rule. Does not run baselines.
---

# CIKM related work

Use this for coverage within a cap.

Call: https://cikm2026.diag.uniroma1.it/full-research-papers/ · Policies: https://cikm2026.diag.uniroma1.it/policies-and-information/

## Two pages of references

Up to two additional pages, only for references. In two-column ACM style this holds roughly a hundred entries, fewer with long author lists. Build it as a budget:

| Share | For |
|---|---|
| A third | The closest work, all three communities |
| A third | Baselines, collections, tools, metrics: things used |
| A sixth | Foundations, one per idea |
| A sixth | Newest, last twelve months |

When over: merge three citations for a common fact into one survey. Do not shorten entries by hand to save lines: a changed bibliography style is a template change.

```bash
grep -oE '\\cite[a-z]*\{[^}]+' *.tex | sed 's/.*{//' | tr ',' '\n' | tr -d ' ' | sort | uniq -c | sort -n | head -40   # cited once: candidates
grep -cE '^@' *.bib
```

## Search three times

Run the question in each vocabulary. "Entity matching" is "record linkage", "deduplication", "coreference". "Text to SQL" is "semantic parsing", "natural language interface to databases". "Retrieval-augmented generation" has ancestors in open-domain question answering and in data integration. Cite the oldest form once. A reviewer wrote it, or their advisor did.

## Compare on shared axes

What is indexed; when knowledge may change; what supervision is needed; what is guaranteed; what each query costs; what is checked by people. A table with these columns, and a row for yours, replaces a page of prose.

## Preprints of your own

Allowed before or after submission, not encouraged. If one exists or is planned before notification, tell the chairs on the form: not disclosing could cause desk rejection. Title **and** abstract must be sufficiently distinct from the submission's, or it will be desk-rejected. The page suggests deciding the final title early, using it for the archive, and submitting to CIKM under an alternative. Reviewers are asked not to look, and the chairs monitor both sides.

Compare the two abstracts side by side. Replacing five words is not distinct.

## Self-citation

Third person. No identity through data names, project acronyms, or "our platform".

## Generated citations

Literature help by a model belongs in the disclosure table, and each entry must be opened. The chairs may use automated tools for checking compliance with the plagiarism and misrepresentation policy.

## Output

```text
[CIKM references] pages <n of 2>, entries <n>, cited once <n>
[Vocabularies searched] retrieval / data / knowledge: <queries>
[Axes table] rows <n>, ours included
[Preprint] none / disclosed on form · title distinct · abstract distinct
[Own work] third person
[Opened] <n of n>
```

## Reverify each cycle

- The reference cap and preprint policy.

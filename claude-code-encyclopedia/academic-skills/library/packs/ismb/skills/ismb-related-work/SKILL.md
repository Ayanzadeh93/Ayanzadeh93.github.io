---
name: ismb-related-work
description: Use when positioning an ISMB paper against existing tools and literature, citing software, databases and preprints, and building the alphabetical bib file. Does not invent citations.
---

# ISMB related work

## Reference format

The call says the journal follows Oxford SCIMED style, with references listed alphabetically by surname and supplied as a .bib file. References count inside the nine pages.

## What a bioinformatics reviewer expects

1. The tools people actually run for this task, including the old dependable one.
2. The most recent methods, including preprints that clearly precede you.
3. The paper for each database and its release or version.
4. The statistical procedure's origin when it is not elementary.
5. Prior biological findings that your result confirms or contradicts.

## Tool landscape table, for your notes

| Tool | Input | Output | Why compared or not |
|---|---|---|---|
| <established tool> | reads, linear reference | alignments | compared, default and tuned |
| <recent method> | graph | alignments | compared on the subset it supports |
| <preprint> | graph | alignments | no code released, discussed only |

If a method is left out of the benchmark, the paper should say why in one sentence. "Did not run on our data" needs the error or the resource limit.

## Citing data

Give accession numbers for sequencing or structure data and the version or download date for databases. A citation to the database's latest descriptive article does not tell the reader which release you used, so write both.

## Space discipline

With references taking pages from the nine, aim for citations that carry weight. A string of six references after "deep learning has transformed biology" costs lines and says nothing.

## Previously published and your own work

Previously peer-reviewed work cannot be a Proceedings submission. If the paper extends your earlier workshop or journal article, make the new part explicit in the introduction and cite the earlier one openly; review is not blind, so there is no need for third-person disguise. When unsure whether an earlier version counts as publication, ask the organisers before January.

## Preprints

Posting on arXiv, bioRxiv or PeerJ preprints, or on a personal or employer site, does not count as prior publication. If your preprint exists, you may cite it, but avoid presenting it as independent support.

## Checking the file

```bash
B=refs.bib
[ -r "$B" ] || { echo "STOP: cannot read $B"; exit 1; }
echo "entries $(grep -cE '^@' "$B")"
grep -niE 'biorxiv|medrxiv|arxiv' "$B"
awk 'BEGIN{RS="@"} NR>1 && tolower($0) !~ /doi[ \t]*=/ {split($0,a,","); sub(/^[a-zA-Z]+[{]/,"",a[1]); print "no doi: " a[1]}' "$B"
```

For each preprint line, search for the published version. For each entry with no DOI, open the source and confirm it exists. Verification is by eye; the script only finds where to look.

## Output

```text
[Compared tools] <list with versions>
[Omitted] <tool: reason>
[Data citations] accessions yes/no, versions yes/no
[Bib] alphabetical style, .bib ready, <n> unverified
```

## Reverify each cycle

- Reference style, .bib requirement, preprint wording.

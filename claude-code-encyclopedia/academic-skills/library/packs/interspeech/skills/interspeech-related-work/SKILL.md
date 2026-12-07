---
name: interspeech-related-work
description: Use when building the references of an Interspeech paper: peer-reviewed preference, ISCA Archive DOIs, bib file checks, self-citation under double-blind. Does not summarise a literature for you.
---

# Interspeech related work

## Rules that touch the bibliography

- Cite peer-reviewed publications. Repository items, software and personal communications are acceptable only when no reviewed version exists, and should be few.
- Papers citing non-existing references are desk rejected.
- A .bib file with all references in BibTeX format must accompany the submission.
- Prior material you reuse, yours or anyone's, must be cited.
- Published ISCA papers should be cited in their ISCA Archive version with the DOI.

Sources: https://interspeech2027.org/for_authors/submission-policy/ and https://interspeech2027.org/for_authors/prepare-a-submission/

## Upgrade preprints

Speech research moves through arXiv quickly, so a draft bibliography is often half preprints. For each one, search for a published version at Interspeech, ICASSP, ASRU, SLT, ACL venues or a journal and replace the entry. Keep the preprint only when nothing else exists, and ask whether the claim it supports needs it at all.

## Verify existence, one by one

A fabricated or garbled entry is fatal here. For every entry, open the DOI or the archive page and compare title, authors and year. Never accept a reference proposed by a language model without opening it. A quick mechanical pass:

```bash
B=refs.bib
[ -r "$B" ] || { echo "STOP: cannot read $B"; exit 1; }
echo "entries: $(grep -cE '^@' "$B")"
echo "with doi: $(grep -ciE '^ *doi *=' "$B")"
grep -niE 'arxiv|corr|preprint' "$B" | head -40
awk -F'[{,]' '/^@/{print $2}' "$B" | sort | uniq -d | sed 's/^/DUPLICATE KEY: /'
```

The script finds candidates to check. It cannot tell you whether a paper exists.

## Budget

Two extra pages hold references, the disclosure and nothing else of substance, so a regular paper typically carries 20 to 35 entries (a judgment, not a limit). Choose them to answer three questions: what is the closest method, what is the standard benchmark and its baseline, and what did earlier work on this speech phenomenon find.

## Corpora and tools

Cite each corpus by its descriptive paper, with the version or release used. Cite toolkits and pretrained checkpoints by their paper where one exists; give version numbers in the text, as the author guidelines ask for public software.

## Self-citation while blind

Cite your own earlier work in the third person, as any other work. Avoid "we extend our system" and avoid a cluster of five citations to one lab with the sentence structure "our previous". If your own unpublished or concurrent paper is essential, the originality rule still applies: reused material must be cited, so handle it in a way that does not name you, and ask the technical programme chairs when you cannot.

## Output

```text
[Bib] <n> entries, <n> preprints left, reason each
[Verified] <n>/<n> opened at source
[Missing] <work a reviewer will name>
[Self-cites] third person yes/no
[File] refs.bib attached yes/no
```

## Reverify each cycle

- Preprint citation rule, bib file requirement.

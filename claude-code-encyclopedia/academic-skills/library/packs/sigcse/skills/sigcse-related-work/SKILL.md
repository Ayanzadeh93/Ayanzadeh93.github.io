---
name: sigcse-related-work
description: Use when building SIGCSE related work that situates, interprets, and checks every reference, since fabricated ones lead to desk rejection. Covers theory use by track. Does not write the discussion.
---

# SIGCSE related work

Use this in spring and again in the last week.

Call: https://2027.sigcse-ts.acm.org/track/sigcse-ts-2027-Papers-1 · AI policy: https://2027.sigcse-ts.acm.org/info/policies-ai

## Three uses

The criteria ask that prior literature **situate** the work, **highlight its novelty**, and **interpret its results**. Most drafts do the first only. Plan where the other two happen: novelty at the end of the section, interpretation in the discussion, with the same references returning.

| Reference | Situates | Novelty against it | Interprets our result | Claim it supports, page |
|---|---|---|---|---|

The last column is the defence against the next section.

## Reference integrity

A criterion of its own in all tracks: real, verifiable publications, accurate details, and each citation actually supports the claim attached to it. The AI page adds that the presence of "hallucinated references" will be considered grounds for desk rejection, and reviewers are asked to check some.

```bash
B=refs.bib; test -f "$B" || { echo "STOP: $B not found"; exit 1; }
grep -oiE 'doi *= *[{"][^}"]+' "$B" | sed -E 's/.*[{"]//; s#https?://(dx\.)?doi\.org/##' | sort -u | while read -r d; do
  c=$(curl -sL -o /dev/null -m 20 -w '%{http_code}' "doi.org/api/handles/$d"); [ "$c" = 200 ] || echo "DOI NOT REGISTERED ($c): $d"; done
awk 'BEGIN{RS="@"} NR>1 && $0 !~ /[dD][oO][iI] *=/ {split($0,a,/[,\n]/); print "no DOI: " a[1]}' "$B"
```

A registered DOI proves existence and not that it is the paper you meant. Open each one, compare title and authors, and read the passage you cite. A person does this, with initials in the table.

## Where the literature lives

SIGCSE TS, ICER, ITiCSE, Koli, ACE, CompEd, TOCE, CSE, RESPECT, ICSE SEET, CHI, L@S, Learning Sciences, engineering education, psychology. Terms differ: program comprehension and tracing, peer instruction and clickers, parsons problems, subgoals, contract grading and specifications grading, self-efficacy and confidence, sense of belonging, help seeking, plan composition. Search by each.

Look for **your exact idea at a conference ten years ago**. Reviewers have attended for decades. If found, the question becomes: what is different now in students, tools, scale?

## Theory

CER: "leverages theory where appropriate". Name one that shapes the questions, instruments, or interpretation. A theory that appears only in the introduction is decoration. ERT: not required. PCI: optional.

## Instruments

Cite the instrument, its validation, the population in which it was validated, and your changes. Modified items are a new instrument.

## Own work

Self-citations stay if worded so that the reviewer cannot tell: "In 2017, an initial experiment was done in this area as reported in [1]". Project names that lead to you are anonymized. The FAQ says so.

## Overlap

ACM's policy on simultaneous submission applies, with notification to the chairs of each affected publication. A poster extending to a paper: cite, and explain what is new.

## Output

```text
[SIGCSE related] refs <n>, opened by a person <n of n>, DOI registered <n of n>
[Uses] situates <n>, novelty <n>, interprets <n>
[Earlier same idea] <paper, year, difference>
[Theory] shapes <x> / not needed in this track
[Instruments] validated where, changed <items>
[Self-citations and project name] neutral
```

## Reverify each cycle

- The integrity criterion and its consequences.

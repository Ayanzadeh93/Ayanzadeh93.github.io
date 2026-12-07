---
name: models-related-work
description: Use when positioning a MODELS contribution against modeling languages, transformation, tooling and empirical MDE literature, with verified references. Does not search databases for you.
---

# MODELS related work

## Verification before positioning

MODELS 2027 states that it will screen all submissions for potentially hallucinated references or content and that flagged issues go to a dedicated committee that decides the outcome. Treat each bibliography entry as a claim you must be able to defend.

For every entry:

1. Open the publisher or index record. Do not trust a generated BibTeX line.
2. Compare authors, title, venue, year, pages.
3. Read enough to confirm the sentence that cites it.
4. Delete what you cannot find.

```bash
B=refs.bib
[ -r "$B" ] || { echo "STOP: cannot read $B"; exit 1; }
total=$(grep -ciE '^@(article|inproceedings|book|incollection|techreport|phdthesis|misc)' "$B")
doi=$(grep -ciE '^[[:space:]]*doi[[:space:]]*=' "$B")
echo "$total entries, $doi with a DOI field"
awk '/^@/{if(k!="" && !d)print "no doi: " k; split($0,a,"{"); k=a[2]; d=0} tolower($0) ~ /^[[:space:]]*doi[[:space:]]*=/{d=1} END{if(k!="" && !d)print "no doi: " k}' "$B"
```

A DOI field is not proof; open it. Entries without one are checked by hand first.

## Strands a reviewer expects

| Your topic | Also look at |
|---|---|
| New DSL | Language workbench literature and the domain's existing standards |
| Transformation | Bidirectional and incremental transformation, graph transformation theory |
| Model repositories | Model versioning, differencing and merging |
| LLMs for modeling | Earlier rule-based and learning approaches to model completion and extraction from text |
| Digital twins | Models at run time and self-adaptive systems |
| Adoption study | The long line of empirical studies on MDE in industry |

The conference ran as UML before 2005, so older results sit under that name. SoSyM, SLE, ECMFA and the MODELS workshops are the other places to search.

## Standards are related work

If an OMG or other standard covers your concept, say how your work relates to it. Ignoring SysML or an established exchange format where one applies is a predictable objection.

## Compare by capability a user needs

```text
Approach  Incremental  Handles conflicts  Preserves layout  Evaluated on
[a]       no           manual             no                toy models
[b]       yes          no                 no                synthetic
this      yes          detects, reports   yes               14 public models
```

The table above is an invented illustration. Include only columns you test.

## Self-citation in Foundations

Refer to your own prior work in the third person. A preprint of the submission is permitted, but it must not say that the paper was submitted to MODELS 2027. In the Practice Track names are visible, so cite normally.

## Extending your own tool

Keep the tool's real name and cite its paper as you would anyone's, then state the delta precisely: new language construct, new analysis, new evidence.

## Output

```text
[References] <n> total, <n> opened and confirmed
[Closest work] <> differs in <>
[Standards] <named, relation stated>
[Self-cites] third person (Foundations): yes
```

## Reverify each cycle

- Screening statement and anonymity bullets.

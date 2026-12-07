---
name: stacs-artifact
description: Use when a STACS result comes with code, proof certificates or a formalisation and you want to release it during anonymous review and after acceptance. Gives packaging advice. Does not claim a STACS artifact evaluation exists.
---

# STACS artifact

## No artifact process found

The STACS 2027 pages read on 7 December 2026 (overview, submissions, accepted papers, special issues, registration, programme) do not describe an artifact evaluation or badges. Do not state in a paper or CV that STACS evaluated your code. Releasing material is still worthwhile when a claim depends on it.

## When an artifact changes the review

- A theorem proved with computer help: the artifact is effectively part of the proof.
- A formalisation in Coq, Lean or Isabelle of a Track B result: a reviewer may check that the formal statement matches the paper statement.
- A reference implementation of an algorithm: nice to have, rarely decisive.

## Formalisation notes

Say exactly which statements are formalised. A table helps:

| Paper | Formal name | Status |
|---|---|---|
| Theorem 1 | main_decidability | proved |
| Lemma 4 | bounded_run | proved |
| Corollary 2 | none | paper only |

List the axioms the development depends on. In Lean this is one command per theorem (`#print axioms main_decidability`), in Coq `Print Assumptions`. A hidden `sorry` or admitted lemma that surfaces later is far worse than saying a part is unproved.

## Anonymous release during review

| Check | Why |
|---|---|
| No author names in headers, licence, citation file | Direct identification |
| Fresh git history or plain archive | Commits carry names and emails |
| No absolute paths such as home directories | Often contain a username |
| No institution-hosted URL | Identifies the group |
| Notebook outputs cleared | Paths and hostnames hide in outputs |

Quick scan before zipping:

```bash
D=artifact
[ -d "$D" ] || { echo "STOP: no folder $D"; exit 1; }
grep -rniE '@[a-z0-9.-]+\.(edu|ac\.[a-z]{2}|de|fr)|/home/[a-z]|/Users/[A-Za-z]|copyright .*[0-9]{4}' "$D" || echo "no obvious identity strings"
find "$D" -name .git -o -name .DS_Store
```

Add your own names and institution to the pattern; a generic scan cannot know them.

## Make a reader succeed in ten minutes

A README with: what is claimed, which command checks it, expected output, run time, versions. Provide a reduced run when the full one takes days, and say what the reduced run does not cover.

## After acceptance

Archive a tagged version somewhere with a persistent identifier, since personal pages and repositories move. Dagstuhl's site lists supplementary materials (software, datasets) among its publication records, so ask the proceedings chairs after notification how to declare yours in the LIPIcs metadata. The lipics-v2021 class has fields for supplementary material; fill them with the archived link.

## Output

```text
[Artifact role] part of proof / formalisation / implementation / none
[Coverage] <statements checked>, assumptions <list>
[Anonymity scan] clean / hits
[Run] <command, time, expected output>
[After acceptance] archive and metadata plan
```

## Reverify each cycle

- Whether an artifact track or LIPIcs artifact option has appeared.

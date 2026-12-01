---
name: ccc-artifact
description: Use when a CCC paper comes with code, computer-checked lemmas, formal proofs, or only the public submission and its video. Makes them citable. No evaluation exists. Does not prove.
---

# CCC artifact

Use this in February and in May.

Call: https://computationalcomplexity.org/Archive/2027/cfp.html

## What is public by rule

Each submitted paper will be posted on a public website, details to follow. Not anonymous. There is no artifact evaluation in the call. Three things surround the theorem and deserve care.

## 1. The public paper

Post on ECCC and arXiv in the same week, so that the version people cite is under your control, with revisions. State on page 1 that it is submitted, or not at all: no conference name before acceptance. Keep version numbers of theorems stable.

## 2. The video

25 to 30 minutes, within one week of the deadline. Reviewers are instructed to focus only on content, disregarding production quality, and to be mindful of biases about language, career stage, disability, or other matters. A plain recording of a seminar is good.

Content as asked: the main new ideas. Plan:

| Minutes | Part |
|---|---|
| 0 to 4 | Question and theorem |
| 4 to 8 | What was known, why stuck |
| 8 to 18 | Smallest case on the board, complete |
| 18 to 24 | What breaks, new ingredient |
| 24 to 28 | Where it stops, open problem |

Each author who speaks should be able to answer about what they say. If accepted, you can reuse it for the public, with subtitles.

## 3. Code and formal proofs

If any lemma was checked or found by computer:

```text
code/
  README      which lemma, what is claimed, what would falsify it, one command
  search.py   produces the certificate (slow, optional)
  verify.py   checks the certificate (fast, independent, exact arithmetic, short)
  cert/       certificates with checksums
```

Separation of search and verification lets others trust forty lines instead of four thousand.

```bash
test -d code || { echo "no code folder: nothing to check"; exit 0; }
for f in README verify.py; do test -s "code/$f" || echo "MISSING code/$f"; done
[ -s code/verify.py ] && { python3 -I code/verify.py code/cert/* && echo "certificates verify"; grep -nE '\bfloat\(|numpy|random' code/verify.py && echo "LOOK: floats or randomness in the verifier"; wc -l code/verify.py; }
(cd code/cert 2>/dev/null && (sha256sum * 2>/dev/null || shasum -a 256 *)) | head -5
```

Formal proofs: state which statements, link to the file, list axioms, and print the formal main statement in an appendix so that a reader can compare.

Archive with a DOI at camera-ready and cite that version.

## Errors

When one is found: new version with a note on the server, mail to the chair if under review, mail to those who built on it. This community respects it.

## Output

```text
[CCC public] posted <servers>, version <x>
[Video] <minutes>, smallest case complete, uploaded <date>
[Code] verifier <lines>, exact, certificates <n>, DOI <x> / none
[Formal] statements <list>, axioms <list> / none
[Errata] <none / version note>
```

## Reverify each cycle

- How submissions are posted and videos uploaded.

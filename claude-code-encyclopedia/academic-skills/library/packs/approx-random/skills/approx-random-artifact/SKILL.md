---
name: approx-random-artifact
description: Use when an APPROX/RANDOM paper has code, search programs or numerical certificates and you want to share them without breaking anonymity and keep them after publication. Does not imply the conferences evaluate artifacts.
---

# APPROX/RANDOM artifact

## No evaluation described

The 2026 call, policy page and conference pages read on 7 December 2026 mention no artifact evaluation, badge or code requirement. Most papers here need no artifact at all. This skill is for the minority whose claims touch computation.

## Decide whether you need one

| Situation | Release? |
|---|---|
| Ratio constant certified by computer | Yes: it supports a theorem |
| Gadget found by exhaustive search, then verified by hand in the paper | Optional |
| Illustrative simulation | Optional, helpful |
| Pure proof | No |

## Certificate package

- `claim.txt`: the inequality or property certified, matching the lemma word for word.
- `data/`: rational vectors or matrices in a plain format.
- `verify.py`: short, standard library where possible, exact arithmetic.
- `README`: command, run time, expected output.

The verifier must not call the optimiser that produced the data. Independence is the whole value.

## Anonymity during review

Submissions must not reveal author identity in any way. A linked repository under your account does exactly that. Either include the verifier listing in the PDF after page 10, which is often enough when it is short, or use an anonymous archive.

```bash
Z=cert.zip
[ -f "$Z" ] || { echo "STOP: $Z not found"; exit 1; }
unzip -l "$Z" | grep -E '\.git/|\.DS_Store|__pycache__' && echo "remove these entries"
unzip -p "$Z" | grep -aniE '@[a-z0-9.-]+\.[a-z]{2,}|/home/[a-z]|/Users/' || echo "no e-mail or home path found"
```

Add your surnames to the pattern before relying on a clean result.

## Make the reader's check cheap

If verification takes a day, nobody will do it. Split the certificate so that one case can be checked in a minute, and say how long the full check takes.

## After acceptance

Post the code with the full version, deposit a tagged release in an archive with a persistent identifier, and cite it from the LIPIcs paper. Pick a licence so others can reuse the verifier.

## Interactive provers

A machine-checked proof of the main lemma is unusual here and welcome. State which statements are formalised and which axioms are assumed, and do not describe a partially formalised argument as verified.

## Failure cases

| Failure | Consequence |
|---|---|
| Certificate for an older version of the program | Constant in paper unsupported |
| Floating point data rounded in the file | Feasibility fails on exact check |
| Verifier needs a commercial solver | Few can run it |

## Output

```text
[Need] required for theorem / optional / none
[Verifier] <language, lines, exact arithmetic>
[Matches lemma] yes/no
[Anonymous] yes/no [Archive after] <plan>
```

## Reverify each cycle

- Whether either conference adds artifact or code rules.

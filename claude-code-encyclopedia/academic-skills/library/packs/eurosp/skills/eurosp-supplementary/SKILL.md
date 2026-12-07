---
name: eurosp-supplementary
description: Use when dividing EuroS&P content among the 13 body pages, appendices and an anonymous repository, knowing reviewers need not read appendices. Does not edit LaTeX.
---

# EuroS&P supplementary

## The allowance

Body text is capped at 13 pages. References and appendices are unlimited. Reviewers are explicitly not expected to read appendices when deciding on acceptance.

## Therefore

Anything the verdict depends on goes in the body. Appendices are for the reader who already believes enough to check.

| Content | Place |
|---|---|
| Threat model, main design, headline results | body |
| Harms and ethics discussion | body, required in effect |
| Ablation that answers the obvious objection | body, compactly |
| Full proof | proof idea in body, detail in appendix |
| Survey instrument, codebook | appendix |
| Full list of tested sites, apps, devices | appendix or repository |
| Exploit listing | think twice; often gated, with the idea described |
| Extra figures per dataset | appendix |

## Unlimited is not free

A 40-page appendix signals that the paper was not finished, and any sentence in it can still be quoted against you. Include what you have checked.

## Disclosure records

Do not paste e-mail threads with vendors; they carry names. Summarize dates and responses in the body, and hold the records for the chairs.

## Repository layout

```text
README.md        claim -> command -> expected output
env/             container or setup script
src/  data/      with a manifest of hashes
instruments/     surveys, interview guides
SAFETY.md        what could harm if run, and how to run safely
```

A safety note is worth the half hour for anything that sends traffic or runs untrusted samples.

## Identity leaks specific to security work

TLS certificates with your domain, hard-coded server addresses from your institution, user names in compiled binaries, build paths in debug symbols, author tags in packet captures. Strings finds many of them:

```bash
D=artifact
[ -d "$D" ] || { echo "STOP: no $D directory"; exit 1; }
command -v strings >/dev/null 2>&1 || { echo "STOP: strings not available"; exit 1; }
find "$D" -type f -print0 | xargs -0 strings -a 2>/dev/null | grep -iE '/Users/|/home/[a-z]|@[a-z0-9-]+\.(edu|ac\.[a-z]{2})' | sort -u | head -30
```

Compressed files hide their contents from this scan; unpack them first.

## Output

```text
[Body complete without appendix] yes / <gap>
[Appendix pages] <n>, each referenced from body
[Repository] anonymous; leak scan clean
[Dangerous material] gated / omitted / none
```

## Reverify each cycle

- Appendix rule and hosting restrictions.

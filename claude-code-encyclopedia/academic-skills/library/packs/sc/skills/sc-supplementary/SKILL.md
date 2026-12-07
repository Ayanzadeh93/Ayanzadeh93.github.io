---
name: sc-supplementary
description: Use when deciding what may sit outside the ten SC pages: AD and AE appendices, final-version supplemental material, and anything linked, while keeping review anonymity. Does not host files.
---

# SC supplementary

## What SC27 actually defines

| Material | When | Counts in 10 pages | Rule read |
|---|---|---|---|
| AD appendix | Due 28 April 2027 | No | Mandatory, or give the reason |
| AE appendix | After acceptance | No | Optional |
| Supplemental material (proofs, videos, images) | With the final version | Not stated as counting | Offered to accepted papers |

The pages read on 2026-12-07 do not describe any other appendix to the paper at review time. Assume that a proof or extra table needed to believe the paper has to fit in the ten pages, and ask the chairs before attaching anything else.

## Not a method overflow

The reproducibility page says appendices are for supplemental material only and that methodology critical to the contribution belongs in the body. A reviewer who has to open the AD to learn what your scheduler does will treat the paper as incomplete.

## Triage for overflow

| Item | Put it |
|---|---|
| Definition used by a claim | Body, shortened |
| Full proof of a bound | Proof idea in body, full proof in final supplemental material or a long version later |
| Per-input results table | Body shows distribution; full table in the artifact |
| Compiler flags | One line in body, full list in AD |
| Video of a visualisation | Final supplemental material, with a still frame and description in the body |

## Links during review

A link that shows your name, your institution or your group's repository breaks double anonymity for committee reviewers, who see only AD/AE information that does not compromise it. Appendix reviewers are potentially double-open and are told the authors' names, but the paper reviewers are not. Keep identifying repository links out of the paper body.

## Check the paper stands alone

```bash
F=paper.pdf
command -v pdftotext >/dev/null || { echo "STOP: pdftotext missing"; exit 1; }
t=$(pdftotext "$F" - 2>/dev/null); [ -n "$t" ] || { echo "STOP: cannot read $F"; exit 1; }
echo "$t" | grep -niE 'see (the )?(appendix|supplement)|in the (artifact|AD)' || echo "no pointers outward"
echo "$t" | grep -n '??' && echo "BROKEN cross reference"
```

Read each hit and ask whether the sentence still informs a reader who cannot follow it.

## Output

```text
[Body self-contained] yes / no: <items>
[AD pointer count] <n>
[Identity in links] none / <list>
[Final supplemental] <planned items>
```

## Reverify each cycle

- Appendix types, what counts toward the limit, supplemental rules.

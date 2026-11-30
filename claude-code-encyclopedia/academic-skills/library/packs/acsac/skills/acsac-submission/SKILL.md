---
name: acsac-submission
description: Use when auditing an ACSAC PDF and form. Checks IEEEtran conference compsoc on US letter, 11 plus 5 pages, the LLM statement, R+R prefix, anonymity, and exact conflicts. Does not edit prose.
---

# ACSAC submission

Run this before a firm deadline.

Call, 2026: https://www.acsac.org/2026/submissions/papers/

## Sweep

```bash
F=paper.pdf
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
pdfinfo "$F" | grep 'Page size' | grep -q '612 x 792' && echo "US letter" || echo "NOT US LETTER"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^(REFERENCES|References)$' && { r=$p; break; }; done
echo "pages $n of 16, references start on page ${r:-NOT FOUND}"
[ -n "$r" ] && [ "$r" -gt 12 ] && echo "BODY OVER 11 PAGES"
[ "$n" -gt 16 ] && echo "OVER 16 PAGES (only an LLM Usage Statement is excluded)"
[ "$n" -lt 8 ] && echo "LOOK: short papers may be desk-rejected for too little content"
pdftotext "$F" - | tr '\f' '\n' | grep -nE '^([0-9IVX]+\.? +)?LLM Usage Statement' || echo "no LLM Usage Statement: correct only if no language model was used at all"
pdftotext "$F" - | tr '\n' ' ' | tr -s ' ' | grep -q 'LLMs were used for editorial purposes in this manuscript, and all outputs were inspected by the authors to ensure accuracy and originality' && echo "editorial sentence present, word for word"
pdftotext "$F" - | grep -nEi 'ethical considerations|responsible disclosure' | head -3 | grep . || echo "no ethics section: required for human subjects, sensitive data, or vulnerabilities"
pdftotext -l 1 "$F" - | head -4 | grep -nE 'R\+R:' || echo "no R+R prefix: correct only for a regular paper"
pdfinfo "$F" | grep -E '^Author: +[^ ]' && echo "AUTHOR IN METADATA"
pdftotext "$F" - | grep -nEi 'CVE-[0-9]{4}-[0-9]+|acknowledg|supported by|\bgrants?\b|our (previous|prior|earlier)|github\.com' || echo "no identity phrase"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
grep -RnE 'documentclass' --include='*.tex' . | grep -vE 'conference,compsoc|compsoc,conference' && echo "CLASS MUST BE [conference,compsoc]{IEEEtran}"
grep -RnE 'geometry|setlength|linespread|baselinestretch|enlargethispage|vspace\*?\{-|\\small\b|\\footnotesize\b' --include='*.tex' . | head
```

Changing margins, spacing, or type size is forbidden. Each hit in the last line is a question.

## Form

| Field | Note |
|---|---|
| Artifacts box | Expected if contributions rely on them. Visible to reviewers. Otherwise a reason |
| Repository link | Optional, anonymous, open it logged out |
| R+R box | With prefix |
| Conflicts | "All and only": same institution in two years; collaborators in two years, with pending grants and unpublished or ongoing work; primary thesis advisor and advisee, always; relatives and close friends; others explained to the chairs. Incorrect or incomplete at closing: subject to immediate rejection |
| Topics | Inside the list, or the paper may be desk-rejected |

Do not add conflicts to steer review. "Only" is in the rule too.

## Eyes

Dashboards and captures show tenants, hosts, users, dates. Tool names known to be yours. Documents inside the repository: licence holder, commit names, CI badges.

## Output

```text
[ACSAC submission] ready / blocked · regular / R+R
[Pages] body <n> of 11 · total <n> of 16 · letter
[Class] IEEEtran conference compsoc, unmodified
[LLM] statement <exact sentence / described / none used>
[Ethics] present / not required
[Artifacts] box <x>, link anonymous <x>
[Conflicts] all and only, two years · [Stored copy] compared
```

## Reverify each cycle

- Template, limits, the exact sentence, and conflict definition.

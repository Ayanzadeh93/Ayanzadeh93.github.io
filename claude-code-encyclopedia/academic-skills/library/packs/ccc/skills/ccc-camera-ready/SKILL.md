---
name: ccc-camera-ready
description: Use after CCC acceptance: the LIPIcs version due 30 May, proofs in or linked, AI statement, CC BY, author list, student and journal invitations. Does not extend.
---

# CCC camera-ready

Use this from 30 April 2027. Sunday 30 May is the date.

Call: https://computationalcomplexity.org/Archive/2027/cfp.html

## From article to LIPIcs

Proceedings appear in LIPIcs under CC BY. Formatting instructions are sent to authors. Expect a page limit or a style for long papers, which the call does not give: read the mail before cutting. Publication does not preclude a later journal version.

Conversion: `amsthm` environments are predefined, `cleveref` works, long displays break differently, the bibliography style changes theorem citations. Author macros want affiliation, ORCID, funding, subject classification.

## Decide what is in

If proofs do not fit: main line in the proceedings, the rest in the full version on ECCC or arXiv, with stable theorem numbers and a sentence which says where each omitted proof is. The order of preference: main theorem complete, smallest case in full, tools stated with references to the full version.

## Include reviewers' gifts

Simplified proof, better parameter, missed reference. Thank: "an anonymous reviewer suggested". Check each suggested simplification like a new proof. Errors enter through friendly suggestions, as no referee reads this version.

## AI statement

It was required in the submission. The call does not repeat it for the final version. Keep it, updated with what was used since.

## Checks

```bash
F=final.pdf; L=main.tex
for t in pdftotext pdfinfo; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
test -s "$F" && test -s "$L" || { echo "STOP: $F or $L not found"; exit 1; }
grep -qE '\\documentclass.*\{lipics' "$L" || echo "LOOK: not the LIPIcs class"
for k in '\\author\{' '\\authorrunning' '\\Copyright' '\\ccsdesc' '\\keywords' '\\relatedversion'; do grep -qE "$k" "$L" && echo "has $k" || echo "missing $k"; done
pdftotext "$F" - | grep -nE '\?\?|TODO|XXX' && echo "LOOK: broken references"
pdftotext "$F" - | grep -ciE 'full version' | sed 's/^/mentions of the full version: /'
pdftotext "$F" - | grep -qiE 'AI (usage )?statement|use of AI' && echo "AI statement kept" || echo "LOOK: AI statement"
grep -nE '\\vspace\{-|\\enlargethispage|\\baselinestretch|\\footnotesize' "$L" && echo "LOOK: spacing"
```

## Consistency

Bounds in abstract, introduction, theorem, table, video: equal. The public submission, the full version, and the proceedings have version notes that point at each other.

## Awards and invitations

Student award: eligibility was declared at submission. Best papers: full version invited to JACM. A select number: special issue of ToCT. Answer within the time they give.

## Output

```text
[CCC final] due 30 May · class LIPIcs, limit per mail <x>
[Proofs] in <list>, full version <list>, numbers stable
[Simplifications] <n>, each verified by <who>
[AI statement] updated · [Bounds equal] abstract, intro, theorem, table
[Metadata] ORCID, ccsdesc, keywords, related version
[Invitations] JACM / ToCT / none
```

## Reverify each cycle

- Instructions from Dagstuhl and the mail.

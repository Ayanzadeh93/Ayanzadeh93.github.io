---
name: oopsla-submission
description: Use when auditing an OOPSLA PDF and its HotCRP form before upload. Checks the 23-page cap, the acmart options, anonymity, the Data-Availability Statement, the reserve reviewer, author limits, conflicts, and references. Does not write the paper.
---

# OOPSLA submission

Run this on the built paper and on the form. Do not use it to choose the venue or to answer reviews.

Call: https://2027.splashcon.org/track/splashoopsla2027
Template: https://www.sigplan.org/Resources/Author/
Submission site named in the call: https://oopsla27.hotcrp.com/

OOPSLA 2027 snapshot: at most 23 pages for a first submission, 25 for a revision, minor and major revisions carried over from 2026 included. Required statements, references, and supplementary material do not count. Double-blind. Confirm every item under Reverify first.

## Build from the template

The call gives the first line:

```latex
\documentclass[acmsmall,screen,review,anonymous]{acmart}
```

One column, not the two-column `sigplan` format. SIGPLAN's author page allows author-year or numeric citations. Its page also says Word is not supported. Do not edit margins, fonts, or spacing to fit.

## Mechanical sweep

`paper.pdf` is the file you will upload. Page counts need a viewer, because the cap stops before the required statements.

```bash
pdfinfo paper.pdf | grep -E '^(Author|Pages|Page size):' || true
pdftotext -q paper.pdf - | awk 'END { print NR " text-lines" }'

# Links and identity phrases. Read every hit.
pdftotext -q paper.pdf - | grep -nEi \
  'github\.com|gitlab\.com|zenodo\.org|drive\.google|dropbox\.com|acknowledg|our (prior|previous|earlier) (work|paper|system)' \
  || true

# The statement has to be there.
pdftotext -q paper.pdf - | grep -nEi 'data.availability statement' || echo "MISSING: Data-Availability Statement"

# The class line, and edits that save space.
grep -RIn --include='*.tex' 'documentclass' . || true
grep -RIn --include='*.tex' --include='*.sty' -E \
  '\\(setlength|addtolength)\{? *\\(textheight|textwidth|parskip|floatsep)|\\enlargethispage|\\vspace\*?\{-' . || true
```

## The form

- **Reserve reviewer.** At least one senior author per paper, registered on TPMS with the HotCRP address and 5 to 10 papers. Senior means a PhD five or more years ago, or a faculty or equivalent lab position. Exempt if there is no senior author, if one already serves on the committee, or if each senior author meets a listed exemption, such as fewer than three papers at the major SIGPLAN and SIGSOFT venues.
- **Author limits.** At most five submissions per person per round, and at most two of those without a senior author. The most recent ones over the limit are desk-rejected first.
- **Conflicts.** Advisors and advisees, the same institution, collaborators of about the last two years, and close personal ties. Adding names to avoid experts is a breach, and papers can be desk-rejected for it.
- **Other submissions.** None under review at another archival venue. Disclose closely related ones.

## Desk-reject table

| Finding | Result | Fix |
|---|---|---|
| Body past 23 pages | Violates the call. The chairs may desk-reject | Cut. Do not touch spacing |
| No reserve reviewer and no exemption | May be desk-rejected | Register, or write to the chairs three days before |
| Author over the limits | Desk reject, newest first | Withdraw one yourself |
| A reference, result, or artifact that does not exist | Grounds for desk rejection | Remove it |
| Names, affiliations, or acknowledgements | Breaks double-blind | `anonymous` option, and no acknowledgements until camera-ready |
| No PL angle | May be desk-rejected as out of scope | `oopsla-topic-selection` |
| No artifact and no explanation where one is expected | Can be cause for rejection | Explain in the statement |

A desk rejection in Round 1 also closes Round 2.

## Output

```text
[OOPSLA submission] ready / blocked · round <1 or 2>
[Pages] <n> of 23 (25 for a revision)
[Class line] matches / differs: <line>
[Sweep] clean / <hits>
[Data-Availability Statement] present / missing
[Reserve reviewer] <name, TPMS> / exempt: <reason>
[Author limits] ok / <name and count>
[Fix queue] <ordered blockers>
```

## Reverify each cycle

- The page caps and what they exclude.
- The class options and the HotCRP address.
- The reserve reviewer, author limit, and conflict rules.
- Anonymity and preprint rules.

---
name: iccad-camera-ready
description: Use after ICCAD acceptance: allowed changes only, six free pages plus references, paid extra pages, ACM eRights and open access charge, registration. 2026 rules. Does not pay anything.
---

# ICCAD camera-ready

## Almost nothing may change

The final version must be identical to the accepted one except for: author names and affiliations, correction of errors, and changes demanded by reviewers. The 2026 instructions forbid changing the title, technical content, results, figures, the author list beyond revealing it, and major wording or formatting changes. The PDF call also names removing figures, results or text, and says the program chairs may reject manuscripts that break these rules.

Instructions: https://iccad.com/2026/final-author-instructions

## Pages and money

| Item | 2026 rule |
|---|---|
| Free | 6 pages plus 1 page of references |
| Extra | up to 2 content pages, 150 USD each |
| Maximum | 8 plus 1 of references |
| Article processing charge | 250 USD for ACM or SIG members, 350 for non-members, waived for ACM Open institutions; other waivers by country or hardship |

The charge depends on the one corresponding author. The 2026 rate was described by ACM as a temporary subsidy for 2026 conferences, so expect a different figure later. These are payments for you to make; do not let an assistant enter card details.

## Steps

1. Complete the ACM eRights form; it returns rights text and codes for the first page.
2. Put that text into the ACM template.
3. Upload through HotCRP. Email is not accepted, and a final upload is required even without changes.
4. Register at least one author; each full registration covers one paper.

The website gives 4 September 2026 for all three, marked extended; the PDF call gave 24 August. Missing them may remove the paper.

## Diff against the accepted file

```bash
A=accepted.pdf; B=final.pdf
command -v pdftotext >/dev/null || { echo "STOP: pdftotext missing"; exit 1; }
for f in "$A" "$B"; do [ -s "$f" ] && pdftotext "$f" /dev/null 2>/dev/null || { echo "STOP: cannot read $f"; exit 1; }; done
diff <(pdftotext "$A" - | tr -s ' \n' '\n') <(pdftotext "$B" - | tr -s ' \n' '\n') | grep -c '^[<>]'
diff <(pdftotext "$A" - | grep -oE '[0-9]+\.[0-9]+' | sort) <(pdftotext "$B" - | grep -oE '[0-9]+\.[0-9]+' | sort) && echo "decimal values unchanged"
```

A template switch inflates the word count; the second check is the one to read carefully.

## If you found a real error

Corrections are allowed. If it changes a result, tell the program chairs before uploading.

## Attendance

The conference is in person and at least one author must present. Unpresented papers may be excluded from the proceedings and the ACM Digital Library.

PDF call: https://confcats-siteplex.s3.amazonaws.com/iccad/files/iccad26-cfp_web-17.pdf

Publishing model: https://iccad.com/2026/new-acm-publishing-model

## Output

```text
[Final] ready / blocked
[Pages] <n>+<refs>, paid pages <n>
[eRights] done · [APC] covered / due
[Registration] <author> · [Changes] only allowed: yes/no
```

## Reverify each cycle

- Allowed changes, fees, deadlines, template.

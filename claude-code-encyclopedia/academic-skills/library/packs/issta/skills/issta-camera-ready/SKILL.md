---
name: issta-camera-ready
description: Use after ISSTA acceptance: PACMSE version with frozen title and authors, real bug links, archived data, AI in methods, charges. Does not change findings.
---

# ISSTA camera-ready

Use this until 22 July 2027. Papers appear in the Proceedings of the ACM on Software Engineering, issue ISSTA.

Call: https://conf.researchr.org/track/issta-2027/issta-2027-research-papers

## Frozen

Title, names, list of authors: not modified from the submitted version. Check the order and spelling of January before the rights form is filled. A name change for personal reasons is a matter for ACM's policy, through the chairs.

## Now visible

1. Authors, affiliations, ORCID, funding, thanks, also to maintainers.
2. Bug table with real links and states **as of a date**. Update states, not counts used in claims. If a maintainer has rejected one since, say so in a footnote.
3. CVE ids, credited.
4. Own earlier work in the first person where it helps.
5. Data Availability with DOI, licence, what is missing.
6. Tool's real name if blinded.

```bash
F=final.pdf; for t in pdftotext pdfinfo; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
test -s "$F" || { echo "STOP: $F not found"; exit 1; }
pdftotext "$F" - | grep -nEi 'anonymous|4open|under review|withheld|XXXX|TODO' || echo "no placeholder"
pdftotext "$F" - | grep -nEi '^([0-9]+ +)?data[ -]availability' || echo "DATA AVAILABILITY MISSING"
test -s title.submitted.txt && { t=$(tr -s ' \n' ' ' < title.submitted.txt | sed 's/ *$//'); pdftotext -l 1 "$F" - | tr -s ' \n' ' ' | grep -qiF "$t" && echo "title unchanged" || echo "LOOK: title differs from the submitted one"; } || echo "LOOK: save the submitted title in title.submitted.txt"
pdfinfo "$F" | grep -E '^(Title|Author|Pages)'
```

## Revision promises

Accepted through a major revision: items stay addressed. Space pressure in the final version is how they disappear. Compare with the contract table.

Accepted directly: do what the reviews ask for within reason, and keep the numbers as reviewed. A bug found in your scripts now is told to the chairs with old and new values.

## AI

Description of use in the research remains in the methods. Nothing to add for writing. All authors are responsible for whatever is in the paper, and after publication a problem can lead to retraction: verify references a last time, as those added in the revision were never checked by anyone.

## Money

Open access. Covered if the institution takes part in ACM Open. Otherwise a charge, with waivers possible. 2027 fees were to be announced. In 2026: US$250 members, US$350 others, payable upon camera-ready.

## Date

Publication may be up to two weeks before 7 September. Matters for patents and for embargoed vulnerabilities.

## Page limit

None stated for the final version on the page read. The mail from the publisher decides.

## Output

```text
[ISSTA final] due 22 July · title, authors unchanged
[Bugs] links and states as of <date>, rejections noted
[Data Availability] DOI <x>, licence <x>, missing <x>
[Contract items still present] <n of n>
[References] added since review <n>, opened <n>
[Fee] covered / paid <x> / waiver · [Embargo] <date>
```

## Reverify each cycle

- Fee, page limit, publisher instructions.

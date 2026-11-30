---
name: cikm-camera-ready
description: Use after CIKM acceptance. Coordinates the short August window: registration, final title, unblinding, disclosure, fee, and presentation in person or by proxy. Does not add content.
---

# CIKM camera-ready

Use this from notification. In 2026 that was 7 August, and camera-ready and the authors' registration deadline were both 23 August.

Policies: https://cikm2026.diag.uniroma1.it/policies-and-information/ · Dates: https://cikm2026.diag.uniroma1.it/important-dates/

## First three days

1. Who registers? At least one author, by the deadline, listing the papers presented. Several papers may go with one registration. Without it a paper risks removal from the proceedings.
2. Who travels? In person only, no pre-recorded videos. In exceptional circumstances a proxy presents for you. No author and no proxy: removal is possible.
3. Who pays the article fee? ACM Open if covered. In 2026 otherwise $250 for ACM or SIG members and $350 for others. The subsidy was stated for 2026, so check the year.
4. Visa letter.

## Title and abstract

If you submitted under an alternative title, as the preprint policy suggests, change it now if the chairs allow it, so that archive and proceedings agree. Tell co-authors, or three versions of the title will circulate.

## Content

- No authorship changes of any kind.
- Reviewers' requests with their places. The meta-review's first.
- Unblind: names, funding, links, data holders, project name.
- **Keep the GenAI Usage Disclosure**, updated for anything used in the final weeks, editing included.
- Alternative text for figures and tables, and colours that work without colour.
- Full references within the cap. The final page limit was not on the pages read, so assume 10 plus 2 until the instructions arrive.

```bash
pdftotext final.pdf - | grep -nEi 'anonymous|4open|blind review|under submission' || echo "unblinded"
pdftotext final.pdf - | grep -nE 'GenAI Usage Disclosure' || echo "DISCLOSURE LOST"
grep -c 'includegraphics' *.tex; grep -c 'Description' *.tex
```

The two counts should match, figure by figure.

## Publication date

The proceedings may appear up to two weeks before the first day. For patents this date counts.

## Summer problems

| Problem | Remedy |
|---|---|
| Corresponding author on leave | Second author gets the rights form: arrange before 7 August |
| Company approval | Request at submission, conditional |
| Registration desk closed | Pay early, keep the receipt |
| ORCID missing for a student | Five minutes, today |

## Output

```text
[CIKM camera-ready] due <date> · registered <author>, papers listed <ids>
[Presenter] author / proxy <name> · visa <state>
[Title] final <x>, equals preprint: yes/no
[Requests] <n of n>, meta-review first
[Disclosure] kept and updated · [Alt text] <n of n>
[Fee] ACM Open / $<x> · [ORCID] <n of n>
```

## Reverify each cycle

- Dates for paper and registration, the proxy rule, the fee, and page limits.

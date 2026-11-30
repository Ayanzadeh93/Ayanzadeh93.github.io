---
name: oopsla-camera-ready
description: Use after acceptance at OOPSLA to restore names and prepare the PACMPL version: 25 pages, one page for statements, TAPS, ORCID, rights, and open-access fees. Does not add a result.
---

# OOPSLA camera-ready

Use this only after acceptance.

Call: https://2027.splashcon.org/track/splashoopsla2027
Format: https://www.sigplan.org/Resources/Author/

OOPSLA 2027 snapshot: at most 25 pages, plus at most one page for the data-availability statement, funding statement, and acknowledgments, plus references without limit. No extra pages can be bought. Camera-ready is due 5 March 2027 for Round 1 and 27 August 2027 for Round 2.

## The version that will be published

1. Remove `review` and `anonymous`. SIGPLAN's page gives `\documentclass[acmsmall,screen]{acmart}` for PACMPL.
2. Restore names, affiliations, self-citations, and real links. Undo the "link removed" text.
3. Stay as close as possible to the version the reviewers accepted. Add only what they asked for or what you promised. Two more pages than the submission are for that, not for a new section.
4. Move appendices and artifact descriptions to supplementary material or Zenodo, and fix every reference to them.
5. Update the Data-Availability Statement to match what you released, with the DOI.
6. Every author needs an ORCID iD to complete publication.
7. Check packages against the accepted list for TAPS, ACM's production system. A package outside it can break the HTML version.
8. Credit third-party material twice: in the caption, and in the rights agreement.

## Money and dates

All ACM publications are open access. If no author's institution is in ACM Open, there is a charge: the 2027 call gives $500 for ACM or SIG members and $750 for others, and says waivers are rare. Settle who pays before the form asks.

The issue appears no earlier than 1 April 2027 for Round 1 and 1 October 2027 for Round 2. That date affects patent filing, so tell anyone who needs to know.

## Failures

| Finding | Result | Fix |
|---|---|---|
| Page 26 is not statements or references | Over the limit | Cut, pages are not sold |
| A section reviewers never saw | Changes the accepted paper | Remove it |
| "Link removed for double-blind review" in print | Broken reference | Search for it |
| An author without an ORCID iD | Publication stalls | Create it now |
| The statement promises an artifact you did not release | You will be asked why | Release it, or correct the statement |
| A badge claimed before it was awarded | Wrong first page | Wait for the committee |

```bash
grep -RIniE 'removed for double|anonymous|appendix' --include='*.tex' . || true
pdffonts final.pdf | awk 'NR > 2 && $(NF-4) != "yes"' # fonts not embedded
```

## Output

```text
[OOPSLA camera-ready] ready / blocked
[Pages] <body> of 25 · statements page: <n> · references: <n>
[Names and links restored] yes/no
[Promised edits] <done or missing>
[Appendix home] <DOI>
[ORCID] <n of n> · [Charge] ACM Open / paid by <who>
[Diff against the accepted version] <short list>
```

## Reverify each cycle

- The page rule and the date for your round.
- The open-access price and which institutions are covered.
- The TAPS package list.

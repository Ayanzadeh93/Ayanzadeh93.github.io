---
name: conext-camera-ready
description: Use after CoNEXT acceptance to prepare the PACMNET article. Keeps artifact promises that are checked, restores identity, and completes ACM steps. Does not add findings.
---

# CoNEXT camera-ready

Use this from the acceptance mail. Four camera-ready dates exist, depending on round and path: 30 April, 30 July, and 11 October 2027, and 21 January 2028.

Call: https://conferences.sigcomm.org/co-next/2027/#!/cfp

## It is a journal article

The submission page says Sheridan handles the final preparation and sends detailed instructions. The paper appears in an issue of PACMNET and has a volume, number, and article number that ACM supplies. Use those and not conference boilerplate. The issue follows the path: June or September 2027 for the December round, December 2027 or March 2028 for the June round.

## Availability is checked

If the submission promised a release, its availability is checked at the camera-ready deadline. Do this first, not last:

1. Deposit a tagged version in an archive that gives a DOI.
2. Compare the deposit with the summary in the appendix, item by item.
3. Open it logged out, from another network.
4. Put pointer and description in the paper. Badge candidates must include both.
5. If an item cannot be released, write to the chairs before the deadline and explain.

## Restore

- Authors, affiliations, acknowledgements, funding.
- Testbed and partner names, if the partner agrees in writing.
- The ethics statement with the board's name and protocol number, if allowed.
- Self-citations that were kept at a distance, and references withheld for anonymity.
- Repository links, replacing "will be made available".

Search for what you typed to hide things:

```bash
pdftotext final.pdf - | grep -nEi 'anonym|blind|redact|will be (made )?available|upon acceptance|operator [A-Z]\b|carrier [A-Z]\b' || true
```

Operator A may have to stay Operator A. Decide each, once.

## Requested changes

From direct acceptance or revision, list each request and its place. Up to two extra pages may be given. Do not use them for results that nobody reviewed.

## Publishing

Open access. The call refers to ACM and SIGCOMM discounts and waivers and does not print a fee, so look there before promising a budget. ORCID for all authors. Accessible figures: descriptions, readable without colour, lines distinguished by pattern.

AI disclosures stay in the published version, with tools and versions.

## Failures

| Found | Fix |
|---|---|
| Promised data not deposited | Deposit, or raise it with chairs now |
| Addresses survive in the public traces | Pull, transform, redeposit, and tell whoever downloaded |
| Abstract on the form still old | Copy it from the final PDF |
| Reference corrected by the checker but not in the source | Fix the `.bib`, rebuild |

## Output

```text
[CoNEXT camera-ready] issue <month> · due <date>
[Release] deposited <DOI> · matches summary <n of n items>
[Badges] pointer and description in paper: yes/no
[Restored] authors, partners, ethics, links: <ok or pending>
[Requests] <n of n>, extra pages used <0 to 2>
[ORCID] <n of n> · [Fee] ACM Open / waiver / pays
```

## Reverify each cycle

- The date for your path, extra pages, and SIGCOMM's fee support.

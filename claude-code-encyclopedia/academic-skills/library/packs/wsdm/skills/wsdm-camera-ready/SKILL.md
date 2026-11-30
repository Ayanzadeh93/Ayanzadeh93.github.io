---
name: wsdm-camera-ready
description: Use after WSDM acceptance to Main or Findings. Handles author registration rules, unblinding, ethics text, and ACM publication. Does not introduce results.
---

# WSDM camera-ready

Use this from the decision. The 2027 camera-ready date was "TBD" when read, but registration was not.

Call: https://www.wsdm-conference.org/2027/cffp.html · Registration: https://www.wsdm-conference.org/2027/registration.html

## Registration first

For Main and Findings an author completes an eligible registration by **17 December 2026** (inclusive, AoE), before the Early Bird date of 3 January 2027. Registration is complete only after payment succeeds.

| Rule | Detail |
|---|---|
| Eligible | 3-Day or 5-Day, Member or Non-member |
| Not eligible | Student, complimentary, 1-Day |
| Who | The registrant must be an author of each paper covered |
| How many | At most two papers per registration |
| Second paper fee | $150 for Main or Findings, $75 for Short, once per registration |
| Workshop, demo, or doctoral paper | Needs 5-Day (or 1-Day for that alone) |
| Member | Current ACM Professional Member, with evidence |

For a lab with several papers, draw a table: papers down, registrants across. Every paper needs one tick in a column whose person is its author. A second paper fee paid by a non-author is nonrefundable and covers nothing.

## Text

1. Authors as in the abstract. No additions or removals.
2. Affiliations, acknowledgements, funding.
3. "The platform" may become "our platform".
4. Anonymous links replaced with archived ones.
5. Ethics section kept, updated if reviewers raised something. Do not shorten it because the limit is tight.
6. Reviewer requests, listed with places.
7. Copied numbers still marked.

```bash
pdftotext final.pdf - | grep -nEi 'anonymous|4open|under review|to be released|the first author.s institution' || echo "clean"
```

The call gives no page limit for the final version. Take it from the acceptance mail.

## ACM

ORCID is required for all authors. Open access: covered by ACM Open institutions, otherwise $500 for ACM or SIG members and $750 for others in 2027, which the call describes as the final year of the subsidy. Rights form with exact title and order. Descriptions for figures. Permission for screenshots of platforms.

## Who travels

No remote participation. An oral is presented by an author on site. Otherwise it may become a poster, after email consultation and confirmation in advance. For posters authors are strongly encouraged to come. In exceptional circumstances an author still registers and arranges another registered attendee. An unpresented paper may be removed from the proceedings. Visa page and letters: start now for Hong Kong in February.

## Output

```text
[WSDM camera-ready] track Main/Findings · due <date from mail>
[Registered] <author>, type <x>, paid <date>, covers <paper ids>
[Coverage table] every paper ticked: yes/no
[Unblinded] authors, links, wording: ok
[Ethics section] kept, updated: yes/no
[ORCID] <n of n> · [Fee] ACM Open / $<x>
[Presenter] <name>, oral/poster, visa <state>
```

## Reverify each cycle

- Registration deadline and coverage table, the final page limit, and fees.

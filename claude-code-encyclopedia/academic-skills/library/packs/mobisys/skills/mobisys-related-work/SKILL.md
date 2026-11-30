---
name: mobisys-related-work
description: Use when writing MobiSys related work with visible authors. Compares systems by what they require and where they were tested, and handles reports, workshops, and resubmission notes. Does not plan studies.
---

# MobiSys related work

Use this for comparison and disclosure.

Call: https://www.sigmobile.org/mobisys/2027/call_for_papers/

## A comparison a builder can use

For each close system:

| Column | Example of a useful entry |
|---|---|
| Needs | Two extra microphones and root |
| Signal | 18 to 22 kHz chirps, audible to children |
| Tested on | 4 phones, one maker, 2021 |
| Tested with | 12 people, seated |
| Tested where | One office, doors closed |
| Cost | 310 mW above idle |
| Reported | 4 cm median error |

The middle rows are where mobile papers differ, and where a headline number stops meaning the same thing. If a paper does not report a cell, write that. Do not put your number next to theirs as though they came from one test. Run theirs on your data when code exists, and say when it does not.

Sources to search: MobiSys, MobiCom, SenSys, IMWUT, UbiComp's older proceedings, INFOCOM, IPSN's record, product teardowns, and patents when the idea is a device.

## Your own papers, in the open

Single-blind review means a reviewer will open your last three papers. Help them: one paragraph, "Relation to our earlier work", stating what is reused, what is new, and where results overlap. Overlap that you state is a fact. Overlap that they find is a problem.

## Workshop versions

Allowed only if published, not just accepted, at a workshop before the submission date, and with significant new contributions. Cite it and list the differences by section.

## Technical reports and arXiv

They do not count as prior publication. The call encourages a different system name in the report, and not publicizing it on social or public media or blogs during review. With names on the submission this is about fairness, not identity. Follow it anyway.

## A paper rejected elsewhere

You are encouraged, not required, to give a short summary of earlier reviewers' points and what you did. It goes in the submission system and not in the paper. Reviewers see it only after they have submitted their own review. Keep it to a page: point, change, place. It is not a rebuttal of the old reviews, so leave out the argument.

Do not name the venue or quote reviews at length.

## Output

```text
[MobiSys related work] close systems <n>, columns filled <n of 7>
[Run on our data] <system -> result> · [No code] <systems>
[Our earlier work] reused <x>, new <y>, overlap <z>
[Workshop version] published <date> / none
[Report online] different name: yes/no · publicity paused: yes/no
[Earlier rejection summary] written, in the system: yes/no/na
```

## Reverify each cycle

- The overlap policy, the summary's visibility, and the advice on reports.

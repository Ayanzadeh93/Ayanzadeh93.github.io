---
name: issta-author-response
description: Use when writing the ISSTA response of 22 to 25 March or the letter for a four-week major revision. Answers by criterion with triage and reruns. Does not add a second paper.
---

# ISSTA author response

Use this with the review table.

Call: https://conf.researchr.org/track/issta-2027/issta-2027-research-papers

## Response

Four days. The call states no length or content rule: read HotCRP. A page and a half serves.

Open with one paragraph to the area chair: type, the two decisive concerns, where each is answered. Then by concern and not by reviewer, naming who raised it.

Shape for the oracle question, which comes nearly always:

```text
ORACLE (R1-Q2, R3). How were 214 reports judged?
Two authors who did not build the tool labelled all 214 independently with tool names
hidden (Sec. 5.2; kappa 0.81 before discussion). 173 true, 29 false, 12 undecided; the
12 are counted as false in Table 4. Log: triage/reports.csv. Maintainers confirmed 61
and rejected 4; those 4 are listed in Table 5 with our reading.
```

Invented numbers. Keep the order: who, how blind, agreement, undecided, disagreement with outsiders.

Baselines: "X was run with its recommended settings (Sec. 5.1) and finds 12 of 173. On the 161 it stops at step Y." If it was not run, run it on the subjects in four days if possible, label as new, give raw numbers, and leave interpretation short.

Contamination: give the drop, even if large. Say what remains.

Claims that go too far: withdraw in the response, with the new wording. An area chair can trust a text that gives something up.

## Letter for a major revision

The items are a contract, so the letter is a protocol:

| # | Item, verbatim | Addressed / deviation | What and where | Result, also if unfavourable |
|---|---|---|---|---|

Deviation needs an explanation that a busy person accepts: impossible (why), harmful (why), replaced by (what, why it serves the purpose). Marked copy. Number of pages. Artifact tag with changed paths.

Do not use the month to add a feature. Reviewers check items.

## Anonymity persists

No issue links, not even to prove confirmation. "Confirmed by maintainers; ids withheld" suffices, and the mapping is offered to the chairs.

```bash
T=response.txt; test -s "$T" || { echo "STOP: $T is missing or empty"; exit 1; }
wc -w "$T"; grep -nEi 'https?://|CVE-20|issues/|our (previous|earlier|prior)|we (reported|filed) (it|this)' "$T" && echo "LOOK: identity"
grep -nEi 'will (be )?(add|include|conduct|run)|future work' "$T" && echo "LOOK: promises, give the result or the wording instead"
grep -nEi 'novel|significant|clearly|obviously' "$T" && echo "LOOK: adjectives"
```

## Division of labour

Day 1 read and table. Day 2 reruns started, oracle answer written. Day 3 draft whole. Day 4 someone who was not involved reads only the response and says what the paper is about. If they cannot, the first paragraph is wrong.

## Output

```text
[ISSTA response] decisive <two>, answered at <place>
[Oracle] who, blind, agreement, undecided, rejected
[New runs] labelled <n> · [Claims withdrawn] <n>
[Contract letter] items <n>, addressed <n>, deviations <n, reasons>
[Identity] clean · [Read by outsider] <who>
```

## Reverify each cycle

- Response window and rules.

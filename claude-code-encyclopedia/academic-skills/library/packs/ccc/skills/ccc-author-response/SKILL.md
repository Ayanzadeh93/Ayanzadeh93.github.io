---
name: ccc-author-response
description: Use when answering a CCC interview request, a question from the chair, or an error report, and in the optional note at submission. No rebuttal is announced. Does not rewrite proofs.
---

# CCC author response

Use this in four moments.

Call: https://computationalcomplexity.org/Archive/2027/cfp.html

## 1. The note at submission

Optional, short, to CCC27PCchair@gmail.com. Subjects named in the call: independent or concurrent work, differences from earlier versions, conflict of interest statements, clarifications on earlier reviews.

```text
Subject: CCC'27 submission <title>: remarks
1. Concurrent work. A. Author (ECCC TR26-xxx, posted 12 Jan 2027) proves our Theorem 2 for
   constant d. Our bound holds to d = log n; the techniques differ (random restrictions
   there, lifting here). We learned of it on 14 Jan.
2. Earlier version. Submitted to <venue>; one review doubted Lemma 5. The doubt was
   justified: the old proof needed odd d. Sec. 5.2 is new.
3. Conflict not covered by the list: <name, affiliation>, <one line>.
```

Facts only. No pleading of significance.

## 2. A question during review

A chair or reviewer asks about a step. Answer in a day. Structure: *yes it is right, because; the text should say; or no, and here is the repair.* If there is an error and you know the repair, send the corrected lemma with full proof and state what changes downstream. If you do not know: say so, with the part which survives. Honesty is checkable here within hours.

## 3. The interview

See the drill in the review-process skill. Ask in advance: which author, how long, board or screen. Bring a blank page. Do not bring a laptop with a tool that answers. Afterwards send a one-paragraph note if you misspoke.

## 4. A reader finds an error

Submissions are public, so a stranger may write. Thank, verify, inform coauthors and the chair at once, post a note. Give credit to the finder.

| Severity | Do |
|---|---|
| Typo in a bound | Correct in the next version |
| Lemma false, theorem survives | New version, mail to the chair |
| Theorem weaker | New version, mail with both statements |
| Theorem false or open | Mark the public version, withdraw |

## Tone

Non-anonymous review is a small village. Write as you would speak to the person in Seattle.

```bash
T=note.txt; test -s "$T" || { echo "STOP: $T is missing or empty"; exit 1; }
w=$(wc -w < "$T" | tr -d ' '); echo "$w words"; [ "$w" -gt 300 ] && echo "LOOK: the note should be short"
grep -nEi 'breakthrough|significant(ly)?|elegant|we believe the committee|strongly' "$T" && echo "LOOK: argue facts, not merit"
grep -nE 'TR[0-9]{2}-[0-9]+|arXiv:[0-9]{4}\.[0-9]+|posted' "$T" | head -3 || echo "LOOK: no dated identifier for concurrent work (fine if there is none)"
```

## Output

```text
[CCC reply] note / question / interview / error report
[Facts] concurrent <x, date>, earlier <x>, conflict <x>
[Step asked] right because <x> / text should say <x> / repaired <lemma, downstream>
[Interview] author <who>, format <x>, drilled
[Public correction] <severity, version, chair told>
```

## Reverify each cycle

- The chair's address and whether a response phase is added.

---
name: imc-author-response
description: Use when writing the short IMC rebuttal, the cover of a one-shot revision, or the list of changes since an earlier rejection. Answers with recomputed numbers and limits. Does not add studies.
---

# IMC author response

Use this for three texts which resemble each other and are read by different people.

Call: https://conferences.sigcomm.org/imc/2027/cfp/ · Instructions: https://conferences.sigcomm.org/imc/2027/submission-instructions/

## 1. Rebuttal

For clarification of specific concerns, misunderstandings, technical details, and questions. New in 2027: 26 January to 2 February for Cycle 1. No length was given: see HotCRP.

The best answer in measurement is a number that was already computable:

```text
R2: "How many resolvers are counted twice because of anycast?"
At most 1.8% (41,203 of 2.31 M share an address across our six vantages). Without them
the headline 11.4% becomes 11.3%. The query is in numbers.yml of the artifact and
will be in Section 4.2.
```

Invented. Four parts: direct answer, denominator, effect on the headline, place. The third is what reviewers want and rarely get. Give it even if it hurts.

Say which of your numbers are from the paper and which were computed for the rebuttal. Do not add a second study.

For rival explanations: name it, the observation that would differ, what you see. If nothing in your data distinguishes them, say "we cannot tell these apart", and adapt the claim.

## 2. One-shot cover

| Request | What we did | Result | Where | Claim changed |
|---|---|---|---|---|

At most three rows. Give the original sentence of the committee. Required specific results: state the required value and the obtained one side by side. If a rescan moved numbers, show both dates and explain. A marked copy. No extra material: the reviewers judge whether the requests are met.

## 3. Changes since an earlier submission

Read after the reviews. Bulleted, one sentence each: key issue, how it was addressed, or why not. Anonymous: do not name the venue's reviewer numbers in a manner that identifies authors, do not paste correspondence.

```text
- Single vantage: added 40 residential probes; Fig. 5 shows the difference (0.6 points).
- Rule R2 circular: now validated on 212 hosts we configured ourselves (Sec. 3.4).
- "Trend" from two snapshots: replaced by "difference"; the word trend is gone.
- Ethics of probing: rate halved, opt-out page described (App. A).
- Not done: a full IPv6 census. Sec. 3.1 says what that leaves out.
```

The last line matters. A list in which all is done is not believed.

## Ethics questions

Answer first, fully, and without wounded tone. What was sent, to whom, at what rate, who reviewed it before, what was stopped when someone complained. If something was wrong, say what you did about the data.

```bash
T=rebuttal.txt; test -s "$T" || { echo "STOP: $T is missing or empty"; exit 1; }
wc -w "$T"; grep -nEi 'our (previous|earlier)|github\.com|\b(AS[0-9]{3,6})\b|university of' "$T" || echo "no identity pattern found"
grep -nEi 'trend|the internet|users|caused|proves' "$T" && echo "LOOK: words that claim more than data"
```

## Output

```text
[IMC response] rebuttal / one-shot / changes list · due <date>
[Answers with effect on headline] <n of n>
[Computed for this text] marked <n>
[Cannot tell apart] <n>, claims adapted
[One-shot] required vs obtained <n of 3>
[Not done] <list> · [Ethics answered first] <y / none>
```

## Reverify each cycle

- Which cycles have a rebuttal, and its form.

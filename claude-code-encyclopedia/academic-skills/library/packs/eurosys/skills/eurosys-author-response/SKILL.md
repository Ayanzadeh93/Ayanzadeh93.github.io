---
name: eurosys-author-response
description: Use when writing the EuroSys response in two days under its limits: factual corrections and answers only, no new data, no promises, about 500 words. Does not run experiments.
---

# EuroSys author response

Use this between the day reviews appear and the deadline two days later.

Call: https://2027.eurosys.org/cfp.html

## What is allowed

Optional. Limited to:

(a) correcting factual errors in the reviews, or
(b) directly addressing questions posed by reviewers.

**Not** allowed: new experiments or data, descriptions of work completed since the submission, promises of work to follow. Strongly encouraged: 500 words or fewer. Reviewers are not required to read a long one.

Most systems responses elsewhere consist of exactly the forbidden parts. Write this one differently.

## Filter

| Draft sentence | Verdict |
|---|---|
| "We ran it at 64 nodes and saw 1.3x." | New data. Delete |
| "Figure 8 shows 64 nodes: 1.3x." | Allowed if it is in the paper |
| "We have since fixed the bug." | Later work. Delete |
| "We will add a comparison with Z." | Promise. Delete |
| "We will clarify Section 4." | A promise too. Say the clarification instead |
| "R2 writes that the log is replicated. It is not (Section 3.2)." | Factual error. Keep |
| "R1 asks if reads block: no, since ..." | Answer. Keep |
| "R3's view of novelty is unfair." | Neither. Delete |

A derivation from what is in the paper is not new data: "From Table 2, 48 cores at 2.6 GHz and 410 cycles give 304 M op/s, so the link is not the limit." Use it, and show the steps.

## Shape

```text
CORRECTNESS
R1, R3: crash between append and index update. The index is rebuilt from the log on
restart (Sec. 4.3, step 2), so an unindexed entry is found again. An entry is
acknowledged only after the append is durable (Sec. 4.1), so nothing lost was promised.

FACTUAL
R2: "requires RDMA." It does not. Only Fig. 12 uses RDMA; Figs. 6-11 use TCP (Sec. 6.1).

QUESTIONS
R2-Q1 (why 64 entries?): the value where append cost equals flush cost, Fig. 5.
R3-Q2 (does it apply to read-only loads?): no. Sec. 7 says there is no benefit there.
```

Invented content. Copy its order: correctness, facts, questions. Reviewer marked on each line. Pointers on each line. Concessions made plainly, as in the last line: an honest "no" makes the other answers credible.

## Two days

Hour 0 to 3: read alone, write nothing. 3 to 6: table of comments. 6 to 24: first author drafts. Day 2 morning: someone who has not seen it applies the filter above, line by line. Afternoon: cut to 500. Evening: sleep. Submit before the last hour.

```bash
test -s response.txt || { echo "STOP: response.txt is missing or empty"; exit 1; }
wc -w response.txt
grep -nEi 'we (have )?(since|now|re-?ran|additionally)|new (result|experiment|data)|we will|will (add|include|clarify|release)|future version' response.txt && echo "LOOK: new work or a promise"
grep -nEi 'our (previous|earlier) (paper|work)|github\.com|@[a-z]+\.(edu|com|org)' response.txt && echo "LOOK: identity"
```

## If the reviews are beyond (a) and (b)

Then there may be nothing to say. Three lines that correct one fact are a fine response. Silence is allowed and better than an essay on novelty.

## Output

```text
[EuroSys response] words <n>/500 · due <date>
[Correctness] <n> · [Facts] <n> · [Questions] <n of n answered>
[New data, later work, promises] none
[Each line] reviewer + pointer · [Conceded] <n>
[Filter applied by] <person who did not draft>
```

## Reverify each cycle

- The (a)/(b) rule, the list of forbidden content, the word advice.

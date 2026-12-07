---
name: esa-author-response
description: Use when someone asks for an ESA rebuttal, or wants to answer ESA reviews: explains that the 2026 call describes none, and how to handle chair queries, post-decision revisions and resubmission notes. Does not invent a rebuttal channel.
---

# ESA author response

## There is no stated rebuttal

The ESA 2026 call lists abstract, paper and notification dates and describes no author response period. Do not plan for one, and do not email reviewers. If a later call or an EasyChair message opens a response window, follow its rules on length and date, which override everything here.

Source: https://algo-conference.org/2026/esa/

## If a PC chair writes during review

Programme committees sometimes send a pointed question about a lemma or an overlap. If this happens:

1. Answer only what was asked.
2. Reply quickly and from all authors' agreement.
3. Give the missing step in a few lines, or say honestly that there is a gap.
4. Do not attach a rewritten paper unless asked.

Invented example:

> Question: does Lemma 6 need distinct edge weights? Answer: it uses a strict total order on edges. Ties are broken by edge identifier, which preserves the cut property used in line 3 of the proof. We will state this in the preliminaries.

## If you find an error yourself

Tell the chairs early, say which statements are affected and which survive. A voluntary correction costs less than a reviewer's discovery, and far less than an error in published proceedings.

## After notification: answering the reviews in the text

For an accepted paper, make a response file for your own team:

| Comment | Action | Lines used |
|---|---|---|
| "Define adversary in Theorem 2" | Added | 2 |
| "Compare with sampling approach" | Added paragraph | 9 |
| "Experiment on road networks" | Not done: say why in text | 3 |

The line column forces the trade-off, since requested additions have to fit.

## After rejection: the next version

Write a short change note for yourself, and for the next venue if it asks about history:

- each substantive criticism, in neutral words;
- what changed, or why nothing did;
- what is new beyond the criticisms.

Do not copy confidential review text into public documents.

## Tone, if any channel exists

| Instead of | Write |
|---|---|
| "The reviewer failed to notice" | "This is in lines 210 to 214; we will move it earlier" |
| "Obviously correct" | The argument itself |
| "We disagree" | The fact that settles it |

## A misread simplicity claim (Track S)

If a reader says your proof is the same as a known one, the useful reply, whether to a chair now or in a revision later, is a side-by-side list of the steps: which ingredients the old proof needs that yours does not. If you cannot produce that list, the reader was right.

## AI tools and confidential text

Reviews concern unpublished work. Be careful where you paste them, and verify any drafted technical answer yourself; you are the one accountable for it.

## Output

```text
[Channel] none stated / opened by <message, date>
[Questions received] <list>
[Answers] <one per question, with line reference>
[Revision tasks] <list with line cost>
```

## Reverify each cycle

- Whether the new call or EasyChair introduces a rebuttal.

---
name: ccc-review-process
description: Use when thinking about how a CCC committee reads ten pages and a video, when an interview is requested, or when a decision arrives. Does not write replies.
---

# CCC review process

Use this in February to prepare, and on 30 April.

Call: https://computationalcomplexity.org/Archive/2027/cfp.html

## How it works

Submissions with names. Committee and outside reviewers, who recuse themselves in conflicts. Ten pages, video, and as much of the rest as they choose. Reviewers may use AI assistance to check technical claims such as proofs, references, and consistency. The assessment of novelty, significance, and interest is the reviewer's own. The committee may request an interview with one or more authors. No rebuttal phase is described.

## Three readers

| Reader | Reads | Decides on |
|---|---|---|
| Expert in your line | Everything, with a pencil | Correct? New? Hard? |
| Neighbour | Ten pages, video | Would I use this? |
| Committee member from afar | Two pages, the neighbour's opinion | Is it interesting? |

The third is the majority. Pages 1 and 2 and the first four minutes of the video are for that person.

## Interviews

Purpose: the contents of the submission. Prepare as for a thesis defence of one hour:

1. State the main theorem without paper, with quantifiers.
2. Prove the smallest case on a blank page.
3. Explain the obstacle and why the naive repair fails.
4. Any lemma by number: statement, where used, idea of proof.
5. Which constants depend on what.
6. What was done with AI tools, concretely.
7. Relation to concurrent work.

Any author may be asked. Those who cannot do 1 to 4 should study, since they have certified it. Be calm: "I need a minute" is a fine answer.

## Decision

**Accepted.** Reviews often contain the simplification which you missed. Use it, with thanks. A select number are invited to the special issue of ToCT, and best papers to JACM.

**Rejected.** Read for the sentence about interest. In this field correct papers are refused for "incremental", "expected", "too specialized", "technique known". Decide:

| Reason | Do |
|---|---|
| Error | Withdraw public versions, or mark them |
| Not seen as interesting | Rewrite pages 1 and 2, a new question first |
| Known technique | Say what did not suffice, or accept a smaller venue |
| Parameters | Improve or explain the regime |
| Unreadable overview | Smallest case |
| Fine but many good papers | Next: RANDOM, MFCS, ITCS, ICALP, a journal directly |

The paper is public, therefore update the posted version soon.

## Output

```text
[CCC reading] third reader's pages ready <yes>
[Interview drill] each author: 1..7 passed <list>
[Decision] <x> · [Reason] <sentence>
[Simplification offered] <x>, used
[Public version] updated <date>
[Next] <venue, date> / journal
```

## Reverify each cycle

- Whether a rebuttal exists, interview practice.

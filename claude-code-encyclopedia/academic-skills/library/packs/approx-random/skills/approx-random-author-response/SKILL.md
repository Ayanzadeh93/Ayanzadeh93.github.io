---
name: approx-random-author-response
description: Use when someone asks about an APPROX/RANDOM rebuttal or wants to react to reviews: no response phase is described, so this covers chair questions, self-found errors and revision planning. Does not invent a channel.
---

# APPROX/RANDOM author response

## No rebuttal in the published schedule

The 2026 dates are submission, notification and camera-ready. Neither the call nor the conference pages describe an author response. Plan on none, and write the submission so it answers objections in advance. If a later edition adds one, follow its instructions.

Source: https://randomconference.com/random-2026-home/

## Answering objections before they are raised

Put one short paragraph in the front for each likely doubt:

| Doubt | Paragraph to include |
|---|---|
| "Why does the obvious rounding not work?" | A small instance where it loses |
| "Is this not implied by the general theorem of X?" | The hypothesis of X your setting violates |
| "Is the dense or random assumption too strong?" | What remains hard under it |
| "Is the improvement only numerical?" | The new structural lemma behind the constant |

## If a chair or reviewer question arrives

Occasionally a chair forwards a technical question. Answer the question only, in a few lines, with the agreed view of all authors, keeping any anonymity the process still requires. Invented example:

> The question is whether Lemma 4.2 survives parallel edges. The degree used there counts multiplicity, and the matrix concentration step needs only bounded spectral norm per edge, which still holds. We will add a sentence.

## If you discover a mistake while waiting

Tell the program chair. State precisely what fails, what still holds, and whether the main theorem changes. If the main result is lost, withdraw; an incorrect paper in the proceedings is much harder to repair.

## After an acceptance

Reviews still deserve a reply, made in the paper:

1. List every remark.
2. Mark: fix in camera-ready, fix in full version only, or decline.
3. For declines, write down why so coauthors agree.

## After a rejection

Give yourself a day. Then separate remarks about truth from remarks about taste. Repair the first completely. For the second, decide which audience you are really writing for; a switch between an approximation audience and a randomness audience changes which parts of the story lead.

## Words that do not help

| Avoid | Prefer |
|---|---|
| "The reviewer did not read page 14" | Move the point into the first ten pages |
| "This is well known" | Cite it |
| "Trivially" | Write the line |

## Keeping confidences

Do not quote reviews publicly. Be careful about putting them into external tools. You are responsible for any technical claim you send, however it was drafted.

## Output

```text
[Channel] none stated / chair question on <date>
[Answer] <lines, lemma reference>
[Errors found] <none / description, impact>
[Revision list] <camera-ready / full version / declined>
```

## Reverify each cycle

- Whether a response period appears in dates.

---
name: oopsla-review-process
description: Use when reading OOPSLA reviews before any rewrite. Explains early rejection, the four outcomes, and what a revision must contain. Separates a factual error from a preference. Does not draft the response.
---

# OOPSLA review process

Use this before `oopsla-author-response`.

Process: https://2027.splashcon.org/track/splashoopsla2027

## How the decision is made

A paper may start with two reviewers. If both judge it clearly below the bar, with high confidence, it can be rejected there, with no third review and no response. Any paper that goes to full review gets at least three reviews and a response. The committee then gives one of four outcomes. There is no conditional accept: since OOPSLA 2026 it is merged into minor revision.

Reviews must reflect the reviewer's own reading. Reviewers may not upload any part of your paper to third-party AI services. Associate chairs check reviews and can replace them. If one does not engage with your paper, say so in the response, with the evidence. The chairs say they will investigate.

## Sort each comment

| Kind | Test | What to do |
|---|---|---|
| Factual error | A line in the paper already contradicts it | Quote the page and line |
| Missing evidence you have | It is in your ledger | Report it, with the run |
| Missing evidence you lack | It is not | Say so. Offer a narrower claim |
| Unclear | Two readers misread the same place | Give the rewritten sentence |
| Scope doubt | It asks where the PL is | Answer first. This one ends papers |
| Preference | Another author could choose otherwise | One line, or nothing |
| Did not read | The comment fits any paper | Tell the chairs, calmly, with two specifics |

Rank by what could move the outcome between reject, major, and minor. Not by which comment stings.

## Reading the outcome

- **Minor revision.** Specific suggestions, expected to fit the revision window. The committee likes the work.
- **Major revision.** Required items plus broader comments, for the next round only. For papers carried over from last year, the FAQ says reviewers are strongly discouraged from a second major revision.
- **Reject in Round 1.** Not Round 2 of the same year. The chairs decide what is substantially similar, so a new title does not help.

For any revision you will owe two documents: an explanation of how each comment was addressed, and a PDF diff unless that is impossible. Start the list now, while the comments are fresh.

## Output

```text
[OOPSLA reviews] R<round> · <n> reviews
[Can change the outcome] <reviewer: comment> in order
[Factual errors] <reviewer: page and line>
[Evidence we have] <comment: ledger row>
[Evidence we lack] <comment: narrower claim>
[Review concern for the chairs] <reviewer and two specifics, or none>
```

## Reverify each cycle

- The early rejection rule.
- The four outcomes and who may revise when.
- The reviewing standards paragraph.

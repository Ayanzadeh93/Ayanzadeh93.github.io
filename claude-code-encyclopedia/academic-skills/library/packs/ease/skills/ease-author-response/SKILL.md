---
name: ease-author-response
description: Use when answering EASE criticism without a rebuttal phase: in the method text, in a cover note elsewhere, and in the final version. Quotes the standard. Does not argue taste.
---

# EASE author response

Use this before January, after March, and again when resubmitting.

Call: https://conf.researchr.org/track/ease-2027/ease-2027-papers

## No rebuttal is announced

Therefore the answer stands in the paper, as reasons. Standards-based review accepts a deviation with a reasonable justification. The form:

```text
Attribute   Justifies sample size
We did      22 interviews, stopped when three in a row gave no new code for RQ1
Because     the question is about range of practices, and not about frequency
Therefore   we make no claim about how common they are (Sec. 6)
```

Fold into a paragraph of three sentences. Do this for each attribute at which a reviewer could say no. Ten such paragraphs fit in a page and a half and they are the best use of that space.

## Usual doubts

| Doubt | Reason that holds | Reason that does not |
|---|---|---|
| Students | Population of interest is novices; or comparison with professionals cited | Convenient |
| Small sample | Information power, precision shown | Others did so |
| Self-report | Construct is perception | No time for logs |
| One company | Case chosen for x, theory transfer | Access |
| No significance | Interval and bound of relevance | Underpowered, so maybe |
| Own labels | Two blind raters, agreement per class | Author is an expert |
| LLM labels | Agreement with people per class, effect on result | Widely used |
| GitHub only | Claim limited to it | Represents all |
| No theory | Exploratory by intent | Not needed |
| Old data | Phenomenon stable, checked on sample of now | Cost |

## After a decision

Camera-ready: table of comments, change or reason, kept in the package as `REVIEW_RESPONSE.md` if you want. Small corrections, no new analysis, unless an error was found: then tell the chairs.

## Elsewhere

In a journal letter: attribute, criticism, change, page. Quote the standard where a criticism is listed as invalid, once, without triumph. Editors of the field know it.

## Disagreement about tradition

A positivist reviewing grounded theory, or the reverse. Name the tradition in the paper's first method sentence with a reference, use its criteria, and never mix "external validity" into a constructivist study to please.

```bash
T=reasons.txt; test -s "$T" || { echo "STOP: write reasons.txt (blocks: Attribute, We did, Because, Therefore)"; exit 1; }
for k in '^Attribute' '^We did' '^Because' '^Therefore'; do echo "$k $(grep -cE "$k" "$T")"; done
grep -nEi 'limited time|convenien|as (is )?common|other (papers|studies) (also )?d(o|id)' "$T" && echo "LOOK: not a reason"
```

## Output

```text
[EASE reasons] attributes at risk <n>, paragraphs <n>
[Not reasons removed] <n>
[Tradition] named with reference, criteria consistent
[After decision] comments <n>: changed <n>, reason <n>
[Error found] told chairs <date> / none
```

## Reverify each cycle

- Whether a response phase is introduced.

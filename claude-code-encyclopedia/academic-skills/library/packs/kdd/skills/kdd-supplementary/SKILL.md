---
name: kdd-supplementary
description: Use when splitting a KDD paper from material reviewers may skip. The main file has to carry the claim. Does not raise the page cap.
---

# KDD supplementary material

Use this to decide what leaves the main file. Do not use it to hide a weak result.

The appendix is unlimited at submission and may not be read. At camera-ready it shares 3 pages with the references. Do not leave the only proof there.

Stored rule: KDD 2026 research track: one PDF, ACM sigconf, anonymous, review. Eight content pages, then references and an optional appendix with no page limit. The first 8 pages must be self-contained. Reviewers are not required to read past them. Camera-ready is 12 pages of which 9 are content, so references and the appendix together are limited to 3 pages in the proceedings. A resubmission adds a one-page change summary as the first page. That page is not part of the 8. A longer summary is a violation. Confirm the year.

## How to split

1. List every theorem, table, and attack in the draft.
2. Mark the ones the claim sentence needs. Those stay in the main file.
3. Mark the ones a reviewer can skip. Those may move, if the call allows an appendix.
4. If the call says the appendix is not published, treat it as review-only. Do not leave the only proof there.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| The claim's theorem, attack, or table exists only in the extra file | Reviewers can miss the contribution | Move it into the main file or narrow the claim |
| The extra file is used to dodge the page cap | Over length in substance | Cut the main file honestly |
| An appendix the call says is not published, holding the only proof | The published paper will not contain it | Move the needed argument before camera-ready |
| A link that adds results the PDF does not contain | The paper is not self-contained | Put the result in the PDF or delete the claim |

## Output

```text
[KDD supplementary] yes/no
[Moved into the main file] <list>
[Left in the extra file] <list>
```

## Reverify each cycle

- Whether appendices count toward the page limit this year.
- Whether reviewers are told they may skip them.
- Whether the appendix is published.

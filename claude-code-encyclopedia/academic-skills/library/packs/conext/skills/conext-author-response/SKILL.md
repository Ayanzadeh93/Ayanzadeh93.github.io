---
name: conext-author-response
description: Use when preparing the CoNEXT one-shot major revision package of revised paper, cover letter, and marked version. There is no pre-decision rebuttal. Does not run the new experiments.
---

# CoNEXT author response

Use this only after a one-shot major revision decision. The call has no rebuttal before decisions, so there is nothing to answer earlier.

Call: https://conferences.sigcomm.org/co-next/2027/#!/cfp

## Due

| Round | Revision | Final decision |
|---|---|---|
| December 2026 | 28 May 2027 | 21 June 2027 |
| June 2027 | 12 November 2027 | 14 December 2027 |

Three files: the revised paper, a cover letter explaining the differences, and a version with changes since the first submission clearly marked. Detailed instructions come with the decision and win over this page.

## The letter

The same reviewers judge it, mainly on whether the listed requirements are met. Order the letter as their list is ordered.

```text
Requirement 2 (quoted in full)
  Done. Section 5.3, Figure 9, page 12.
  We added the competing-flow experiment at 10 and 100 ms. At 100 ms our gain
  falls from 31% to 12%. Abstract and Section 1 now state both.
```

Replace the numbers with yours. The pattern is: quote, done or partly, place, what came out, and what changed elsewhere because of it. The last part is what authors forget. A bad result reported in section 5 with the old abstract on page 1 reads as hiding.

For anything partly done: what you did, what stopped you, evidence that the remainder would not change the claim.

Then a short list of other changes, so nothing surprises them. Keep it small. New claims invite new review, and reviewers also weigh the merit of the revision on its own.

## The marked version

```bash
git show submitted:main.tex > /dev/null   # you tagged the submission, or find the commit now
git worktree add ../first submitted
(cd ../first && latexpand main.tex > ../first.tex); latexpand main.tex > ../second.tex
cd .. && latexdiff --type=CFONT first.tex second.tex > marked.tex && latexmk -pdf marked.tex
```

Open every page. Changed figures are not marked by the tool: put a note in each caption. Deleted claims should be visible as deletions.

## Still anonymous, still under review

The package stays double-anonymous unless the instructions say otherwise. The paper cannot be elsewhere meanwhile, unless you withdraw it. Update the ethics statement if new experiments touch users, update the artifact summary, and submit the new `.bbl`.

## Before sending

Give letter and list, without the paper, to a colleague. They should be able to say for each requirement whether it is met. Then give them the paper and have them find each place cited.

## Output

```text
[CoNEXT revision] due <date AoE>
[Requirements] met <n> · partly <n> · not <n>
[Letter] same order as list: yes/no · places verified: <n of n>
[Bad results] <result> -> claims edited at <places>
[Marked copy] figures noted, deletions visible: yes/no
[Unasked changes] <list, short>
```

## Reverify each cycle

- The instructions sent with the decision, the files required, and the dates.

---
name: ipdps-supplementary
description: Use when an IPDPS draft overflows ten pages and you are tempted to attach proofs, tables or code: what is not allowed at submission and what may follow acceptance. Does not grant exceptions.
---

# IPDPS supplementary

## The rule is short

No supplementary sections or appendices are allowed beyond the stated page limit during the submission phase. A paper that does not comply is subject to administrative rejection.

## So where does the overflow go?

| Overflow | Action |
|---|---|
| Long proof | Keep the invariant and the hard step; state that routine cases follow, only if they truly do |
| Extra inputs | Summarise as a distribution plot with all instances |
| Parameter sweep | One panel at the sensitive range, one sentence for the flat rest |
| Pseudocode of helpers | Describe in prose |
| Build details | Save for the AD after acceptance |
| Extended study | A later journal version |

## Links are not a loophole

A link to an anonymous page with extra results invites reviewers to read material outside the limit, and the arXiv paragraph of the call says reviewers consider only the material in the submitted paper. Treat anything linked as unread, and check that no link identifies you.

## A conventional appendix inside the limit

The guidance in the linked IPDPS26 reproducibility repository says a conventional appendix may be part of the manuscript if it counts toward the page limit, and that the AD/AE appendices must not be used for extra material such as mathematical proofs. It also says the paper must be self-consistent and should not forward-reference figures or tables in the AD/AE appendices. That repository was written for 2026 and is linked from the 2027 page as a sample.

Repository: https://github.com/IPDPS/ipdps26-repro/

## Cutting plan

```text
1. Remove anything a parallel computing reviewer already knows.
2. Merge figures that share an x axis.
3. Move implementation trivia out; keep what changes a number.
4. Shorten captions to the finding.
5. Recount pages after floats settle.
```

## Check for pointers to nowhere

```bash
F=paper.pdf
command -v pdftotext >/dev/null || { echo "STOP: pdftotext missing"; exit 1; }
t=$(pdftotext "$F" - 2>/dev/null); [ -n "$t" ] || { echo "STOP: cannot read $F"; exit 1; }
echo "$t" | grep -niE 'supplement(ary|al)|online appendix|extended version|technical report' || echo "no outside pointers"
```

A hit is not automatically wrong, but each one deserves a decision.

## After acceptance

The revised or final version gains the AD, and optionally the AE. The call does not state on the pages read whether they count against the ten pages of the camera-ready; wait for the camera-ready instructions.

## The revision round

For a revise decision, the new version comes with a cover letter. The pages read do not give a page limit for the revision or the letter. Assume ten pages still applies unless the decision message says otherwise, and ask the chairs if reviewers requested material that cannot fit.

## Output

```text
[Over by] <pages or none>
[Cuts] <list>
[Outside pointers] <n, each decided>
[Post-acceptance material] AD <planned>, AE <yes/no>
```

## Reverify each cycle

- Appendix rule and whether AD/AE count at camera-ready.

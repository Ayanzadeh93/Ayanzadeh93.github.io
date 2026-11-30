---
name: oopsla-related-work
description: Use when writing OOPSLA related work. Compares by what each system can express, prove, or run, keeps self-citation in the third person, and verifies that every reference exists. Does not anonymize the rest of the paper.
---

# OOPSLA related work

Use this for the comparison section and the bibliography.

Policy page: https://2027.splashcon.org/track/splashoopsla2027

## Build the comparison

Choose the three to six closest papers and compare on axes a PL reader uses: what programs are accepted, what is guaranteed, what the user has to write, what it costs at compile time and run time, and what was mechanized. A table of those axes is better than a paragraph per paper. The other column must be fair enough that its authors would sign it. They may be your reviewers.

Search the PACMPL issues (OOPSLA, PLDI, POPL, ICFP) for the last three years, then ECOOP, TOPLAS, and the software engineering venues if you make a tool claim. Follow the citations of the closest paper forward.

## Concurrent and overlapping work

The call wants closely related submissions disclosed even when the overlap is partial, including your own papers that are under review or recently accepted elsewhere. Submitting overlapping papers without cross-referencing them is called unethical, and can lead to rejection or sanctions after acceptance. An anonymous citation still has to let the reviewers judge the overlap. Ask the chairs how to supply it if a citation would identify you.

A workshop paper you are extending is treated like other prior work. The FAQ adds one thing: change the title so the two are not linked directly.

## Anonymous self-citation

Third person, with the reference left complete. Do not write "anonymous" in place of an entry if the paper is needed to judge the work. If your system is already known, refer to it as someone else's. You do not have to rename it.

## Failures

| Finding | Result | Fix |
|---|---|---|
| A reference that does not exist | Grounds for desk rejection, with automated checks | Resolve each DOI or open each page |
| A real paper with wrong authors or year | Looks invented to the same check | Copy the entry from the publisher |
| The closest paper missing | Novelty cannot be judged | Add it, even when it hurts |
| Your own overlapping submission not disclosed | Rejection or sanctions | Disclose it |
| "We build on our tool [3]" | Identity | "Jones et al. [3] present" |

## Output

```text
[OOPSLA related work] closest: <3 to 6>
[Axes] <list>
[References verified] <n of n> · unresolved: <list>
[Overlap to disclose] <list or none>
[Self-citations in third person] yes/no
```

## Reverify each cycle

- The novelty section and SIGPLAN's republication policy it links.
- The reference-check sentence under generative AI.

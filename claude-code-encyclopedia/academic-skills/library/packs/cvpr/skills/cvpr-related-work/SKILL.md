---
name: cvpr-related-work
description: Use when writing or auditing CVPR related work. Covers this venue, ICCV and ECCV, the closest system, and double-blind self-citation. Does not survey a whole field.
---

# CVPR related work

Use this only for the literature section and the citations it depends on. Do not rewrite the method or the experiments here.

## What to retrieve

Keep a paper only if you can finish the sentence "they do not do this." Search in this order:

1. CVPR papers from the last three years on the same visual task.
2. ICCV and ECCV on that task. WACV if the contribution is an application.
3. The method this paper extends, including the authors' own prior work.
4. The closest competing system, even if it makes this paper look smaller.
5. One foundational citation. Not a history chapter.

A paper that only shares a keyword is not related work.

## Double-blind citation

While the copy is under review, cite the authors' own papers in the third person. "Our CVPR 2024 paper" identifies them. "Smith et al. showed" does not, if Smith et al. is accurate.

An arXiv preprint is not a CVPR paper. If the text says "as shown at CVPR", check the venue field before leaving it.

Verify every kept citation against the real title, authors, year, and venue. If you cannot, mark it unverified. Do not invent a BibTeX entry.

## Desk-reject and review risks

| Finding | Result | Fix |
|---|---|---|
| "Our previous work" or an identifying project URL | Anonymity failure. Can be a desk reject | Third person, and move the URL to camera-ready |
| Closest competing paper missing | Reviewers assume you did not look | Add it and say what it does not do |
| "We are the first" with no search note | The claim is unsupported | Name what was searched, or delete "first" |
| A cited "CVPR" paper that is a workshop or an arXiv preprint | The shelf is wrong | Correct the venue or move the citation |

## Output

```text
[CVPR related work] ready / gaps
[Closest paper] <citation> — does not: <one clause>
[Self-cites in third person] yes/no
[Unverified citations] <list or none>
[Identity phrases still in the section] <list or none>
```

## Reverify each cycle

- The current anonymity rule for self-citation and for arXiv.
- Whether a supplementary file may contain a non-anonymous bibliography. Assume it may not until the call says otherwise.
- The sibling meeting this year, ICCV or ECCV, so the shelf is the one reviewers just attended.

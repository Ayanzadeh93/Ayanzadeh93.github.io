---
name: fc-related-work
description: Use when positioning a Financial Cryptography submission against academic papers, preprints, protocol documentation and deployed practice, while keeping the text anonymous. Builds comparisons. Does not invent citations.
---

# Financial Cryptography related work

## Four shelves to search

1. Archival security and cryptography venues, including past FC proceedings in LNCS and the FC workshops.
2. Preprint servers. The call itself names the Cryptology ePrint Archive and arXiv, and much ledger work appears there first.
3. Economics and finance literature, where mechanisms such as auctions, market making and bank runs have long histories under other names.
4. Practitioner material: protocol specifications, improvement proposals, audit reports, incident write-ups, forum threads.

A paper that searches only shelf one often rediscovers something from shelf three or four.

## Citing non-archival sources

Cite them when they are the real origin of an idea or the only description of a deployed system. Give author or organisation, title, URL, and the version or access date. Mark clearly what has not been peer reviewed. Do not let a blog post carry a security claim.

## Comparison table

Reviewers want to see what your work does that the closest ones cannot. Compare on properties, not praise.

| Work | Adversary assumed | Property | Extra trust | Cost measured on |
|---|---|---|---|---|
| Prior scheme 1 | <model> | <property> | <committee, TEE, oracle, none> | <setting> |
| Prior scheme 2 | <model> | <property> | <...> | <setting> |
| This paper | <model> | <property> | <...> | <setting> |

Fill every cell from the source itself. If a work does not state a cell, write "not stated" and do not guess in its favour or against it.

## Concurrent work

In fast areas two groups often find the same attack. Describe overlap plainly, say when each appeared in public if you know, and state the difference. Do this without saying which one inspired you in a way that identifies you.

## Your own earlier work

The call requires anonymised submissions with no obvious references, and says that non-anonymous versions online are acceptable. Cite your prior papers in the third person like anyone else's. Do not write "we extend our earlier protocol". If your preprint of this same paper is public, you are not obliged to cite it.

## Overlap rule

FC treats submission of work that substantially overlaps with something under review at, or accepted to, another peer-reviewed venue with proceedings or a journal as double submission, which the call labels serious research fraud. Technical reports and ePrint copies are fine. A workshop paper with proceedings is not outside this rule: ask the chairs if you are extending one.

## Verification pass

For each reference: the paper exists, the venue and year are right, you have read the part you cite, and the published version is cited when there is one. Check every theorem you attribute against its conditions. Generated reference lists must be checked entry by entry by a person.

## Output

```text
[Closest works] <3 to 6, one-line difference each>
[Shelves searched] archival / preprint / economics / practice
[Cells not verified] <list>
[Anonymity] self-citations in third person: yes / fix <lines>
[Overlap risk] none / ask chairs about <item>
```

## Reverify each cycle

- Dual submission wording, preprint allowance.

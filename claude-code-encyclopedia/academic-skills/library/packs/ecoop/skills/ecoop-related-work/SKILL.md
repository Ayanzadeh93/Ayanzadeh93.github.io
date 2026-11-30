---
name: ecoop-related-work
description: Use when comparing an ECOOP paper with other languages, calculi, tools, or a replicated study, including your own past systems under double-anonymous rules. Does not evaluate.
---

# ECOOP related work

Use this to write differences that a specialist would accept.

Call: https://2027.ecoop.org/track/ecoop-2027-technical-papers

## Distinguish by a program

The sharpest comparison in this field is a program that one system accepts and the other does not, or on which they give different answers. For each close rival find it. There are three cases:

1. You accept it and they reject it. Show it. Say whether they reject it for a reason you gave up.
2. They accept it and you reject it. Show this as well. Reviewers know it.
3. Same programs, different cost (annotations, inference time, trusted code, run-time checks). Give the numbers.

If no program separates the two, the difference is in the proof, the implementation, or the presentation. Then say that.

| System | Accepts P1 | Accepts P2 | Annotations | Guarantee | Mechanized | Implementation |
|---|---|---|---|---|---|---|

## Check by running

Download the tool and try the program. Papers describe an ideal, and current releases have moved. Give version and flags. Where no tool exists, write the derivation, or its failure, in the supplement.

## Old ideas under other names

Ownership, capabilities, regions, linearity, uniqueness, permissions, and borrowing overlap. So do mixins, traits, roles, and delegation; contracts, refinement types, and gradual verification; tracing, partial evaluation, and staging; effect systems, coeffects, and capabilities again. Before claiming novelty, write the translation of your construct into the two nearest families. If the translation is easy, the paper is about why it is worth doing here.

ECOOP has its own archive since 1987. Search it. Reviewers have.

## Replications

Table: original claim, population, instrument, analysis, what you changed, why that tests the claim. Separate reproduction (same data) from replication (different context), because the category is defined by the second.

## Your own work

Third person, cited fully. Three special situations from the FAQ:

- **Built on your named system.** Do not rename it.
- **Workshop version.** If it was published, cite it in third person and explain the delta, and the submission is judged on that delta. If it was only a talk, do not cite. Tell the chairs in "Confidential Comments for the Program Chairs" in HotCRP.
- **Others cite your unpublished preprint, or your unpublished technique was used in your earlier papers.** The FAQ gives no general answer: ask the chairs. Ask two weeks early.

## Concurrent papers

Submissions must follow the SIGPLAN Republication Policy and the ACM plagiarism policy. Bring simultaneously submitted related papers to the attention of **all relevant** chairs. If they are judged duplicates, you are asked to withdraw all but one. If unclear, each committee evaluates on the assumption that the other will be accepted. So write the paper such that it stands after subtracting the sibling.

## Posting and talking

Home page, repository, arXiv: allowed under any title, before or after the deadline. Not allowed: contacting unconflicted committee members about it, major mailing lists of the community, social media with wide spread.

## Output

```text
[ECOOP related] rivals <n>, separating program <n of n>
[They accept, we reject] <program>
[Run, with version] <n> · [By derivation] <n>
[Nearest families] <two, translation easy/hard>
[Own work] third person, names kept, workshop delta / confidential comment
[Siblings under review] chairs told / none
[Publicity] none on lists or social media
```

## Reverify each cycle

- FAQ answers and the republication text.

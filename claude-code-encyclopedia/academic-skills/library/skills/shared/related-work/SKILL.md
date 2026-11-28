---
name: related-work
description: Draft a related-work section that places a paper against the last few years of its venue and the sibling venues a reviewer will know. Use before submission, especially when the risk is a thin or mis-aimed literature review.
---

# Related work

## When to use

The user has a claim and a venue, and the related-work section is missing, generic, or a list of papers with no contrast.

## Workflow

1. Write the claim in one sentence. Every paragraph has to change how that claim looks.
2. Search five lanes. Stop when a lane has nothing real to cite. Do not pad it.
   - This venue, about the last three years.
   - Sibling venues. For vision that is CVPR, ICCV, and ECCV. For ML that is NeurIPS, ICML, and ICLR. For HCI that is CHI, UIST, CSCW, and ASSETS when the work is about access.
   - The method family, including the paper this work most directly extends.
   - The closest negative result or competing system.
   - One foundational citation, not a history chapter.
3. For each paper kept, record: what it does, what it does not do, and the difference in one clause. Drop papers that only share a keyword.
4. Order paragraphs by the reviewer's question, not by year. Typical order: problem setting, closest systems, why those systems are not enough, what this paper changes.
5. Cite the closest work in the third person, including the authors' own prior papers, until the venue says camera-ready copy may name them.
6. Verify every citation against the real paper title, authors, and year. If a reference cannot be checked, mark it unverified. Do not invent BibTeX.

## Output

- A short table: paper, what it does, the gap this paper uses.
- Prose of the related-work section.
- A list of citations that still need to be checked.

## Do not

- Start with "Recently, deep learning has..."
- Claim to be the first without a search note that says what was searched.
- Hide the closest competing paper.

## Sources

The venue-plus-sibling-venue search is adapted from conference related-work skills, including the CHI related-work skill, which treats a thin literature review as a desk-reject risk. Verify the current venue policy before repeating that consequence.

- https://github.com/brycewang-stanford/Awesome-Journal-Skills
- https://github.com/KalarisLabs/research-agent-skills

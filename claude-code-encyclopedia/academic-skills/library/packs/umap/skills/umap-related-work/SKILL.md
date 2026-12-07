---
name: umap-related-work
description: Use when positioning UMAP work in user modeling, recommender, HCI and learning literature, writing anonymous self-citations, handling preprints and fitting references in two pages. Does not search for you.
---

# UMAP related work

## Four streams worth checking

1. UMAP and its predecessors, plus the journal User Modeling and User-Adapted Interaction, for the classic notions: overlay and stereotype models, open learner models, scrutability.
2. Recommender systems work for the algorithmic neighbours.
3. HCI work on control, transparency, reliance and how people perceive personalisation.
4. The application domain: education, health, tourism, accessibility.

Many ideas recently framed around language model memory have precedents in user modeling. A reviewer from this community expects you to know that a persistent profile is a user model.

## Two reference pages is a real constraint

Long and short papers both get at most 2 pages of references. In the sigconf style that holds a limited number of entries, so choose:

| Keep | Drop |
|---|---|
| the origin of a construct you use | strings of five citations for a commonplace |
| every baseline and dataset | tool citations that add nothing |
| the closest three or four competitors | surveys that duplicate each other |
| validated questionnaires you administered | |

Do not shrink the bibliography font to fit.

## Reference integrity

Submissions with fabricated, hallucinated or non-existent references are desk rejected, whether or not AI tools were involved. Verify each entry at its source.

```bash
f=refs.bib
[ -r "$f" ] || { echo "STOP: cannot read $f"; exit 1; }
a=$(grep -ciE '^[[:space:]]*@(article|inproceedings|book|incollection)' "$f")
d=$(grep -ciE '^[[:space:]]*doi[[:space:]]*=' "$f")
echo "$a scholarly entries, $d with a DOI; open the others by hand"
```

A DOI field is not proof either: follow it and compare title and authors.

## Anonymous self-citation

Write about your earlier work in the third person. Review materials must not link to a non-anonymous preprint of this submission. Naming a company or organisation that supplied data, hosted the study or ran the deployment is allowed if it does not imply that the authors work there.

## Preprints

You may post and update preprints, with names, before and during review. This is neither prior publication nor dual submission, and you need not change title or abstract. Reviewers are told not to seek identities, and only the submitted version and official materials are evaluated. Simultaneous submission to another venue remains forbidden.

## Reusing your own text

Submissions are checked with an automated originality tool. If you reuse non-novel text, such as a dataset or algorithm description, cite the source publication. Questions about reuse or overlap should reach the program chairs at least a week before the deadline, which for 2027 means by about 22 January.

## Structure that argues

End each paragraph with what is still unknown about modeling or adapting to the user, and make your research questions the list of those endings.

## Output

```text
[Streams covered] UMAP/UMUAI, recsys, HCI, domain
[Reference pages] <n>/2
[Unverified entries] <list>
[Self-citations] third person yes / no
[Text reuse] cited yes / no
```

## Reverify each cycle

- Reference cap, preprint and reuse rules.

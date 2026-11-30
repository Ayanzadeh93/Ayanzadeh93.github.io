---
name: recsys-related-work
description: Use when writing RecSys comparison and citations, mindful of the field's record on weak baselines. Picks opponents, aligns protocols, and cites anonymously. Does not run them.
---

# RecSys related work

Use this for choosing and describing what you compare with.

Call: https://recsys.acm.org/recsys26/call/

## The field's memory

RecSys readers know the reproducibility studies showing that published gains vanish against tuned simple methods. A list of eight neural opponents from the last two years, with numbers close to each other, does not reassure them. Choose opponents by role:

1. **Non-personal**: popularity, recent popularity.
2. **Neighbourhood**: item-based, session-based.
3. **Linear**: shallow autoencoder or equivalent.
4. **Factorization**, with a modern implementation and a wide search.
5. **The best recent method** of your type, from its authors' code.
6. **Your method without its idea.**

State why each is there. The call's reproducibility section points to evaluation frameworks, https://github.com/ACMRecSys/recsys-evaluation-frameworks, and datasets, https://github.com/ACMRecSys/recsys-datasets, and warns that third-party implementations should not be assumed correct.

## Numbers that cannot sit together

Check before placing two results in one table: dataset version, filtering (k-core), rating threshold, split, candidate sampling, cut-off, metric definition, tie handling, seeds. Sampled metrics may rank methods differently from full ones. Copying a number from a paper that differs in any of these is not a comparison. Say "reported" and place it elsewhere.

## Describe by assumption

| Assumes | Papers | Breaks when |
|---|---|---|
| Feedback is preference | | Exposure decided it |
| Items persist | | News, jobs, live streams |
| One person per account | | Households |
| Text describes items | | Music, art, sparse text |
| Logged policy is known | | It seldom is |
| A model knows the catalogue | | Private or new items |

Fill it in. Your contribution should remove one row's assumption.

## Anonymous citing

Third person, full reference. Earlier non-anonymous work with significant overlap posted before the deadline must be disclosed on EasyChair, and the title and abstract must be distinct from it. An anonymous version may be posted at any time. No non-anonymous version during the review period. Violations may lead to desk rejection.

Reused text: the chairs check every paper with a tool. If you describe a dataset in the same words as your earlier paper, cite that paper as the source of the text, or rewrite.

Reproducibility papers: cite the reproduced work, and do not retell it. The study is the contribution.

## Output

```text
[RecSys opponents] non-personal, neighbour, linear, factorization, recent, ablated: <names>
[Implementation] authors' / framework <checked how> / ours
[Protocol equal] <n of 9 fields>
[Copied numbers] none in main table
[Assumption removed] <row>
[Overlap] disclosed on form: yes/no/na · title and abstract distinct
[Text reuse] cited or rewritten
```

## Reverify each cycle

- Preprint and plagiarism policies, and the framework lists.

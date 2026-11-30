---
name: asiaccs-supplementary
description: Use when dividing an AsiaCCS paper between 12 pages and 10 more for references and appendices, including the Open Science and Ethics appendices. Does not write them.
---

# AsiaCCS supplementary

Use this when arranging the last pages.

Call: https://asiaccs2027.cityu.edu.mo/call-for-papers/

## The 12 + 10

```text
1..12   text, figures, tables
then    bibliography                      \
        Open Science      (max 1/2 page)   |  up to 10 pages together
        Ethical Considerations (max 1/2)   |
        other well-marked appendices      /
```

Reviewers are not required to read appendices. The ACM format stays untouched: no font or margin change, and CCS concepts, keywords, and rights information **retained**. Authors used to `\settopmatter{printacmref=false}` for space: not here.

Both special appendices come after the references. A single page can hold them.

## What the twelve must hold

- threat model table
- the attack or the mechanism, enough to judge
- the main experiment, with denominators
- the adaptive attack on yourself
- limits, and who is not protected
- disclosure in a sentence, with a pointer to the ethics appendix

## What may follow

Proofs. Full lists of affected versions. Questionnaires and codebooks. Additional targets. Parameter sweeps. Prompt sets. Each has a sentence in the body that states its conclusion and points to it.

## What should not be there at all

Working exploits against unpatched systems. Keys, tokens, real addresses. Faces and handles. A list of vulnerable hosts.

## Getting to twelve

1. Background on the attacked technology: what the attack needs, nothing else.
2. Merge "overview" and "threat model".
3. Replace step-by-step screenshots by a diagram.
4. One running target. Others in a table.
5. Defences discussed: two that work and one that seems to and does not.
6. Related work by the table in `asiaccs-related-work`.
7. Results in text that repeat a table.

## The ten are not free

Ten pages of appendix cost a reviewer's goodwill. Four are normal. A long one suggests that the paper was written for another venue's limit.

## Output

```text
[AsiaCCS space] body <n> of 12 · after <n> of 10
[Open Science] <x> of half page, after references
[Ethics] <x> of half page, after references / not needed
[ACM block] CCS, keywords, rights kept · layout unchanged
[Body holds] threat, mechanism, main result, adaptive, limits, disclosure
[Sensitive material] none in appendices
```

## Reverify each cycle

- 12 + 10, appendix sizes, and their place.

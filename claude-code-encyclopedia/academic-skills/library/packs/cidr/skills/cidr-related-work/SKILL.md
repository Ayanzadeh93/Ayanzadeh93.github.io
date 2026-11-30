---
name: cidr-related-work
description: Use when citing in a CIDR paper where references count toward six pages. Finds who tried before, credits opponents, and fits it in a quarter page. Does not survey.
---

# CIDR related work

Use this for perhaps fifteen references.

Call: https://www.cidrdb.org/cidr2027/cfp.html

References are inside the six pages. At a quarter page you have room for twelve to eighteen entries. Choose by role.

## Roles

| Role | How many | Question |
|---|---|---|
| The belief's source | 1 or 2 | Where did people learn to think so? |
| Those who tried this | 2 to 4 | Why did it not take? |
| Strongest opponent | 1 or 2 | Who argues the contrary best? |
| The crack's data | 1 to 3 | Measurement, price list, incident |
| Closest current work | 2 to 4 | Who may be ahead of you? |
| Enabling change | 1 to 3 | Hardware, model, law, market |
| Your own systems | 1 or 2 | Only what the argument uses |

## Those who tried before

In data systems nearly every idea has been tried: database machines, object databases, stream engines, learned everything, query compilation, disaggregation, natural language interfaces. Somebody in the audience built it. Find the paper, say in one sentence why it failed, and in one why that reason is gone. This pair of sentences is worth more than a page of contrast, and forgetting it is the most embarrassing moment a CIDR talk can have.

Look in: CIDR since 2003, SIGMOD Record, the assessments and retrospectives of senior builders, VLDB industry papers, system documentation, deleted features in release notes, and the memory of older colleagues. Ask them. They enjoy it.

## Opponents

Quote their claim fairly and in full. Credit them for what is right. They may review it, and will certainly be in the room, which is limited in size and single-track.

## Openly yours

Single-blind: cite your systems by name and say "our". Cite the good and the regretted. Do not cite nine.

## Non-papers

Blog posts, talks, price pages, issue trackers, and court documents are legitimate evidence in this kind of paper. Give author, date, and archive link. Cloud prices change monthly.

## After acceptance

The final version has no limit, and can be significantly expanded. Keep a second bibliography file with what you had to cut. Restore it then, and thank those whom you could not cite.

## Output

```text
[CIDR references] <n>, roles filled <n of 7>, space <fraction of page>
[Tried before] <who, why failed> -> <why that reason is gone>
[Opponent] <who>, quoted fairly
[Own] <n>, good and regretted
[Non-papers] archived, dated <n>
[Cut list] saved for the final version
```

## Reverify each cycle

- That references still count in the submission and not in the final version.

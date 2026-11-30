---
name: wsdm-oral
description: Use when preparing a WSDM oral in Hong Kong. Uses the published session grid, the in-person rule, and one traced example. Does not design the poster.
---

# WSDM oral

Use this when your session is assigned.

Program: https://www.wsdm-conference.org/2027/program-overview.html · Rules: https://www.wsdm-conference.org/2027/registration.html

## What was published on 29 November 2026 (tentative)

Three research days, 16 to 18 February 2027, with nine paper presentation blocks: 10:30 to 12:00 (90 minutes), 13:30 to 15:00 (90 minutes), and 16:30 to 17:30 (60 minutes). The page does not give minutes per paper. Divide the block by the number of papers when the list appears, subtract a minute for the change of speaker, and confirm with the chair whether questions are inside.

An author presents on site. If none can, email early: the paper may be reassigned to a poster, after consultation and confirmation.

## The spine: one trace, four visits

Show the same query, session, or agent run four times.

1. **As users see it.** Nothing technical. Let people notice the failure.
2. **As current systems see it.** The scores, the features, the plan. Mark the wrong turn.
3. **As yours sees it.** Only the part that differs is in colour and bold.
4. **As evaluation sees it.** Where this trace falls in the distribution. Not the best example: say its percentile.

Between 3 and 4 put two slides: the protocol in one picture (time line with split, candidates, judgments) and the main result with its interval.

Finish with the group that got worse and the open ethical question. Audience members from industry will ask about both.

## Nine minutes or fifteen

Short slot: 1, 2, 3, result, worse group. Longer: add protocol, ablation of the most surprising part, and cost.

## Slides for a mixed hall

IR people ask about judgments, mining people about scale, NLP people about prompts, social scientists about people. Put one line for each on the protocol slide. Then nobody has to ask for it.

- Result lists: three items, large.
- Equations: one, read in words.
- Graphs of nodes and edges: only if a person can see the pattern.
- Generated text: highlight the claim, dim the rest.
- Never show a real user's query or post without permission.

## Questions

"Did you tune the baseline?" "Would a bigger model make this go away?" "How does position bias enter?" "What if sites block the agent?" "Can I have the data?" Prepare a slide for each.

## Output

```text
[WSDM talk] block <day, time> · minutes <n, from chair>
[Trace] <what>, percentile <x>, permission <ok>
[Visits] user, current, ours, evaluation: <ready>
[Protocol slide] judgments, scale, prompts, people: <4 lines>
[Worse group] shown: yes/no
[Presenter on site] <name>, backup <co-author>
```

## Reverify each cycle

- The program page, which was marked tentative.

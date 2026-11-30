---
name: cidr-writing-style
description: Use when writing a six-page CIDR paper that argues. Structures belief, crack, proposal, objection, and consequence, with names visible. Does not set type.
---

# CIDR writing style

Use this for the prose. CIDR papers are remembered by one sentence. Write it first and put it in the title or in the first paragraph.

Call: https://www.cidrdb.org/cidr2027/cfp.html

## Five movements

1. **The belief.** What everyone building data systems assumes, stated so that they nod.
2. **The crack.** One observation that does not fit: a measurement, a price, an incident, a user. Concrete, with a number.
3. **The proposal.** What to build instead. Architecture on half a page, in one figure with at most seven boxes.
4. **The objection.** The best argument against, in its supporters' words. Then your answer, with the smallest evidence. If part of the objection stands, say so.
5. **The consequence.** If this is right, what else changes: papers not worth writing, components that vanish, new problems. This is what the audience takes home.

Six pages divide well as ¾, 1, 1½, 1½, 1, with ¼ for references.

## Voice

Names are on the page, so write as people with a record: "We built two of these and regret both." Experience may be asserted with your name behind it, and must be specific: system, year, scale, what happened. Authority without detail reads badly.

Humour is tolerated. Sarcasm about named groups is not. The community asks authors to follow the inclusive writing guidelines linked from the call: https://dbdni.github.io/pages/inclusivewriting.html

## Verbs of risk

| Safe | CIDR |
|---|---|
| "We propose a framework" | "Optimizers should not see tables" |
| "improves by 23%" | "removes the reason for" |
| "extensive experiments show" | "one experiment was enough to change our minds" |
| "future work includes" | "if we are right, then" |
| "to the best of our knowledge" | say who tried and what stopped them |
| "paradigm" | the thing |

Be careful that strong verbs have a reason behind them. A provocation is an argument with a visible conclusion and not a mood.

## Evidence in proportion

Say what the evidence shows and what is conviction. "We measured X on one system. We believe Y because." Readers here accept conviction that is labelled.

## Demos

A demo submission is a video, or a description in at most six pages. Either must make the point that a paper could not: something the audience must see to believe. Write the script as an argument in the same five movements, two minutes.

## Generated text

The call has no AI policy of its own. Opinion papers polished by a model lose their voice, and voice is half the value. Check each reference yourself.

## Output

```text
[CIDR prose] sentence people will repeat: <x>
[Movements] belief, crack (number), proposal (boxes <n>), objection (in their words), consequence
[Conviction vs evidence] labelled: yes/no
[Voice] specific experience <x>
[Cut] framework, paradigm, future work
[Inclusive guidelines] read
```

## Reverify each cycle

- Community guidelines and any AI policy.

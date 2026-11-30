---
name: imc-review-process
description: Use when interpreting IMC early rejection, reviews, accept, one-shot revision with at most three requests, or rejection with a year of waiting. Does not write responses.
---

# IMC review process

Use this when mail arrives.

Call: https://conferences.sigcomm.org/imc/2027/cfp/

## How it runs

Several reviewing rounds. When reviewers agree on rejection the authors hear early (5 January, 19 May). Others continue, with a short rebuttal where scheduled. Decision: accept, one-shot revision, reject.

## Accept

Not final until the shepherd finds it acceptable: 17 March, 12 August. Papers of Cycle 1 may be listed as accepted.

## One-shot revision

Selective. It needs a champion among reviewers, **at most three** additions or changes, and agreement of the committee that if those are satisfied the paper deserves acceptance without doubt. Same reviewers. Requests may include new experiments with **specific results**, such as beating an alternative by a given margin. One round only.

Read the three requests as a contract with numbers:

| # | Request | Measurable? | Data exist? | Could come out otherwise? | Days |
|---|---|---|---|---|---|

The fifth column decides. If a result is required that you cannot guarantee, test on a sample in the first week. If it fails, withdraw, or ask through HotCRP what a negative result would mean. The paper counts as under review, so it can go elsewhere only after withdrawal.

Measurement papers have a special difficulty: "extend to a second country" may be impossible in two months, and "repeat the scan" gives different numbers. Answer by repeating anyway and showing old and new.

## Reject

About twelve months must pass since the last IMC deadline it went to. It covers short papers later extended. Choose: PAM (autumn), TMA, CoNEXT, SIGMETRICS, The Web Conference, a security venue. When it returns, the summary of issues travels with it.

## Reading reviews with the chain

Assign each comment to an arrow: vantage, packets, parser, rule, join, statistic, sentence. And to *ethics*, *so what*, *sharing*.

- Many comments on **vantage**: claims are too large. Reduce or add a vantage.
- On **rule**: validation is too weak.
- On **sentence**: writing. Cheapest.
- On **so what**: the third sentence of topic selection is missing.
- On **ethics**: stop. Answer before all else, if needed with the ethics board of your institution. The committee can carry out its own evaluation and judge independently, whatever the approval says.
- On **sharing**: the declaration was unclear.

## Who sees what

Earlier-version summaries reach reviewers after they finish. Rejected papers stay confidential.

## Output

```text
[IMC decision] early reject / accept / one-shot / reject · cycle <n>
[Comments by arrow] <counts> · ethics <n>, so what <n>, sharing <n>
[One-shot] requests <n of 3>, sample test <result>, due <28 April 2027 / next edition>
[Wait until] <date> · [Other venue] <x, due>
[Claims to reduce] <list>
```

## Reverify each cycle

- Criteria of the one-shot outcome and the waiting rule.

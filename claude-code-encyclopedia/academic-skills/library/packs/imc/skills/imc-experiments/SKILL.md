---
name: imc-experiments
description: Use when designing or auditing IMC measurements: vantage, sampling, load on others, validation, sensitivity, time, causality, and inference error. Does not handle human-subject approval itself.
---

# IMC experiments

Use this to find the flaw before a reviewer does.

Call: https://conferences.sigcomm.org/imc/2027/cfp/

## The chain

```text
world -> vantage -> packets -> parser -> rule -> join -> statistic -> sentence
```

Each arrow can be wrong. For each write the test.

| Arrow | Typical error | Test |
|---|---|---|
| vantage | Cloud addresses are treated differently | Compare with residential or university vantage on a sample |
| packets | Loss, rate limits, timeouts | Send to yourself at the same rate. Repeat a sample hours later |
| parser | Silent drop of odd messages | Count what did not parse, and look at fifty by hand |
| rule | Threshold chosen on the same data | Vary it, plot the result |
| join | Stale list, changed ASN mapping | Join by date, count non-matches |
| statistic | Weight by address, domain, or user | Show two weightings |
| sentence | Cause from correlation | Name a rival explanation and the observation that excludes it |

## Validation

Ground truth in order of strength: operators who answered, your own hosts set up to have the property, published configuration, another technique with **independent** failure. "Manual inspection of 100 cases" counts if sampled at random, labelled blind by two people, with disagreements counted and confidence interval printed.

Report precision and recall, or say which of them cannot be known.

## Sampling

Top lists differ and churn. Name the list, date, and cut. Sort by what? A list ranked by popularity studied without weight says nothing of traffic. For address space: exclusions, responsiveness bias, IPv6 hit lists and their origin. Crowd platforms: countries and networks over-represented. Weight, or restrict the claim.

## Active probing

Rate, order randomized, spread over time, one connection per host per interval. Announce: web page at the source address, reverse DNS, contact, opt-out honoured for later studies too. Report complaints: number, type, reaction. Estimate load on the smallest target. Never send malformed traffic to production without argument in Ethics.

## Passive data

Who is in it, what was removed, how long it is kept, who may see it. Aggregate early. Test that your anonymization did not change the result.

## Time

A single snapshot supports "on that day". Two snapshots support a difference, and not a trend. State the events in the window: outages, releases, holidays, attacks. Repeat a subset close to submission.

## Causality

Natural experiments, staggered deployment, difference in differences with parallel pre-trends shown, or plain language: "coincided with". Placebo dates are cheap.

## LLM as instrument

If a model labels or classifies: prompt, model, version, date, agreement with two humans on a sample, stability over reruns, and whether the input was lawful to send. It belongs in the Generative AI section as well.

## Output

```text
[IMC audit] arrows tested <n of 7>
[Vantage comparison] difference <x>
[Unparsed] <n, %>, looked at <n>
[Threshold sweep] conclusion changes at <x>
[Ground truth] kind <x>, n <x>, precision <x>, recall <x / unknowable>
[Load, complaints, opt-outs] <x>
[Window] events <list>, repeated on <date>
[Rival explanation] <x>, excluded by <x>
```

## Reverify each cycle

- Ethics and disclosure expectations that constrain design.

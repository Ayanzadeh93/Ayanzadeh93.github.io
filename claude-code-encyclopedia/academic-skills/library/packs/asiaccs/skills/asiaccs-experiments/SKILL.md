---
name: asiaccs-experiments
description: Use when designing AsiaCCS evidence for attacks, defences, measurement, usability, AI security, or hardware. Tests what an adaptive adversary would do. Does not write reports.
---

# AsiaCCS experiments

Use this to decide what would convince a hostile reader.

Call: https://asiaccs2027.cityu.edu.mo/call-for-papers/

## Attack papers

End to end, in the conditions of the threat model. Success over many trials, time, cost, noise, and what the victim can notice. Versions and configurations affected, and not affected, with the reason. Ablate steps: which are needed? Test deployed defences switched on. Report the failed targets.

## Defence papers

The adaptive attacker is the experiment: someone who has read your paper. Write the attack against your own defence as if you wanted to publish it. Then: known attacks, overhead on real workloads, compatibility failures counted, false positives in a benign corpus at production size, and what an operator has to do.

| Claim | Needs |
|---|---|
| Detects | Base rate of reality, time split, precision at that rate, evasion |
| Mitigates | Residual attack surface counted |
| Isolates | Attempts to cross, formal or systematic |
| Low overhead | Tail, memory, startup, worst workload |
| Transparent | Programs broken, listed |

## Measurement

Population, sampling frame, vantage points, dates, and what cannot be seen. Validate a random sample by hand, two people, agreement. Ground truth from owners if possible. Repeat a subset later.

## People

Ethics review first. Who, recruited how, paid what. Ecological validity: did security matter to them in the task? Attention and bots. Qualitative: codebook, saturation, positionality. Do not claim proportions from twelve interviews.

## AI security

Attack success judged by a check that is not the attacked model. Adaptive to the defence. Transfer across models with versions and dates. Utility cost. A human sample for judged outputs. Query budgets. Real system context: tools, permissions, users. A jailbreak on a chat box is a smaller claim than an agent that sends mail.

## Side channels and hardware

Machines listed with microcode. Noise sources. Leakage quantified, with the number of traces. End-to-end secret recovery and not only correlation. Other workloads running.

## Formal and cryptographic

Model gaps listed. Implementation measured. What breaks if an assumption weakens.

## SoK

Systematization method: search, inclusion, coding by two, disagreements. At least one experiment or re-evaluation makes the axis visible, where feasible.

## Output

```text
[AsiaCCS evidence] kind <attack/defence/measure/people/AI/hardware/SoK>
[Adaptive adversary] attack on ourselves: <result>
[Not affected / failed] <list>
[Base rate] <x>, precision there <x>
[Validation] sample <n>, agreement <x>
[Conditions = threat table] yes/no
```

## Reverify each cycle

- Ethics evidence expected beyond approval.

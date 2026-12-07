---
name: raid-topic-selection
description: Use when deciding whether a security result on threats, detection, defence or measurement belongs at RAID, and in what shape, compared with the large security venues and workshops. Does not write the paper.
---

# RAID topic selection

RAID is the International Symposium on Research in Attacks, Intrusions and Defenses, running since 1997 and formerly named for recent advances in intrusion detection. The 2026 call invites original research on all well-motivated computer security problems: techniques that identify new real-world threats, and methods that prevent, detect, mitigate or assess the prevalence and impact of them.

Call: https://raid2026.org/call.html · Next site: https://raid2027.org/

## The threat-first question

Before anything else, name the threat. Who attacks, what do they gain, what do they need, and how do we know it matters outside a laboratory? RAID's own description stresses sound experimental method and measurement. A paper that begins with a technique and hunts for an attacker afterwards reads badly here.

## Kinds of paper the call favours

| Kind | What makes it work | Typical gap |
|---|---|---|
| Measurement study | A sound collection method and conclusions that change a decision | Counts without a sampling argument |
| Tool or dataset released publicly | Others can run it and the paper shows what it enables | Release promised, not prepared |
| Experience paper | Lessons a reader can apply, with the evidence behind each | A project diary |
| New attack | Realistic preconditions, demonstrated impact, disclosure handled | Lab-only configuration |
| New detector or defence | Evaluated against adapting attackers and realistic benign load | Accuracy on a stale benchmark |

## Listed topics

The 2026 list covers cloud, cyber crime and underground economies, cyber-physical and critical infrastructure, forensics, intrusion detection and prevention, IoT, machine learning for security and the security of machine learning and of ML systems, malware, mobile, network, program analysis and reverse engineering, education and training, measurement, software and systems security, statistical and adversarial learning, usable security and privacy, vulnerability analysis and exploitation, and web. The list says it is not exhaustive.

## Neighbours

| If your paper is | Also consider |
|---|---|
| A broad, field-shifting systems or attack result | IEEE S&P, USENIX Security, CCS, NDSS |
| Mostly about detection and incident response practice | DIMVA |
| Mainly applied defences with deployment focus | ACSAC |
| Primarily Internet measurement | IMC or PAM |
| Mostly about human behaviour | SOUPS |
| A narrow early idea | A workshop co-located with a large venue, or a RAID poster |

Check the current scope and deadlines of each before choosing; they are not described on RAID's pages.

## Where it fits poorly

- A new cipher or proof with no attack or defence setting.
- A classifier benchmarked on public data with no account of how an attacker would respond.
- A position essay without evidence. The call asks for original research and, for experience papers, clearly articulated lessons.

## Worked cases

**A botnet takedown observed from sinkholes.** Strong: measurement, real threat, lessons for defenders. Needs ethics treatment of the infected hosts seen.

**A provenance-graph intrusion detector.** Fits well if it reports false alerts per day on realistic hosts and an evasion attempt, not only graph-level F1.

**A prompt injection attack on one agent product.** Possible. It becomes strong when the flaw is a class, shown across several systems, with disclosure and a defence discussion.

## Output

```text
[RAID fit] strong / possible / elsewhere
[Threat] <attacker, goal, precondition>
[Paper kind] measurement / tool-data / experience / attack / defence
[Decision it changes] <who does what differently>
[Alternative venue] <name, reason>
```

## Reverify each cycle

- Topic list, encouraged paper kinds, whether the 2027 call changes scope.

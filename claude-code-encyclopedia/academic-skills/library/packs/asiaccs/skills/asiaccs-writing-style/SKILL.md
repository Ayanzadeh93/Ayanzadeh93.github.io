---
name: asiaccs-writing-style
description: Use when writing AsiaCCS prose for general security readers. Covers threat model, attack and defence wording, the half-page appendices, and AI responsibility. Does not count pages.
---

# AsiaCCS writing style

Use this on text.

Call: https://asiaccs2027.cityu.edu.mo/call-for-papers/

The call wants accessible and compelling results for general security researchers. Your reviewer knows security and perhaps not your corner. The first page should work for someone from another track.

## First page

1. A victim and what they believed protected them.
2. What the attacker does, in three plain steps.
3. Why it works: the assumption that is false.
4. What you did: measured, broke, built, proved.
5. The largest honest number.
6. What should change, and who should change it.

## Threat model

Before the design. A table beats prose:

| | Can | Cannot | Why this is realistic |
|---|---|---|---|
| Attacker | | | |
| Victim's system | trusted parts | untrusted parts | |
| Out of scope | | | say what happens then |

Then keep to it. Reviewers compare each experiment to it. An attack that needs more than the table gives is the most frequent hole.

## Verbs

| Wrote | Reader hears | Precise |
|---|---|---|
| secure | against everything | secure against <attacker> for <property> |
| prevents | always | prevents <x> in <y of z> cases, fails when |
| detects 99% | at what base rate | precision at the deployment's base rate |
| practical attack | in the lab | hours, cost, access, reliability |
| zero-day | drama | unknown to vendor on <date>, status |
| users do not understand | blame | the interface does not show |
| novel | nothing | what nobody could do before |
| black-box | which access | queries <n>, outputs seen |

## Harm on the page

Remove live targets, working payloads against unpatched systems, names of people, screenshots with data. Say what is withheld, and how a legitimate researcher may ask.

## Two half-page appendices

**Open Science**, after the references, at most half a page. If claims rely on artifacts: it may simply be an anonymous link. If not, or with valid reasons for not sharing: say so explicitly.

**Ethical Considerations**, after the references, at most half a page, if there are concerns. The call asks for evidence beyond institutional approval: what you weighed, whom you told, what you did to limit harm, what you decided not to do. If unsure, include it.

## AI

Generative or agentic tools are permitted for ideas, code, proofs, tables, related work, and text. Authors are responsible for correctness of results, references, and claims. The call does not ask for a disclosure. It does list fabricated content, such as invented references, as a ground for desk rejection. ACM's general policy on research use still applies, so describe tools that produced data or code in the method.

## Output

```text
[AsiaCCS prose] <section>
[First page] victim, steps, false assumption, number, who changes what
[Threat table] can / cannot / realistic / out of scope
[Verbs fixed] <list>
[Withheld] <x>, request path
[Open Science] <lines of half page> · [Ethics] <lines> / not needed
[AI] research use described · references opened
```

## Reverify each cycle

- Appendix rules and the AI paragraph.

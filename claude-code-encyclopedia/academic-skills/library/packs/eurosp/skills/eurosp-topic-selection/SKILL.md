---
name: eurosp-topic-selection
description: Use when weighing whether a security or privacy paper or SoK suits EuroS&P rather than IEEE S&P, USENIX Security, CCS, NDSS, CSF or PETS, or belongs in its poster track. Does not draft the paper.
---

# EuroS&P topic selection

The call presents EuroS&P as the younger and more adventurous sibling of the IEEE Symposium on Security and Privacy, covering all aspects of applied security and privacy.

Call: https://www.ieee-security.org/TC/EuroSP2027/cfp.html

## What it invites

- Previously unpublished work with novel contributions in security or privacy.
- Systematization of Knowledge papers.
- Far-reaching and risky papers, if they promise to start a useful discussion and question widely held beliefs.

## What gets turned away early

Papers with no clear connection to security or privacy are out of scope and may be desk rejected without full review. The chairs also keep discretion to desk reject work below the quality expected of a highly ranked venue.

The connection test: name the adversary or the privacy harm. "Our compiler is faster" has neither. "Our compiler pass removes a defence that kernel developers rely on" has the first.

## Risky does not mean unsupported

The invitation to bold work still asks for promise. A position that attacks a common belief should bring at least one piece of evidence the believer would accept: a measurement, a counterexample system, a replication that fails. Without it the paper reads as opinion.

## SoK bar

A suitable SoK offers an important new viewpoint on an established major area, supports or challenges long-held beliefs there with compelling evidence, or gives a convincing and comprehensive new taxonomy. Surveys without such insight are not appropriate. Titles begin with "SoK:", the full committee reviews them to the same standard, and value to the community replaces novelty as the emphasis.

## Planning a SoK before writing it

Write the belief you expect to test in one sentence, for instance, as an invented case, "published phishing detectors generalise to new campaigns". Then fix how the papers are collected, which claims will be re-run on common data, and what table or figure would change a reader's mind. If after a month the only product is a classification of papers, either find the argument or stop: that is the survey the call turns away.

## Placing the work

| Situation | Option |
|---|---|
| Applied security, strong evidence, July timing suits | EuroS&P |
| Deep formal model or proof as the main thing | CSF |
| Privacy technology with journal-style rounds | PETS |
| Network and distributed system defences | NDSS |
| You want a revise-and-resubmit option | a venue that offers one; EuroS&P 2027 lists only accept or reject |
| Early idea, no evaluation | EuroS&P poster, or a co-located workshop |

## Status for the 2027 edition

Registration closed on 25 November 2026 and submission on 2 December 2026. A paper not registered then cannot enter this edition. Use the 2027 rules to shape work for the next one, and re-read them when it appears.

## Cases

**A measurement of consent banners across European sites.** In scope as privacy research. It needs a defensible crawl method and a statement of what the numbers cannot show.

**An attack on a model that classifies network traffic.** In scope if the threat model says what the attacker controls on the wire, not only in feature space.

**A usability study of a password manager recovery flow.** In scope through the security consequence; measure it.

## Output

```text
[EuroS&P fit] yes / out of scope / below bar as it stands
[Adversary or harm] <one line>
[Kind] research / SoK / poster
[Why here over <venue>] <reason>
```

## Reverify each cycle

- Scope wording, SoK criteria, next edition's dates.

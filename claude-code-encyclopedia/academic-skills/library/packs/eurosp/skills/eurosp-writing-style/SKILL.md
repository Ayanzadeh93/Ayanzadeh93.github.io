---
name: eurosp-writing-style
description: Use when writing or tightening a EuroS&P paper: threat model, claim calibration, harms discussion in the body and 13 page structure. Does not format or run the checks.
---

# EuroS&P writing style

## First page

A reader should leave page one knowing the system or population, the adversary, what was not known, what you show, and one number or theorem. Put contributions as short sentences that each point to a section.

## Threat model as a table

| Item | Example entry (invented) |
|---|---|
| Goal | learn whether a user visited a chosen page |
| Position | on the local network, passive |
| Can | record packet sizes and times |
| Cannot | break TLS, run code on the client |
| Knows | the site's public content |
| Success | precision above a stated level at a stated base rate |

Every experiment should trace to a row. If an evaluation quietly gives the attacker something not in the table, a reviewer will find it.

## Calibrated verbs

| Claim | Needs |
|---|---|
| "breaks" | working end to end under the stated model |
| "can be used to" | demonstrated primitive plus the missing steps named |
| "prevents" | argument or proof for the class, not tests alone |
| "mitigates" | measured reduction and residual risk |
| "widespread" | a population and a denominator |

## Harm discussion belongs in the body

The call warns that failing to discuss potential harms of doing or publishing the research within the body of the submission may result in rejection, however good the work. An appendix is not enough, since reviewers need not read it. Give it a headed section of its own, concrete:

- who could be affected by the experiments;
- what you did to limit that;
- what publishing enables, and why it is still worth it;
- disclosure: whom, when, what they answered;
- approvals obtained, or why none applied.

## Budget for 13 body pages, one suggestion

Introduction 1.5; background and threat model 1.5; design or analysis 3.5; evaluation 4; discussion and limitations 1; ethics 0.5; related work 1. References and appendices are outside the count.

## Data availability

The call encourages a clear statement explaining how artifacts will be shared or why not. Write it as a short headed paragraph.

## Black and white

The paper must render correctly in Adobe Reader and printed in black and white. Distinguish lines by dash pattern and marker, and shade bars with patterns.

## SoK voice

State the question the systematization answers. A table with forty rows and no argument drawn from it is the survey the call rejects.

## Output

```text
[Page one] adversary, gap, result, number: present?
[Threat model] rows complete
[Verb audit] <claim -> needed evidence>
[Harms section] in body: yes / no
```

## Reverify each cycle

- Harm and open science wording, page budget.

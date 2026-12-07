---
name: icpc-writing-style
description: Use when drafting or tightening an ICPC paper so the comprehension question, constructs, tasks and effect sizes are legible to software engineering reviewers. Does not run analyses or check format.
---

# ICPC writing style

## Aim at the five criteria

The research call grades soundness, significance, novelty, verifiability and presentation, and asks the paper to explain its contributions in those terms. Write so that a reviewer can fill each box from a specific place.

| Criterion | Where it should be found |
|---|---|
| Soundness | Design section and threats |
| Significance | Introduction, then a short implications section |
| Novelty | Contrast paragraph naming the closest work |
| Verifiability | Data availability text with working access steps |
| Presentation | Figures readable at print size, consistent terms |

## Open with a reader in trouble

Start with a concrete moment: a developer opens a 300 line function with five early returns and has to decide whether a null can reach line 212. Show the snippet. Then say what is unknown about that moment. This beats a first paragraph about how software keeps growing.

## Name constructs, then measures

"Understandability" is not a variable. State the construct, then the proxy, then why the proxy is weak.

| Construct | Common proxy | Say the weakness |
|---|---|---|
| Correct understanding | Answers to questions about behaviour | Questions can be guessed |
| Effort | Time on task | Includes distraction and typing |
| Perceived difficulty | Rating scale | Diverges from performance |
| Attention | Fixations on regions | Looking is not understanding |
| Cognitive load | Physiological or neural signal | Sensitive to setup and movement |

## Report numbers a reader can use

Weak: "Our approach significantly improves comprehension (p < 0.05)." Better, with illustrative figures: "Participants answered 71 percent of behaviour questions correctly with the view and 58 percent without it, a difference of 13 points (95 percent interval 4 to 22), with no clear change in time." Put the interval and the raw unit in the abstract.

## Research questions

Three is usually enough inside 10 pages. Each ends with a boxed or bolded answer in one or two sentences that stays inside what the data show. If an answer says "may", the study did not settle it, and the box should say so.

## Space budget for 10 pages, my suggestion

| Section | Pages |
|---|---|
| Introduction with example | 1.25 |
| Background and related work | 1.25 |
| Study design or approach | 2.5 |
| Results | 3 |
| Discussion and implications | 1 |
| Threats | 0.6 |
| Conclusion and data statement | 0.4 |

Appendices live inside these 10 pages, so do not defer tasks or questionnaires to one; put them in supplementary material and summarize in the text.

## ERA and tool voice

ERA asks for the new idea, why it is new, and the single most related paper; answer all three in visible sentences. A tool paper describes the tool with a screenshot and technical details, its relevance and foundations, maturity, and expected adoption.

## Output

```text
[Opening] reader scene present: yes / no
[Construct to measure] <pairs>
[RQ answers] <one line each, with number and unit>
[Overclaims] <sentence -> narrower sentence>
[Pages] planned per section
```

## Reverify each cycle

- Review criteria wording and any new required section.

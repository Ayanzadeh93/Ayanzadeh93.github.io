---
name: raid-writing-style
description: Use when drafting or tightening a RAID paper so that threat model, method, evaluation and limits are plain to a security reviewer working in LNCS pages. Revises prose. Does not check format compliance.
---

# RAID writing style

## Judged on five things

The 2026 call lists novelty, significance, technical correctness, clarity and ethics. Give each a place a reviewer can point to.

| Criterion | Where it should be visible |
|---|---|
| Novelty | Introduction contribution list and a comparison table |
| Significance | A threat paragraph with scale or consequence, sourced |
| Correctness | Method section with assumptions and validation |
| Clarity | One running example, figures that stand alone |
| Ethics | A named section, not a footnote |

## The threat model box

Put it before the design, in a form like this:

```text
Attacker can:     <capabilities>
Attacker cannot:  <explicit exclusions>
Defender sees:    <vantage point and data>
Trusted:          <components assumed correct>
Out of scope:     <attacks you do not address, and why>
```

Reviewers test each later claim against this box. An exclusion that removes the obvious evasion needs an argument, not a line.

## Contributions that can be false

Weak: "We propose an effective framework." Strong: "A detector for credential-stuffing at the proxy that, on 30 days of traffic from one organisation, raised a stated number of alerts per day at a stated recall on injected attacks." The second can be checked and therefore believed.

## Using twenty pages

LNCS pages are small and single column. A workable split, offered as advice:

| Part | Pages |
|---|---|
| Introduction and threat | 3 |
| Background | 1 to 2 |
| Design or method | 5 |
| Evaluation | 6 |
| Discussion, limits, ethics | 2 |
| Related work and conclusion | 2 |

Do not change font or margins. The call says submissions not following the required format may be rejected without review.

## Words that cost trust

- "Real-world" without saying whose world and when.
- "Zero-day" for a bug already reported.
- "No false positives" from a test set with little benign data.
- "Robust" when no one tried to break it.

## Limitations as findings

Say how an informed attacker would evade you, what it would cost them and what would be needed to close it. A reviewer who sees you attack your own system stops doing it for you.

## Experience papers

State each lesson as a sentence a practitioner could act on, then the episode and data behind it. Mark which lessons are specific to your setting.

## Figures

Label the system diagram with where the attacker sits and what data crosses each arrow. Make plots readable in grey and at LNCS width.

## Output

```text
[Five criteria] novelty/significance/correctness/clarity/ethics: where, or missing
[Threat model] complete / missing <fields>
[Unfalsifiable claims] <lines, rewrite>
[Page split] <current vs plan>
[Evasion discussion] present / absent
```

## Reverify each cycle

- Judging criteria, template, formatting warning.

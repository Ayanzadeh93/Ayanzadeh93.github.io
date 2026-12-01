---
name: ches-review-process
description: Use when a TCHES rebuttal opens or one of five outcomes arrives. Chooses among shepherding, the two-issue revision window, approvals, and the one-year wait. Does not write.
---

# CHES review process

Use this on arrival of reviews and of the decision.

Submission page: https://ches.iacr.org/2027/papersubmission.php

## Process

Double-blind, at least three members of the Editorial Board for papers that proceed to full review. Rebuttal in fixed days, six of them. Then Accept, Minor Revision, Major Revision, Reject & Resubmit, or Reject. Editorial Board members may submit without limit, so reviewers are often competitors in a narrow subject: expect precise questions.

## Reading

| Comment is about | Typical | Best material |
|---|---|---|
| Target | "old chip", "toy" | Who still uses it, second target |
| Model | "attacker too strong" | Scenario, cost, relaxations measured |
| Statistics | "one board, one key" | Devices, keys, worst case |
| Detection | "TVLA is not proof" | Positive control, order, wording |
| Comparison | "unprotected rival", "other process" | Equal protection, rerun |
| Cost | "randomness not counted" | Bits per operation |
| Novelty | "known from ..." | What fails when their method is applied here |
| Portability | "profiling on the same device" | Cross-device numbers |
| Disclosure | "have they been told?" | Dates |

If a setup weakness is true, the rebuttal cannot remove it. A major revision can. Argue for it: name what would be measured.

## The decision and its window

**Minor**: shepherd, list, date by the editors. One additional page possible for the shepherd's comments.

**Major**: clearly defined changes. Reviewed mainly by those. Same reviewers if possible. Submit to one of the **following two issues**. After the second deadline it becomes a rejection. Choose: the next issue if measurements exist, otherwise the one after. Only one in a paper's life, so the following decision is final apart from minor changes.

**Reject & Resubmit**: promising in another form. Significant modification, approval a week before the deadline, and normally not the next one. Once.

**Reject**: substantial modification, approval, normally not within a year of that issue. Below 40% overlap counts as new.

| | Earliest return | Needs |
|---|---|---|
| Major from 2027/3 | 2027/4 or the issue after | Bundle, id |
| R&R from 2027/3 | the issue after 2027/4, as a rule | Approval |
| Reject from 2027/3 | a year later, as a rule | Approval |

A withdrawn paper follows the rules for rejected ones.

## Elsewhere

COSADE, CARDIS, HOST, SPACE, ACNS, ASIACCS, DATE, TODAES, JCEN. If the reason was "case study": CARDIS. If "engineering": FPL, DATE, or TRETS.

## Output

```text
[CHES outcome] <x>, issue <n>
[Comments] target <n>, model <n>, statistics <n>, detection <n>, comparison <n>, cost <n>, novelty <n>
[True weaknesses of the setup] <list, measurable in weeks>
[Window] return by <issue, date> · [Used once already] major <y/n>, R&R <y/n>
[Approval mail] due <date> / none
[Elsewhere] <venue>
```

## Reverify each cycle

- Windows, once-only rules, overlap percentage.

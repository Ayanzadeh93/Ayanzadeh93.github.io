---
name: acsac-author-response
description: Use when writing the ACSAC author response or the note that accompanies a minor revision. Leads with evidence of use and corrections of compliance. Does not add unrequested results.
---

# ACSAC author response

Use this in the response period (18 to 25 August in 2026), for papers that reached round 2. The call states no length: read the form.

Call: https://www.acsac.org/2026/submissions/papers/

## First line of business

Anything about compliance (LLM use, ethics, conflicts, anonymity, a broken artifact link) goes first, short, with facts. A chair reading quickly should see that it is settled.

## Then usefulness

This committee weighs whether the work helps. If a reviewer doubts it, answer with a person, a place, and a number:

```text
R2, R4: "unclear whether practitioners would use it".
Section 6.3 reports 21 days in shadow mode at a university SOC: 7.1 alarms per
analyst-day, 4.9 closed in under two minutes, 2 real incidents. Two of three analysts
kept it enabled after the study (p. 10, right). We will move this to the introduction.

R1: "the OS feature does this since 2024".
It covers 12 of our 36 cases (Table 5, column 4). The others use an interface that the
feature does not hook. We will add this sentence to Section 2.

R3 (LLM): prompts and model date are in Appendix C; the statement on page 16 lists all
three uses. We will add the validation sample size (200 items, two people, kappa 0.81).
```

These are invented. Keep the order: doubt, evidence with place, edit.

## For reproductions

Answer "did you ask the authors?" with dates and without names. Answer "maybe your setup was wrong" with the deviation log. Concede untestable claims.

## Promises

Write only edits you can finish in a month, since a minor revision will hold you to them. Offer an experiment only if its data exist or its duration is known.

## Form

Plain headings by reviewer and question. Numbers with conditions. No praise, no complaint, no identity. If the form allows updated materials, do not attach unless asked.

```bash
wc -w response.txt
grep -nEi 'we will' response.txt       # each is a task with an owner
grep -nEi 'CVE-[0-9]|our (previous|earlier)|github\.com|@' response.txt || echo "no identity pattern"
```

## Minor revision note

Requirement (quoted), what was done, where, result, effect on claims. Unfavourable effects shown. Marked copy. Updated LLM statement for tools used in the revision. The shepherd should be able to approve by reading only the table and the marked pages.

## Output

```text
[ACSAC response] closes <date> · compliance <settled>
[Use] person, place, number -> page
[Alternatives] covers <x of y> -> table
[R+R] authors asked <dates>, deviations <n>
[Promises] <n>, each with owner and days
[Revision note] table complete, marked copy, LLM updated
```

## Reverify each cycle

- Length and window, and what may be attached.

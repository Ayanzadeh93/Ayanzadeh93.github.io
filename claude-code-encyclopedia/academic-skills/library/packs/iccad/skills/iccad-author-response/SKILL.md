---
name: iccad-author-response
description: Use when writing an ICCAD rebuttal in HotCRP: answer the listed rebuttal questions, point to the submitted paper, no revised manuscript. Does not run new experiments for you.
---

# ICCAD author response

The 2026 rebuttal instructions: open your submission in HotCRP, read each review, and use the "Add Round1 response" link. The response is for clarifying misunderstandings, answering specific questions and pointing reviewers to relevant parts of the submitted paper. No changes to the paper are allowed in this phase, and a revised manuscript is not to be uploaded.

Instructions: https://iccad.com/2026/rebuttal-phase

If the link is missing, check you are on the account tied to the submission, then contact the program committee at once. No word limit was stated on the page read; HotCRP may show one on the form.

## Dates

The 2026 reviews went out on 10 June. The PDF call gives 17 June as the due date and the website 20 June. When official pages disagree like this, plan for the earlier one and read what HotCRP displays.

## Priority

Answer "Rebuttal questions for authors" first, then serious weaknesses and factual errors found elsewhere.

## Template

```text
We thank the reviewers. Short summary: <the one misunderstanding or doubt that matters>.

[A-Q1] <question in five words>
<direct answer in the first sentence>. See Sec. 4.2, Table III.

[B-Q2] Baseline settings
The baseline ran with <options> (Sec. 5.1), the same effort level as ours.
```

## Using new numbers

The instructions focus on clarification. If a reviewer asks for a number you can compute reliably, give it with its setup in one line, and say it is new. Do not build the response around results that are not in the paper.

## Worked answers (invented)

| Question | Weak | Strong |
|---|---|---|
| "Does timing degrade?" | "Timing is considered" | "No: TNS is within 1% on all eight designs, Table IV columns 5 and 6" |
| "Runtime overhead?" | "Acceptable" | "1.6x placement, 1.1x for the full flow, Sec. 5.4" |
| "Only small designs" | "Scales well" | "Largest is 2.1M cells; time grows near n log n in Fig. 7; beyond that we have no data" |
| "Similar to [12]" | "Ours differs" | "[12] reweights after routing; we change the objective during placement, Eq. 4" |

## Tone and blindness

No names, no institution, no links that identify. Do not argue about a reviewer's competence. One calm correction with a section number is enough.

## Check before posting

Every cited section, table and equation number must match the submitted PDF, not your working draft.

```bash
F=submitted.pdf
command -v pdftotext >/dev/null || { echo "STOP: pdftotext missing"; exit 1; }
pdftotext -layout "$F" - 2>/dev/null | grep -nE '(TABLE|Table|Fig\.|Figure) *[IVX0-9]+' | head -40 || echo "STOP: no captions read from $F"
```

## Output

```text
[Questions] <n> answered <n>
[New numbers] <n, each with setup>
[References verified] yes/no
[Posted] <time, before earliest due date>
```

## Reverify each cycle

- Phase rules, limits, dates.

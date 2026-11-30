---
name: sigcse-reproducibility
description: Use when keeping instruments, consent, class data, coding, and analyses of a SIGCSE study traceable and private, so that methods can be replicated and questions answered. Does not publish data.
---

# SIGCSE reproducibility

Use this from the day the ethics application is written.

Call: https://2027.sigcse-ts.acm.org/track/sigcse-ts-2027-Papers-1

## Two duties that pull apart

CER criteria: enough detail to **support replication of the methods**. Duty to students: nobody can be found. Solve by separating materials (which can be shared) from data (which often cannot).

| Share | Keep |
|---|---|
| Instruments, interview guide, codebook | Names, ids, linkage table |
| Assignments, rubric, slides, tool | Raw logs, recordings, transcripts |
| Analysis code, synthetic example data | Grades, demographics in small cells |
| Aggregates with cells of at least five | Free text unless reviewed line by line |
| Deviations from plan | Withdrawals of consent |

## Pipeline

```text
raw/ (restricted) -> pseudonymize.py -> work/ (restricted) -> analysis -> out/ (tables, figures)
                 linkage.csv kept elsewhere, encrypted, deleted on <date>
```

Nobody edits by hand between. Each exclusion is a line of code with a reason and a count. Print the flow: enrolled, invited, consented, completed pre, completed post, analyzed. This flow goes into the paper.

## Check small cells

```bash
T=out/table.csv; test -f "$T" || { echo "STOP: $T not found"; exit 1; }
awk -F, 'NR>1{for(i=2;i<=NF;i++) if($i ~ /^[0-9]+$/ && $i>0 && $i<5) print "small cell: " $1 " column " i " = " $i}' "$T"
grep -RnEi '[a-z0-9._%+-]+@[a-z0-9.-]+\.(edu|org|com|ac\.[a-z]+)|\b[A-Z]{0,2}[0-9]{7,9}\b' out work 2>/dev/null | head && echo "LOOK: address or student number"
```

Two published tables may be subtracted from each other to give a small cell. Look at them together.

## Course as apparatus

The course is the instrument. Record the version of everything: syllabus, weekly plan, assignments, exam, grading rubric, language and library versions, autograder configuration, staff, announcements that changed the plan, outages, holidays, and the week the solutions leaked. Keep a diary of ten lines per week during the term. Nobody remembers in May.

## Consent

Version and date of the form, who collected it, when the teacher learned who consented (after grades). Withdrawal handled, and proof. The policy page says ACM may request documentary evidence at any time, before or after publication.

## Qualitative trail

Codebook versions with dates, memos, disagreements, decisions. Which quotes were altered for anonymity and how.

## AI in the analysis

If a model coded, transcribed, or summarized: name, version, date, prompt, settings, human check with agreement on a sample, and whether the ethics approval and consent covered sending student text to a third party. Often they did not.

## Plan and deviation

Keep the plan with a date, even if not registered. Note every deviation. Report it in one sentence.

## Output

```text
[SIGCSE record] flow enrolled -> analyzed printed
[Restricted / shared] separated, linkage deleted on <date>
[Small cells] <none / suppressed>
[Course diary] weeks <n of n>
[Consent] form v<x>, teacher blind until <date>, withdrawals <n>
[Coding trail] versions <n> · [AI processing] covered by consent <y/n>
[Deviations] <n>, reported
```

## Reverify each cycle

- ACM's policy on human participants.

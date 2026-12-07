---
name: ipdps-workflow
description: Use when planning around IPDPS dates: tracking the 2027 two-round cycle from rebuttal to camera-ready, or preparing early for the next October abstract. Does not predict future dates.
---

# IPDPS workflow

## Where the 2027 cycle stands on 7 December 2026

The submission dates have passed. What remains matters only to authors already in review.

| Step | Date | Status on 7 December 2026 |
|---|---|---|
| Abstract (500 words at most) | 1 October 2026 | past |
| Full manuscript | 8 October 2026, firm | past |
| Early-reject notices | by 30 November 2026 | past |
| Author response | 30 November to 3 December 2026 | past |
| First-round decision: accept, revise or reject | 18 December 2026 | next |
| Revised paper with cover letter | 18 January 2027 | only for revise |
| Final decisions | 2 February 2027 | |
| Camera-ready | 20 February 2027 | |
| Symposium | 1 to 5 June 2027 | |

All deadlines are end of day Anywhere on Earth. The pages read on 2026-12-07 do not announce dates for IPDPS 2028. Last cycle's pattern of an early October abstract and a deadline one week later is a planning guess and nothing more.

## If you expect a revise

Do not wait until 18 December. Between now and then:

- Keep the environment that produced the figures intact.
- Rank the rebuttal promises by machine time.
- Request allocation now for the largest rerun. Centres can be slow over the holidays.
- Draft the skeleton of the cover letter from the reviews already seen.

The revision window runs 31 days and covers the winter break.

## If you are preparing for the next edition

```text
T-6 months  question and track chosen; baseline code builds on the target systems
T-4 months  instrumentation done; first scaling curves
T-2 months  all figures scripted; draft in IEEE conference style
T-3 weeks   outside reader; cut to ten pages including every figure
T-1 week    abstract entered, conflicts declared
T           no extensions: upload a complete version a day early
```

## Count your submissions

An author may appear on at most eight submissions, and a submission that breaks the requirements is subject to administrative rejection. Large groups should keep one shared list before abstracts go in.

```bash
L=submissions.csv   # columns: paper_id,author  (one row per paper per author)
[ -r "$L" ] || { echo "STOP: cannot read $L"; exit 1; }
awk -F, 'NR>1{c[$2]++} END{for(a in c) if(c[a]>8) {print "OVER 8:",a,c[a]; bad=1} if(!bad) print "all authors at 8 or fewer"}' "$L"
```

## Presentation commitment

Accepted authors must present in person. Visa processing can be slow, and the program committee provides invitation letters to registered attendees. Start in February if the presenter needs one.

## Output

```text
[Cycle] 2027 (in review) / next (dates unknown)
[Next date] <date and action>
[Machine time] <secured / requested / none>
[Submission count] max per author <n>/8
```

## Reverify each cycle

- Every date, the author cap, and whether two rounds remain.

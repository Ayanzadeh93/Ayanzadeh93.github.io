---
name: raid-workflow
description: Use when planning the months before a RAID deadline through notification, camera-ready and the symposium, including measurement collection, disclosure and registration. Orders the work. Does not submit.
---

# RAID workflow

## Last cycle's calendar

| Step | RAID 2026 | Gap |
|---|---|---|
| Paper submission | 16 April 2026, 11:59:59pm AoE (UTC-12) | |
| Notification | 10 July 2026 | about 12 weeks |
| Camera-ready | 13 August 2026 | about 5 weeks |
| Author registration | by 25 August 2026 | |
| Symposium | 11 to 14 October 2026, Lancaster, UK | |

No 2027 dates were posted on 2026-12-07. If April is repeated, that is about four months from now: treat it as a planning guess.

Sources: https://raid2026.org/call.html · https://raid2026.org/registration.html · https://raid2027.org/

## No revision round, so no safety net

The call states there are no major or minor revision rounds. Other security venues let a promising paper come back with one more experiment; plan as though this one will not. Ask a colleague to name the experiment a reviewer would demand, then run it before submitting.

## Plan by evidence type

| Month before deadline | Measurement paper | Defence or detector | Attack paper |
|---|---|---|---|
| 4 | Ethics review, pilot crawl | Threat model, baselines chosen | Targets chosen, legal check |
| 3 | Full collection running | Data pipeline, first results | Working proof of concept |
| 2 | Cleaning, validation sample | Adaptive attack, ablation | Report to vendors |
| 1 | Analysis frozen | Overhead and false alert study | Impact study, mitigation |
| last week | Anonymise, page pass | Anonymise, page pass | Anonymise, page pass |

Long collections cannot be repeated late. Decide the end date of data at the start of the last month.

## Disclosure during review

Authors may disclose vulnerabilities, give talks and post preprints during review. So you need not hold the vendor report until a decision. Keep public talks from undoing the blind submission where you can; the call permits them, and the paper itself must stay anonymous.

## Back-of-envelope run planning

```text
compute hours = samples x configurations x minutes per sample / 60 / workers
```

Illustration: 20,000 binaries, 3 configurations, 2 minutes each and 40 workers is 50 hours per full pass. One bug found after the first pass doubles it. Budget three passes.

## After notification

July to August is five weeks for the camera-ready, and a total page limit applies then. If your submission leans on a long appendix, decide early what moves online. Each accepted paper needs its own full author registration, and in 2026 a student rate was not allowed for it.

## Owners

One person each for data collection, evaluation, ethics and disclosure, and the final file. The ethics owner keeps a dated log of approvals, vendor contacts and replies.

## Output

```text
[RAID plan] assumed deadline <date>, status confirmed / guess
[Evidence type] <x>; longest lead item <x>
[Experiment a reviewer will ask for] <x>, scheduled <date>
[Disclosure] <state>
[Next] <one action>
```

## Reverify each cycle

- Dates, revision policy, registration conditions.

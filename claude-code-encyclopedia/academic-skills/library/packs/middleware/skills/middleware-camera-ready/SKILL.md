---
name: middleware-camera-ready
description: Use after Middleware acceptance in either cycle. Restores names, keeps AI and ethics sections, and arranges fee, badge, and in-person presentation. Does not extend the study.
---

# Middleware camera-ready

Use this from acceptance. Files were due 7 May 2027 (winter) and 15 October 2027 (summer). Instructions in the acceptance mail win.

Call: https://middleware-conf.github.io/2027/call-for-papers/

## Change

1. Subtitle with type, cycle, and number: ask whether it stays. It exists for review.
2. Authors, affiliations, funding, thanks. All were forbidden before.
3. The system's real name, if you used another. Replace in text, figures, listings, artifact, and the abstract in the form.
4. Links: anonymous ones replaced by archived ones.
5. Essential self-references may be joined by others, including the technical report.
6. Reviewers' requests, and for revisions each task as delivered.

```bash
OLD='ReviewName'     # the name used in review
grep -RnI "$OLD" . --include='*.tex' --include='*.bib' --include='*.svg' --include='*.json' --include='*.y*ml' || echo "review name gone"
pdftotext final.pdf - | grep -nEi 'anonymous|4open|Submission #' || echo "clean"
pdftotext final.pdf - | grep -nE 'Ethical Considerations|Generative AI Usage'
```

## Keep

The Ethical Considerations and Generative AI Usage sections, updated. For AI: name tools, parts, validation, also for work done in revision. The acknowledgement note for minor help.

## Page limit

The call does not give one for the final version. Assume 12 or 6 until told.

## Publication

ACM Digital Library. No charge if an ACM Open institution covers it. Otherwise for 2027 $500 (ACM or SIG member) or $750. Waivers are described as rare. The authors keep copyright and grant ACM non-exclusive rights, as the call lists. The official publication date is the day the proceedings appear and can matter for patents. Winter papers: the list is posted in May and the proceedings come with the conference in December, so a winter paper is public by title long before it is published.

## Badge

Availability evaluation is voluntary and by invitation after acceptance. If wanted, deposit before camera-ready so that the DOI is in the paper.

## Presence

In person, no hybrid. If none of the authors presents, ACM may exclude the paper from the library. Decide who travels to Kyoto, and who if that person cannot.

## Output

```text
[Middleware camera-ready] cycle <x> · due <date> · limit <from mail>
[Names] authors, funding, system name everywhere
[Requests or tasks] <n of n>
[Ethics, AI] kept, updated
[Subtitle] keep / remove (asked)
[Badge] DOI <x> / no · [Fee] ACM Open / $<x>
[Presenter] <name>, reserve <name>, visa <state>
```

## Reverify each cycle

- Final limit, subtitle, fee, and badge dates.

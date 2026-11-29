---
name: chi-access-submission
description: Use when a CHI paper's claim is about accessibility. Runs the CHI submission audit, then checks the access barrier, who was involved, and study-ethics. Does not replace the CHI template rules.
---

# CHI accessibility submission

Use this after `chi-submission`. The template, the word bands, and the anonymous class line are that skill. This skill only adds the access checks. If the work is only for the SIGACCESS audience, consider ASSETS before you stay at CHI.

## Access checks

The first page names the barrier and the people. "Users" is not enough.

If disabled people took part, `study-ethics` is required: consent, compensation, and a review statement that does not name the institution. If they did not take part, the paper says they were imagined. Do not write a community result from a simulation or a blindfold.

An automated scan is not a user study. Assistive technology needs a name and a version.

Related work includes ASSETS, TACCESS, or W4A when the barrier is one those venues publish. A section that only cites vision or NLP papers is not access related work.

The PDF should be accessible even though the CHI desk-reject rule is ASSETS's rule, not automatically CHI's. Confirm CHI's current accessibility requirement. Do not skip tags and alt text.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| CHI template wrong | The CHI audit fails | Fix it in `chi-submission` first |
| No barrier on the first page | Reviewers cannot see the access claim | Name it |
| Community claim from people who were not involved | The claim is larger than the study | Narrow it, and say who was involved |
| Missing consent or pay | `study-ethics` is incomplete | Write the true statement |
| No ASSETS, TACCESS, or W4A citation on a known barrier | The related work is the wrong field | Add the closest paper |

## Output

```text
[CHI access] ready / blocked
[CHI template audit] pass / fail
[Barrier] <one line or missing>
[Involvement] participants / imagined, stated / overclaimed
[Study ethics] complete / missing / not a human study
```

## Reverify each cycle

- https://chi2026.acm.org/chi-anonymization-policy/
- The accessibility subcommittee's extra instructions, if that year publishes any.
- https://assets26.sigaccess.org/call_for_papers.html if you might move the paper.

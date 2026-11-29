---
name: assets-camera-ready
description: Use after an ASSETS acceptance to produce the archived PDF. Restores author names, keeps the accessible file, and adds only the edits the rebuttal promised. Does not add a new study.
---

# ASSETS camera-ready

Use this only after acceptance. Talks and posters are separate skills.

The review file was a single-column anonymous manuscript. The archived version follows the current ACM production path. Confirm whether this year uses TAPS and the `sigconf` option. Do not assume the review layout is the published layout. https://authors.acm.org/proceedings/production-information/taps-production-workflow

## The version that will be published

1. Remove the anonymous option. Restore names and affiliations.
2. Add acknowledgements and the ethics-board detail you removed for review, if the camera-ready instructions allow them.
3. Apply the rebuttal edits you promised. Do not add a study.
4. Keep the PDF accessible. Acceptance does not cancel the access requirement. Recheck tags, headings, alt text, and reading order after the template change. A two-column conversion often breaks reading order.
5. Each author needs an ORCID if the current call still requires one. The 2026 call does.
6. At least one author registers as the in-person presenter if that year's call still requires it.
7. Replace anonymous artifact links with the public ones `assets-artifact` cleared.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Anonymous option still on | The published PDF has no authors | Switch the class option and recompile |
| Reading order broken by the two-column conversion | The archived paper fails the access bar | Retag it after TAPS |
| A new study that was not in the submission or the rebuttal | The paper changed after review | Remove it |
| ORCID missing | The library can block the upload | Each author adds one |
| Promised data link that includes uncleared recordings | Do not publish it | Point at what `datasets` allows, or delete the promise |

## Output

```text
[ASSETS camera-ready] ready / blocked
[Names restored] yes/no
[Accessible after the template change] checked pass / fail / not checked
[ORCID] all authors / missing
[Promised edits] <done or missing>
```

## Reverify each cycle

- The production template and the TAPS deadline.
- Whether the accessibility desk-reject still applies to the final PDF.
- Registration and presentation requirements.
- The rights form.

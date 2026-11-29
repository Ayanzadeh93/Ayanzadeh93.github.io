---
name: icse-camera-ready
description: Use after acceptance at ICSE to restore names and apply only the edits the response promised. Does not add a result.
---

# ICSE camera-ready

Use this only after acceptance. The response belongs to `icse-author-response`. The talk and the poster are separate skills.

Camera-ready may use one extra main-text page in the 2026 snapshot, so 11 plus the reference pages. Restore names. Turn off review and anonymous. Do not take a twelfth content page.

Start from the current instructions: https://conf.researchr.org/track/icse-2026/icse-2026-research-track

## The version that will be published

1. Restore author names and affiliations if the review copy removed them.
2. Add acknowledgements and grant numbers only in this version.
3. Apply the edits the response promised. Do not add a method, a theorem, or an attack.
4. Add a page only if this year's instructions give one.
5. Replace anonymous links with the public ones you are actually releasing.
6. Complete the copyright or open-access step the instructions name. No form name is invented here.
7. Diff the final PDF against the submitted PDF. List every change.

Rebuild from an unmodified template.

## Desk-reject and publication risks

| Finding | Result | Fix |
|---|---|---|
| Anonymous option still on | The published PDF has no authors | Switch the class options |
| Twelfth content page | The stored grant is one page | Cut |
| Preprint still says submitted to ICSE | Stale anonymity leak on the public copy | Update the preprint |

## Output

```text
[ICSE camera-ready] yes/no
[Names restored] yes/no
[Extra page] not allowed / allowed and used / unknown
[Promised edits] <done or missing>
[Publisher step still open] <form or none>
```

## Reverify each cycle

- Whether camera-ready adds pages, and for which track.
- The deadline, the timezone, and the upload site.
- The required copyright or consent form.
- The rule for adding authors after acceptance.

---
name: hri-camera-ready
description: Use after acceptance at HRI to restore names and apply only the edits the response promised. Does not add a result.
---

# HRI camera-ready

Use this only after acceptance. The response belongs to `hri-author-response`. The talk and the poster are separate skills.

The 2026 page described the 8-page limit as camera-ready length for full papers. Do not add a ninth content page unless the acceptance letter gives one. Restore names. Accepted full papers are oral presentations in that snapshot.

Start from the current instructions: https://humanrobotinteraction.org/2026/full-papers/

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
| Ninth content page added at camera-ready | Not granted in the stored 8-page rule | Cut unless the letter allows it |
| sigconf option not restored, names still absent | The published PDF is wrong | Fix the class options and recompile |

## Output

```text
[HRI camera-ready] yes/no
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

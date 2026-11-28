---
name: icalp-camera-ready
description: Use after acceptance at ICALP to restore names and apply only the edits the response promised. Does not add a result.
---

# ICALP camera-ready

Use this only after acceptance. The response belongs to `icalp-author-response`. The talk and the poster are separate skills.

No camera-ready cap is stored. LIPIcs has been the ICALP proceedings series. Confirm the acceptance instructions before you change the class. Restore names.

Start from the current instructions: https://icalppodcspaa2026.cs.rhul.ac.uk/icalp-cfp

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
| Title page still anonymous in the proceedings file | The published paper has no authors | Restore names per the acceptance instructions |
| Submission margins kept when LIPIcs requires its own class | Wrong proceedings format | Rebuild from the acceptance instructions |

## Output

```text
[ICALP camera-ready] yes/no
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

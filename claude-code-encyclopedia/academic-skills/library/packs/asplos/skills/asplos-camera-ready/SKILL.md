---
name: asplos-camera-ready
description: Use after acceptance at ASPLOS to restore names and apply only the edits the response promised. Does not add a result.
---

# ASPLOS camera-ready

Use this only after acceptance. The response belongs to `asplos-author-response`. The talk and the poster are separate skills.

Accepted papers may use 13 pages in the 2026 snapshot. Restore names if the review copy was anonymous. Rebuild from the unmodified template. Do not keep a margin edit.

Start from the current instructions: https://www.asplos-conference.org/asplos2026/cfp/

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
| Still 11 pages when you needed the two extra pages for a promised graph | The promise is unmet | Use the extra pages or drop the promise |
| Margins changed to fit a 14th page | Template violation | Cut to 13 |
| Template not the year's file | The PDF will not match | Rebuild |

## Output

```text
[ASPLOS camera-ready] yes/no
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

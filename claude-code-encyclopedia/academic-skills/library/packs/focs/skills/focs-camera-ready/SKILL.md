---
name: focs-camera-ready
description: Use after acceptance at FOCS to restore names and apply only the edits the response promised. Does not add a result.
---

# FOCS camera-ready

Use this only after acceptance. The response belongs to `focs-author-response`. The talk and the poster are separate skills.

No camera-ready page cap is stored. The submission had no page limit. The proceedings template may differ from the 11-point submission format. Open the acceptance letter before you rebuild.

Start from the current instructions: https://sanjeevkhanna.org/FOCS2026_CFP.html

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
| Proceedings class used without reading the acceptance instructions | The published file may be wrong | Follow the acceptance letter |
| Author names removed even if this year's call did not require anonymity | The published PDF may be missing authors | Read the camera-ready rule before stripping names |

## Output

```text
[FOCS camera-ready] yes/no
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

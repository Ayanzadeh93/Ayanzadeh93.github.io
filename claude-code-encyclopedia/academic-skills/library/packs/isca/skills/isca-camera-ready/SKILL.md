---
name: isca-camera-ready
description: Use after acceptance at ISCA to restore names and apply only the edits the response promised. Does not add a result.
---

# ISCA camera-ready

Use this only after acceptance. The response belongs to `isca-author-response`. The talk and the poster are separate skills.

No camera-ready extra page is stored from the submission guidelines. Do not invent one. Restore names if they were removed. Validate the PDF the way the acceptance letter requires.

Start from the current instructions: https://iscaconf.org/isca2026/submit/guidelines.php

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
| Appendix kept and the body grown past 11 | Over the stored cap | Cut |
| Author names still absent at camera-ready | The published PDF is wrong | Restore them |

## Output

```text
[ISCA camera-ready] yes/no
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

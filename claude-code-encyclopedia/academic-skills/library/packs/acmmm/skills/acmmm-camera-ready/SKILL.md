---
name: acmmm-camera-ready
description: Use after acceptance at ACM Multimedia to restore names and apply only the edits the response promised. Does not add a result.
---

# ACM Multimedia camera-ready

Use this only after acceptance. The response belongs to `acmmm-author-response`. The talk and the poster are separate skills.

Keep the track's page cap. The 2026 snapshot does not say the main track gains a page at camera-ready. Restore names if the review copy was anonymous. Add the published dataset link you will actually leave up.

Start from the current instructions: https://2026.acmmm.org/site/author-instructions.html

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
| Main paper grown past 8 content pages | Over the stored cap | Cut unless the current instructions add a page |
| Dataset link dead | The dataset paper's contribution is missing | Restore the link |
| ACM concepts and keywords still missing | The template is incomplete | Add them |

## Output

```text
[ACM Multimedia camera-ready] yes/no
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

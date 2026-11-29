---
name: aaai-camera-ready
description: Use after acceptance at AAAI to restore names and apply only the edits the response promised. Does not add a result.
---

# AAAI camera-ready

Use this only after acceptance. The response belongs to `aaai-author-response`. The talk and the poster are separate skills.

Switch off the submission option. Restore names. Add acknowledgements only now. Apply promised edits. Do not add a content page unless this year's instructions give one. The AAAI-27 snapshot does not give an eighth content page. Submit source if the instructions still require it.

Start from the current instructions: https://aaai.org/conference/aaai/aaai-27/submission-instructions/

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
| Submission option still on | The published PDF is anonymous | Use the camera-ready example in the kit |
| Eighth content page added | The file does not match the snapshot | Cut it unless the current instructions allow it |
| Checklist claims a release the camera-ready PDF does not link | The artifact claim is false | Add the link or correct the checklist |

## Output

```text
[AAAI camera-ready] yes/no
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

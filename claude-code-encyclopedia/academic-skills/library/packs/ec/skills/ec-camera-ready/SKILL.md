---
name: ec-camera-ready
description: Use after acceptance at EC to restore names and apply only the edits the response promised. Does not add a result.
---

# EC camera-ready

Use this only after acceptance. The response belongs to `ec-author-response`. The talk and the poster are separate skills.

The review appendix is not published. Move any proof you need into the published pages, within the current camera-ready cap. No extra page is stored here. Restore author names as the camera-ready instructions require. The submission number is not a substitute for authors in the final PDF.

Start from the current instructions: https://ec26.sigecom.org/call-for-contributions-acm/papers/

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
| Published PDF still has only a submission number | The authors are missing | Follow the camera-ready format |
| A theorem that lived only in the review appendix disappeared | The published paper lost the proof | Put the needed argument in the body or narrow the claim |
| Body over the current camera-ready cap | The upload fails | Cut |

## Output

```text
[EC camera-ready] yes/no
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

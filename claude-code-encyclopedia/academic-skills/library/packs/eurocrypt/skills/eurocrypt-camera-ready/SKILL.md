---
name: eurocrypt-camera-ready
description: Use after acceptance at Eurocrypt to restore names and apply only the edits the response promised. Does not add a result.
---

# Eurocrypt camera-ready

Use this only after acceptance. The response belongs to `eurocrypt-author-response`. The talk and the poster are separate skills.

The published version is at most 30 pages including references in the 2026 snapshot, using Springer's standard fonts and margins. It should closely match the submission. Restore names. Do not introduce a stronger theorem.

Start from the current instructions: https://eurocrypt.iacr.org/2026/callforpapers.php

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
| Published PDF over 30 pages including references | Over the stored camera-ready cap | Cut |
| A stronger theorem than the one reviewed | The paper changed | Remove it |
| llncs margins still patched | Springer will not match the file | Rebuild |

## Output

```text
[Eurocrypt camera-ready] yes/no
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

---
name: usenix-security-camera-ready
description: Use after acceptance at USENIX Security to restore names and apply only the edits the response promised. Does not add a result.
---

# USENIX Security camera-ready

Use this only after acceptance. The response belongs to `usenix-security-author-response`. The talk and the poster are separate skills.

No USENIX Security camera-ready page grant is stored. Add a page only if the acceptance letter gives one. Restore names if the review copy removed them. Complete the publisher step the letter names.

Start from the current instructions: https://www.usenix.org/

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
| Anonymous review option still on | The published PDF is wrong | Restore names |
| A page added with no grant in the acceptance letter | The upload can be returned | Cut it |
| A result that was not in the reviewed paper | The paper changed after review | Remove it |

## Output

```text
[USENIX Security camera-ready] yes/no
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

---
name: crypto-camera-ready
description: Use after acceptance at CRYPTO to restore names and apply only the edits the response promised. Does not add a result.
---

# CRYPTO camera-ready

Use this only after acceptance. The response belongs to `crypto-author-response`. The talk and the poster are separate skills.

Restore names if the review copy was anonymous. Do not add pages the current instructions do not give. The camera-ready file is the reviewed theorem, plus promised fixes. No publisher form name is stored. Use the form IACR or Springer names that year.

Start from the current instructions: https://crypto.iacr.org/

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
| A stronger theorem than the one reviewed | The paper changed after review | Remove it |
| LNCS class modified | The proceedings format is wrong | Rebuild from the clean class |
| Anonymous block still on | The published PDF is wrong | Restore names |

## Output

```text
[CRYPTO camera-ready] yes/no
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

---
name: vldb-camera-ready
description: Use after acceptance at VLDB to restore names and apply only the edits the response promised. Does not add a result.
---

# VLDB camera-ready

Use this only after acceptance. The response belongs to `vldb-author-response`. The talk and the poster are separate skills.

You already submitted in camera-ready format. A revision must still fit the category cap. Restore names when the instructions say to. Do not move a vision paper to 12 pages because it was accepted.

Start from the current instructions: https://vldb.org/pvldb/volumes/19/submission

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
| Vision paper expanded to a regular paper after acceptance | The reviewed paper was 6 pages | Stay in the accepted category unless the letter says otherwise |
| Names missing when the camera-ready instructions require them | The published PDF is wrong | Restore names |

## Output

```text
[VLDB camera-ready] yes/no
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

---
name: hpca-camera-ready
description: Use after acceptance at HPCA to restore names and apply only the edits the response promised. Does not add a result.
---

# HPCA camera-ready

Use this only after acceptance. The response belongs to `hpca-author-response`. The talk and the poster are separate skills.

No 2027 camera-ready page grant is stored. The track page said camera-ready was TBA. Do not add the two extra pages from the HPCA 2026 camera-ready instructions unless the 2027 letter gives them. Restore names if the review copy was anonymous. IEEE PDF eXpress applied to the 2026 camera-ready cycle. Confirm it still applies.

Start from the current instructions: https://conf.researchr.org/track/hpca-2027/hpca-2027-main-conference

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
| Two extra pages added from the 2026 camera-ready instructions | Not granted for 2027 in the page used here | Wait for the acceptance letter |
| IEEE PDF eXpress skipped when the letter requires it | The upload fails | Run the check the letter names |

## Output

```text
[HPCA camera-ready] yes/no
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

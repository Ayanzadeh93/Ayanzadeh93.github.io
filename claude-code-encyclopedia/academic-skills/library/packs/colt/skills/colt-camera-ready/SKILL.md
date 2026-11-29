---
name: colt-camera-ready
description: Use after acceptance at COLT to restore names and apply only the edits the response promised. Does not add a result.
---

# COLT camera-ready

Use this only after acceptance. The response belongs to `colt-author-response`. The talk and the poster are separate skills.

Keep the PMLR format unless you opt out. The opt-out is a 1-page extended abstract pointing at an open archival version of the paper that was reviewed. Do not use the opt-out to publish a different theorem. Restore names if the review copy was anonymous. No extra page is stored for camera-ready.

Start from the current instructions: https://learningtheory.org/colt2026/cfp.html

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
| Opt-out abstract describes a theorem you did not submit | The proceedings entry is wrong | Point at the reviewed paper |
| Main body grown past 12 pages | Over the stored cap | Cut, unless the current instructions add pages |
| Anonymous title block left on | The published PDF is wrong | Restore names |

## Output

```text
[COLT camera-ready] yes/no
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

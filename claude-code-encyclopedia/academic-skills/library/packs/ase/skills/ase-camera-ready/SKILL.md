---
name: ase-camera-ready
description: Use after acceptance at ASE to restore names and apply only the edits the response promised. Does not add a result.
---

# ASE camera-ready

Use this only after acceptance. The response belongs to `ase-author-response`. The talk and the poster are separate skills.

Research camera-ready may use the 11-plus-2 length in the 2026 snapshot, including the data-availability statement outside the 11. Restore names. Do not grow into a 12th content page. The statement should reference a DOI for public material.

Start from the current instructions: https://conf.researchr.org/track/ase-2026/ase-2026-submission-instructions-and-policies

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
| Anonymous option still on | The published PDF has no authors | Switch the ACM option |
| Data-availability statement still describes an anonymous link | The statement is stale | Replace it with the public DOI or say what is withheld |
| NIER paper compiled with the research page limit | Wrong length | Use the NIER cap |

## Output

```text
[ASE camera-ready] yes/no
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

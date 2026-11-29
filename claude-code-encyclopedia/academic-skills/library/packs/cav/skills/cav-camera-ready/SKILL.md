---
name: cav-camera-ready
description: Use after acceptance at CAV to restore names and apply only the edits the response promised. Does not add a result.
---

# CAV camera-ready

Use this only after acceptance. The response belongs to `cav-author-response`. The talk and the poster are separate skills.

Regular camera-ready may use 20 pages in the 2026 snapshot, excluding bibliography and the data-availability statement. Tool, application, and case-study papers may use 12. Restore names on anonymous categories. Artifact evaluation remains optional.

Start from the current instructions: http://conferences.i-cav.org/2026/cfp/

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
| Regular paper still anonymous | The published PDF is wrong | Restore names |
| Tool paper still missing the authors | Tool papers were not anonymous | Put the authors back if you removed them |
| Page 21 of content | Over the stored camera-ready cap | Cut |

## Output

```text
[CAV camera-ready] yes/no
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

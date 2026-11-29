---
name: kdd-camera-ready
description: Use after acceptance at KDD to restore names and apply only the edits the response promised. Does not add a result.
---

# KDD camera-ready

Use this only after acceptance. The response belongs to `kdd-author-response`. The talk and the poster are separate skills.

Camera-ready may use 9 content pages in the 2026 snapshot, inside a 12-page proceedings limit, so the references and appendix shrink to 3 pages. Move anything you still need. Restore names. Drop the resubmission cover page.

Start from the current instructions: https://kdd2026.kdd.org/research-track-call-for-papers/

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
| Proceedings file still has 8 content pages of material plus a long appendix | Camera-ready allows 9 content pages and only 3 more for references and appendix | Move or cut |
| Resubmission cover page still in the PDF | That page is not the paper | Remove it |
| Anonymous option still on | The published PDF is wrong | Restore names |

## Output

```text
[KDD camera-ready] yes/no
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

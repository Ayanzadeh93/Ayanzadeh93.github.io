---
name: sigmod-camera-ready
description: Use after acceptance at SIGMOD to restore names and apply only the edits the response promised. Does not add a result.
---

# SIGMOD camera-ready

Use this only after acceptance. The response belongs to `sigmod-author-response`. The talk and the poster are separate skills.

Camera-ready may use 13 pages excluding references in the 2027 snapshot. Delete the appendix. If a proof must survive, put it in those 13 pages. Restore names. Follow the PACMMOD conversion the call names.

Start from the current instructions: https://2027.sigmod.org/calls_papers_sigmod_research.shtml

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
| Appendix still in the proceedings ZIP | It is not part of camera-ready | Remove the file and keep any needed proof in the 13 pages |
| Still 12 pages when a promised clarification needed the 13th | The grant is unused and the promise is open | Use the page or drop the promise |
| Anonymous option still on | The published PDF is wrong | Restore names |

## Output

```text
[SIGMOD camera-ready] yes/no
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

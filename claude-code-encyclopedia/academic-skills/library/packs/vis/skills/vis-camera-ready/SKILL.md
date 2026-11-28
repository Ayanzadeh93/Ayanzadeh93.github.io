---
name: vis-camera-ready
description: Use after an IEEE VIS acceptance to produce the VGTC archival file. Restores authors if the review was double-blind, keeps the 9-plus-2 split unless the mail adds pages, and does not add a study.
---

# IEEE VIS camera-ready

Use this only after acceptance. VIS full papers are produced as journal material. Follow the camera-ready mail and https://tc.computer.org/vgtc/publications/journal, not a conference shortcut from another venue.

## The version that will be published

1. If the review was double-blind, restore names and affiliations. Add the acknowledgements you removed.
2. Apply only the response edits you promised. Do not add a study.
3. Rebuild with the current VGTC template. The 2026 submission cap was 9 content pages plus 2. Do not add pages unless the acceptance mail gives them.
4. Recheck the last two pages. They hold references, supplemental links, figure credits, and acknowledgements. They do not hold a new result.
5. Replace anonymous artifact links with the public ones `vis-artifact` cleared.
6. Complete the rights and production forms the mail names.

Guidelines used at submission: https://ieeevis.org/year/2026/info/call-participation/paper-submission-guidelines

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Anonymous author block still on | The archival PDF has no authors | Restore them and recompile |
| A new study after acceptance | The paper changed after review | Remove it |
| Extra pages the mail did not grant | Over the cap you were given | Cut them |
| Identifying data released without consent | Do not publish the link | Point only at what the datasets skill allows |
| An old template used because the review PDF compiled | Production will reject it | Use the current kit |

## Output

```text
[VIS camera-ready] ready / blocked
[Names restored] yes/no/single-blind, nothing to restore
[Pages] <content> + <trailing> · mail allows more: yes/no
[Template] current / old
[Promised edits] <done or missing>
```

## Reverify each cycle

- The production deadline and the rights form.
- Whether acceptance adds pages.
- https://tc.computer.org/vgtc/publications/journal

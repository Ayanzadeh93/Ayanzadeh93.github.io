---
name: rss-camera-ready
description: Use after an RSS acceptance to produce the proceedings PDF. Restores author information the review copy removed, keeps the template unmodified, and embeds fonts. Does not add a new result.
---

# RSS camera-ready

Use this only after acceptance. The talk or demo session is a different skill.

## The version that will be published

1. Restore names and affiliations if the review copy removed them.
2. Apply only the response edits you promised. Do not add a result.
3. Rebuild from the unmodified RSS template. No "Draft" or "To appear" marks. No page numbers, unless the camera-ready mail explicitly asks for them.
4. Embed all fonts. The author page says missing fonts delay the proceedings.
5. Replace anonymous links with the public ones `rss-artifact` cleared.
6. Submit the rights form the mail names.

The standing page does not give a camera-ready page cap. Do not invent one, and do not paste in extra sections because there is no cap.

Author page: https://roboticsconference.org/information/authorinfo

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Fonts still not embedded | The proceedings are blocked | Re-export |
| Template patched in the final file | Production delay | Rebuild unmodified |
| A new study after acceptance | The paper changed after review | Remove it |
| A promised URL that does not resolve | The camera-ready claim is false | Fix it or delete it |
| Page numbers added out of habit | They violate the author page unless the mail overrides it | Remove them and confirm the mail |

## Output

```text
[RSS camera-ready] ready / blocked
[Names restored] yes/no/not removed in review
[Fonts embedded] yes/no
[Template] unmodified / patched
[Promised edits] <done or missing>
```

## Reverify each cycle

- The camera-ready deadline.
- Whether the no-page-number rule still applies to the final PDF.
- The rights form.
- https://roboticsconference.org/information/authorinfo

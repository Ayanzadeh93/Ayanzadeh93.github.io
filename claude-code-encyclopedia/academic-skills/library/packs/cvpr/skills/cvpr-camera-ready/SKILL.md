---
name: cvpr-camera-ready
description: Use after a CVPR acceptance to produce the final PDF. Restores author names, applies only promised edits, and checks the publisher steps. Does not add a new contribution.
---

# CVPR camera-ready

Use this only after acceptance. The response belongs to `cvpr-author-response`. The talk and the poster are separate skills.

Read the current camera-ready instructions before changing the style file. Start from the kit: https://github.com/cvpr-org/author-kit

## The version that will be published

1. Switch off the anonymous option. Put author names and affiliations back. Remove the placeholder footnote.
2. Add acknowledgements and grant numbers only in this version.
3. Apply the edits the response promised: a missing baseline, a clarified sentence, a fixed citation. Do not add a new method.
4. The CVPR 2026 snapshot does not give an extra content page at camera-ready. Do not add one unless this year's instructions do.
5. Replace anonymous code links with the public ones you are actually releasing. Match `cvpr-artifact`.
6. Complete whatever copyright or open-access step the current instructions name. CVPR papers have been published through the CVF open-access site and IEEE Xplore. Confirm both still apply before you tell the user to upload twice.
7. Diff the final PDF against the submitted PDF. List every change.

Rebuild from an unmodified kit. Do not keep a margin edit that survived review.

## Desk-reject and publication risks

The paper is already accepted. These are the failures that get the files sent back or that publish the wrong version.

| Finding | Result | Fix |
|---|---|---|
| Anonymous option still on, or a blank author block | The published PDF is wrong | Switch the kit option and recompile |
| A section that was not in the submission and was not promised | The paper changed after review | Remove it |
| Extra page added without permission in the current instructions | The upload fails or is returned | Cut back to the allowed length |
| Style file still patched | The final PDF does not match the venue | Rebuild from a clean kit |
| Public link promised in the response and missing here | The artifact claim is false | Add the link or delete the promise |
| Copyright or publication form unsigned | The paper is not in the proceedings | Finish the form named in the instructions |

## Output

```text
[CVPR camera-ready] ready / blocked
[Names restored] yes/no
[Extra page] not allowed / allowed and used
[Promised edits in the PDF] <list with done or missing>
[Publisher step still open] <form name or none>
[Diff vs submission] <short list>
```

## Reverify each cycle

- Whether camera-ready adds a page.
- The deadline, the timezone, and the upload site.
- Required copyright or consent forms.
- Whether CVF open access and IEEE Xplore are both still required.
- The rule for adding authors after acceptance.

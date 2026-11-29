---
name: corl-submission
description: Use when auditing a CoRL manuscript before upload. Checks the live call, the template, and anonymity.
---

# CoRL: submission

The claim connects a learning method to a robot or a control problem. A vision-only paper or a pure theory paper is a weak fit.

Format: The CoRL LaTeX template. Use the final option only for the camera-ready copy.

Length: CoRL 2026 instructions: 8 pages for the main paper. Acknowledgements, references, and the optional appendix do not count. Reviewers are not required to read the appendix. Camera-ready allows a 9th main page in that year's note.

Anonymity: Follow the call. Do not leave names in a double-blind review file.

Open the current call before acting on a number. If it disagrees with this skill, follow the live page.

- https://sites.google.com/corl.org/corl2026/contributions/instruction-for-authors
- https://sites.google.com/corl.org/corl2026/contributions/instruction-for-authors

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Using another venue's template or page cap | Desk reject or a wasted cycle | Rebuild from the call above |
| A claim this venue does not review | Early reject | ICRA or the venue named in the topic test |
| Identity in a double-blind file | Desk reject when the call requires anonymity | Strip names, grants, and identifying URLs |

## Output

```text
[CoRL submission] ready / blocked / not this stage
[Checked URL] <url or not opened>
[Blocker] <one line or none>
```

## Reverify each cycle

- CoRL 2026 instructions: 8 pages for the main paper. Acknowledgements, references, and the optional appendix do not count. Reviewers are not required to read the appendix. Camera-ready allows a 9th main page in that year's note.
- OpenReview. Read the current response rule. Do not assume a CVPR one-page PDF.
- Confirm the current CoRL poster or spotlight format.

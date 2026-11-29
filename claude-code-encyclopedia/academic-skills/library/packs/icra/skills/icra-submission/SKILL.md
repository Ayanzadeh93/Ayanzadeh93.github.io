---
name: icra-submission
description: Use when auditing an ICRA manuscript before upload. Checks the live call, the template, and anonymity.
---

# ICRA: submission

Say what the robot does, in the real world or in a stated simulation. A simulation-only result has to be labeled as simulation. Do not cite unofficial ICRA submission pages.

Format: The IEEE conference template from the official kit.

Length: No page limit is stored. Open the official IEEE RAS author kit for that ICRA. Ignore unofficial conference sites that reuse the ICRA name.

Anonymity: Follow the call. Do not leave names in a double-blind review file.

Open the current call before acting on a number. If it disagrees with this skill, follow the live page.

- https://www.ieee-ras.org/
- https://www.ieee-ras.org/

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Using another venue's template or page cap | Desk reject or a wasted cycle | Rebuild from the call above |
| A claim this venue does not review | Early reject | IROS or the venue named in the topic test |
| Identity in a double-blind file | Desk reject when the call requires anonymity | Strip names, grants, and identifying URLs |

## Output

```text
[ICRA submission] ready / blocked / not this stage
[Checked URL] <url or not opened>
[Blocker] <one line or none>
```

## Reverify each cycle

- No page limit is stored. Open the official IEEE RAS author kit for that ICRA. Ignore unofficial conference sites that reuse the ICRA name.
- Use the official rebuttal instructions for that year.
- Confirm the official poster or video rules. ICRA videos are often part of the submission. Check the kit.

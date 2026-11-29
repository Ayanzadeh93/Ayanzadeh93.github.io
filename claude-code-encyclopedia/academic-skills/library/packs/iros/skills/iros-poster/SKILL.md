---
name: iros-poster
description: Use when IROS assigns a poster or an interactive session. Confirms the board before choosing a size, then places the robot, the task, and one result. Does not build the talk.
---

# IROS poster

Use this only if the acceptance mail says poster or interactive. A talk uses `iros-oral`.

No board size is stored here. Open the presenter instructions before you choose a size or a logo. Do not reuse a CVPR or ICRA board.

Call for the conference: https://2026.ieee-iros.org/contribute/call-for-papers/

## What goes on it

Five blocks: the claim, the platform, the task, the result, and a way to follow up. The claim is readable from about two meters. If the result is simulation, the platform block says the simulator, not "real robot."

A QR code, if the instructions allow one, goes to the public paper, not to a private drive.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| Size copied from another conference | It does not fit the board | Rebuild at the confirmed size |
| The paper PDF scaled onto the board | Unreadable | Use the five blocks |
| Simulation presented as hardware | The poster overclaims | Use the camera-ready wording |
| QR code to a review URL | The follow-up leaks or fails | Point at the public paper |

## Output

```text
[IROS poster] size confirmed: <dimensions and URL, or unverified>
[Blocks] claim, platform, task, result, follow-up
[Setting] robot / simulation
[QR] none / public paper
```

## Reverify each cycle

- Whether you even have a poster. Do not print one for an oral.
- Board size, orientation, and logo.
- The print deadline.

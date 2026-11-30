---
name: fast-artifact
description: Use when preparing FAST artifact evaluation, with its short gap after acceptance, three badges, README sections, and two-page appendix. Does not alter the paper's claims.
---

# FAST artifact

Use this before the decision, as the official call for artifacts itself urges: https://www.usenix.org/conference/fast27/call-for-artifacts

## Facts, FAST '27

- Optional, after acceptance, no effect on acceptance. Single-blind: they know you.
- Submission 12 days after the spring decision (16 June 2026) or 9 days after the fall one (17 December 2026).
- Two steps on HotCRP: registration with the accepted paper and topics, then a stable URL or archive with the badges you choose. After the deadline URL and badges cannot change. Tick "ready for review".
- **Available**: permanent public place (Chameleon Trovi, CloudLab, Zenodo, institutional), not a personal page.
- **Functional**: documented, complete, exercisable.
- **Reproduced**: the committee obtains the main results within tolerance.
- Kick-the-tires phase in the first two weeks, with a chance to fix.
- Passing papers add an Artifact Appendix of up to two pages and carry badges on page one.
- A contact must answer mail in the period.
- Digital artifacts only. Paper proofs and physical objects are not accepted: give remote access to special hardware.
- No analytics or tracking on the artifact's site.
- Destructive behaviour is flagged boldly in the README.

## Contents required

The accepted paper. A README with two sections: **Getting Started Instructions** (about 30 minutes to a working hello-world) and **Detailed Instructions**. Explicit **claims**: the call suggests listing the paper's questions at the start of the evaluation and turning them into claims.

## Storage-specific traps

| Trap | Fix |
|---|---|
| Script formats `/dev/nvme0n1` | Require a variable, print the device and its contents, ask, refuse mounted ones |
| Needs your exact SSD | Remote access, and a loop-device or emulated path that shows the shape |
| Aging takes two weeks | Ship the aged image, with the script that made it |
| Results depend on drive wear | State tolerance, give before and after SMART |
| Kernel patch | VM image that boots it |
| Crash tests need power control | Simulated crash, with recorded images from real ones |
| Runs longer than a day | A screencast and a scaled version, which the call accepts for such cases |
| 400 GB trace | A sample with the same shape, and the full one deposited |

```bash
# refuse to touch anything that is mounted, has partitions, or was not named explicitly
DEV=${TARGET_DEV:?set TARGET_DEV=/dev/... to a disk you can erase}
[ -b "$DEV" ] || { echo "STOP: $DEV is not a block device"; exit 1; }
lsblk -no MOUNTPOINT "$DEV" | grep -q . && { echo "STOP: $DEV or a partition of it is mounted"; exit 1; }
[ "$(lsblk -no NAME "$DEV" | wc -l)" -eq 1 ] || { echo "STOP: $DEV has partitions"; exit 1; }
printf 'This erases %s. Type the device name to continue: ' "$DEV"; read -r a; [ "$a" = "$DEV" ] || exit 1
```

Put it at the top of every script that writes to a device. An evaluator's data is worth more than a badge.

## Rehearsal

Someone outside the project, on another machine, follows the README with you silent. The call recommends this too. Do it a month before the decision.

## Output

```text
[FAST artifact] rehearsed <date> by <name>, minutes to hello <n>
[Badges] available / functional / reproduced · claims <n> mapped
[Destructive scripts] guarded <n of n>, flagged in README
[Hardware] remote <x> / emulated path shows <x>
[Long runs] screencast, scaled version
[Appendix] 2 pages drafted · contact <name>
```

## Reverify each cycle

- Dates, badges, packaging advice, and appendix template.

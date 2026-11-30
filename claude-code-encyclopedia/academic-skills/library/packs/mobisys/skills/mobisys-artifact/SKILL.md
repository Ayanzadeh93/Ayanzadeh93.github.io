---
name: mobisys-artifact
description: Use when preparing a MobiSys artifact or release of code, hardware, models, and human data. Evaluation is optional and follows acceptance. Does not decide claims.
---

# MobiSys artifact

Use this from acceptance, and earlier for anything that needs consent.

Call: https://www.sigmobile.org/mobisys/2027/call_for_papers/

Artifact page, still "to be announced" when read on 29 November 2026: https://www.sigmobile.org/mobisys/2027/artifact_evaluation/

## What is promised by opting in

The paper call says authors of accepted papers may opt for evaluation, after the decision. By doing so they commit to providing the implementations, models, test suites, benchmarks, and data used to derive the results. That is broad. Before opting in, list each and mark who could object: a company, an ethics board, a participant, a chip vendor. If the list has a "no", ask the artifact chairs how to handle it. Badges depend on their answer.

Taking part or not, the call encourages enough information in the paper for others to replicate.

## Packing a thing that moves

Evaluators do not have your board, your phones, or your corridor. Give levels:

1. **Replay.** Recorded sensor data into your pipeline, out come the figures. Any laptop. This is the level that must never fail.
2. **Emulator or bench.** The app on an emulator with replayed sensors, or the firmware in a simulator.
3. **Device.** An installable build, the exact models it was tested on, and steps with screenshots.
4. **Hardware.** Schematics, layout, bill of materials with part numbers, assembly photos, and calibration procedure. Offer remote access or a video call with the bench.

Say which claims each level supports.

## Mobile-specific traps

- Signing keys and store accounts in the repository. Remove them from history too.
- Models in a format tied to one runtime version. Export a second.
- Downloaded weights from a share that expires.
- App needs a server. Ship it, or a stub with recorded replies.
- Hidden vendor libraries without redistribution rights. Give the download step.
- Permissions the app does not need. Evaluators notice.

## Human data

Release only under consent for release. Check for voices, faces, GPS near home, screen recordings with notifications, and Bluetooth addresses of bystanders. Remove session times to the day if times identify shifts. Have someone else try to find a participant. Add a datasheet: who, how recruited, what is missing, what it must not be used for.

## Write the guide for a tired stranger

Estimated time per step, expected screen after each, what to do if it differs. State the shape to expect, with tolerance. Power numbers will differ by device. Ratios may hold.

## Output

```text
[MobiSys artifact] evaluation: opt in / not / undecided · page announced: yes/no
[Commitment] implementation, models, tests, benchmarks, data: <yes or blocker each>
[Levels] replay <min> · emulator <min> · device <models> · hardware <files>
[Claims per level] <list>
[Human data] consent covers release <n of n> · checks done <list>
[Secrets removed] keys, accounts, addresses: yes/no
```

## Reverify each cycle

- The artifact page, which had no rules yet, and the badge types.

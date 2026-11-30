---
name: mmsys-experiments
description: Use when designing MMSys experiments on streaming, coding, XR, generated media, or machine consumers. Covers traces, subjective tests, and timing. Does not archive runs.
---

# MMSys experiments

Use this before the first long run.

Call: https://2027.acmmmsys.org/research-track.html

## Streaming

- Several public trace sets: mobile, fixed, and one with deep fades. Report each.
- Replay through a real stack when the claim concerns transport. Simulators for parameter sweeps, with one point checked against the real player.
- Start-up, stall time, stall count, bitrate, switches, and quality, all shown apart. A single QoE score may follow, with a sensitivity study of its weights.
- Distributions over sessions. The tenth percentile is where viewers leave.
- Two clients sharing a link, and one beside a download.
- Low latency: live offset and catch-up behaviour, not only throughput.

## Coding

Rate and quality curves at four points or more on a declared set, with difference measure and encoding and decoding time. Content unlike your training: text, games, grain, dark scenes. Decoder on the target device.

## XR and volumetric

Head and hand traces from people, not scripted paths. Motion to photon measured with a camera or photodiode and the method's error. Frames missed per minute. Comfort if people wear it, with a stopping rule. Re-projection on and off.

## Generated media

Separate fidelity, adherence, time consistency, and speed to first frame. Use people for at least a sample. Report seeds and the share of failures discarded. State training data and possible overlap with the test.

## Machines as viewers

Task accuracy against rate, at the operating point of the task. Include the time to result. Show what happens with packet loss. Compare with sending ordinary video to the same model.

## People

| Decide | Before starting |
|---|---|
| Question | One, such as "which would you keep watching?" |
| Method | A recommendation by number and edition |
| Stimuli | Clips, order, training set, anchors |
| Participants | How many and why, vision checks, who is excluded |
| Place | Lab or crowd, screen, distance, light |
| Analysis | Model, outlier rule, interval |
| Approval | Before recruiting |

Crowd tests need device checks and attention checks with a rule for removal. Report how many were removed. Differences smaller than the interval are ties, and a tie can be the result you need ("same quality, 30% fewer bits").

## Energy

Measure at the device with fixed brightness and volume, long enough to warm up. Attribute to network, decode, and display by subtraction runs.

## Failure

Pick the clip, trace, or viewpoint that breaks it. Show frames.

## Output

```text
[MMSys evidence] <claim> -> <experiment> -> <figure>
[Trace sets] <names>, test only: yes/no
[Components shown apart] start, stall, rate, switch, quality
[Timing method] <instrument, error>
[People] n <x>, recommendation <x>, removed <n>, approval <x>
[Generated/AI] seeds, discards, methods text: <ok>
[Break case] <shown>
```

## Reverify each cycle

- Policy on participants and on AI in research.

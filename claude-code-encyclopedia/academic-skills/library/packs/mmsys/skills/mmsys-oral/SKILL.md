---
name: mmsys-oral
description: Use when preparing an MMSys talk in Ghent. Plans for projection, sound, and playback that may betray the result. Does not make the demo.
---

# MMSys oral

Use this when the program is published. The pages read for 2027 give no slot length and no rule on remote speakers. Ask both.

Site: https://2027.acmmmsys.org/

## The projector is part of your experiment

It will clip highlights, drop colour, scale your frames, and hold 60 Hz if lucky. Differences of one JND vanish. So:

- Show differences enlarged: 4x crops, nearest neighbour.
- Add a difference map or a plot beside frames.
- Slow down motion artifacts, and label the speed.
- For latency use a side-by-side with a running clock.
- For audio bring headphones for questions, and show spectrogram or timing on the slide.
- For stereo and XR play a capture, and invite people to the headset later.

Test on the room's machine in a break. Bring the video inside the slides, as a file, and online.

## Plot of the talk

1. **Play the failure** (10 seconds). Silence. Say what they saw.
2. **Find it in the pipeline.** The numbered path from the paper. Light up one station.
3. **Why it is hard there.** The constraint, in one number: milliseconds, bits, watts.
4. **The idea**, on the same clip.
5. **Play it fixed.**
6. **Is it always so?** Distribution over sessions with the tenth percentile marked. Components apart.
7. **Did people notice?** The rating plot with intervals.
8. **Play the case that still fails.**
9. **What you can take**: repository, dataset, trace set, with badge if awarded.

Do not skip 8. It is the most watched slide.

## Short slots

1, 2, 4, 5, 6, 8.

## Audience

Network people, codec people, graphics people, perception people, and industry. Each distrusts the others' metric. One line per group on the evaluation slide: traces and stack; preset and curve; frame time; people and method; cost.

## Questions

Player and version? Ladder? Which metric model? Did you retrain the learned rival? Audio? Energy? Does it survive an ad insertion, a seek, a switch of network? What was generated, and how was it checked?

## Output

```text
[MMSys talk] minutes <n, source>
[Clips] failure, fixed, still failing: <files tested on room machine>
[Enlarged] crops <x>, clock <yes>, slow motion labelled
[Evaluation line per group] network, codec, graphics, people, cost
[Fallback] stills for each clip: ready
[Takeaway link] <URL>
```

## Reverify each cycle

- Slot, remote rule, projector format, and whether posters accompany talks.

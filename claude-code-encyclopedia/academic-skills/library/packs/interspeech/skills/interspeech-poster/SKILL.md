---
name: interspeech-poster
description: Use when designing an Interspeech poster or a Show and Tell demonstration: layout, audio at a noisy board, demo paper and video requirements. Does not print.
---

# Interspeech poster

## What is known

Interspeech presents work in oral, poster and technology demonstration sessions. The pages read on 2026-12-07 give no poster size or orientation, so wait for the presenter instructions before sending anything to print.

## A board that reads at two metres

| Zone | Content |
|---|---|
| Top | Title and the finding as a sentence |
| Left | The problem, with a marked spectrogram or an example transcript |
| Centre | Method picture, few boxes |
| Right | One table or curve, and the limit |
| Bottom | QR code to audio and code, contact |

The headline sentence should work for someone who never stops: "Prosody helps question detection in dialogue, not in read speech" (an invented example).

## Sound at a poster

Halls are loud. Bring two pairs of closed headphones or a splitter, a tablet or phone with clips ready to play in one tap, and wipes. Offer the baseline first without saying which is which, then reveal; visitors remember what they judged blind.

Do not rely on conference wifi for audio.

## Show and Tell is different

It is a separate call for interactive demonstrations, with its own dates: submission 9 March and camera-ready 9 June 2027, both deadlines at 23:59 anywhere on Earth, with notification on 2 June.

| Part | Requirement |
|---|---|
| Paper | At most 2 pages excluding references, in the Interspeech 2027 kit |
| Video | At most 5 minutes, MP4 with H.264 and AAC, at most 1080p, at most 300 MB |
| Demo | Interactive, beyond slides, videos or simulated graphs |

The demo may relate to a published paper or to a 2027 submission, but must not have been shown as it is at a recent Interspeech. The final video becomes public, and at least one presenter must register and demonstrate in person.

Source: https://interspeech2027.org/calls/call_show_and_tell/

Check the video before upload:

```bash
command -v ffprobe >/dev/null || { echo "STOP: ffprobe missing"; exit 1; }
ffprobe -v error -show_entries format=duration,size:stream=codec_name,height -of default=nw=1 demo.mp4
```

Require a duration of 300 seconds or less, h264 and aac, height of 1080 or less.

## Output

```text
[Poster] size <from instructions or pending>
[Headline] <sentence>
[Audio] offline, headphones <n>
[Demo] paper <pages>, video <length, codec>, or not applicable
```

## Reverify each cycle

- Board size, demo limits and dates.

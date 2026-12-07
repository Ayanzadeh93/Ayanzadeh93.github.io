---
name: raid-supplementary
description: Use when deciding what belongs in appendices or supplementary files of a RAID submission, which has no appendix page limit at submission but a total limit at camera-ready. Plans material. Does not upload.
---

# RAID supplementary

## The 2026 rule

| Item | Rule |
|---|---|
| Body | 20 pages excluding references |
| Appendices at submission | No page limit |
| Reviewer duty | Not obligated to read appendices or any supplementary material |
| Camera-ready | A total page limit will apply |

Source: https://raid2026.org/call.html

The pages read on 2026-12-07 do not give the number for that camera-ready total.

## Unlimited does not mean unread-proof

A long appendix cannot rescue a thin body, and it may have to shrink later. Sort material by what happens if it is skipped.

| If skipped, the reviewer | Put it in |
|---|---|
| cannot judge the claim | body |
| still believes it but may want to check | appendix |
| wants to reuse your work | released repository |

## Typical appendix contents

- Full list of features, rules or signatures.
- Extra per-family or per-device results.
- Longer disclosure timeline.
- Survey or interview instrument.
- Proof of a detection bound.

The disclosure steps and data protection description must be discussed in detail in the submission; keep that in the body.

## Prepare for the cut

Before submitting, mark each appendix as "keep in camera-ready" or "move online". Write body references so that a moved appendix becomes a citation to an extended version by changing one macro.

```latex
\newif\ifextended \extendedtrue
\newcommand{\fulltable}{\ifextended Appendix~\ref{app:full}\else the extended version~\cite{ext}\fi}
```

## Demonstration videos and traces

If you link a video of an attack or a trace archive, host it without account names, strip window titles, shell prompts and host names, and remember reviewers may never open it.

```bash
command -v exiftool >/dev/null || { echo "STOP: exiftool missing; check video metadata by hand"; exit 1; }
[ -d media ] || { echo "STOP: no media folder"; exit 1; }
exiftool -r -Author -Creator -Artist -HostComputer -GPSPosition media
```

Watch the video once, full screen, looking only for names.

## Dangerous content

Do not attach live malware or a weaponised exploit to a submission. Offer hashes, behaviour descriptions and a controlled access route.

## A worked sorting

An invented example. A router-firmware paper has: the exploit chain (body), 40 pages of per-model results (a summary table in the body, the rest online), the disclosure timeline (short version in the body, dated log in an appendix), and the extraction scripts (repository). After sorting, the appendix is six pages, and nothing a reviewer needs is in it.

## Output

```text
[Body] <pages>/20
[Appendices] <list: keep / move online>
[Claims depending on appendix] <list or none>
[Media] anonymised yes / no
```

## Reverify each cycle

- Appendix allowance, camera-ready total.

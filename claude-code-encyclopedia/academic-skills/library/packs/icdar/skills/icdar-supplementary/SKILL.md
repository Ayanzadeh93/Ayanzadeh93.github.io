---
name: icdar-supplementary
description: Use when you have material beyond 17 pages for an ICDAR paper and must decide what to cut, link or keep. Does not assume a supplement upload exists.
---

# ICDAR supplementary

## What is and is not said

The call and instruction pages read on 2026-12-07 do not mention supplementary material for review. The camera-ready page says not to include any supplementary files in the upload to the publisher. The CMT form may offer an attachment field; if it does, follow its instructions, and if it does not, assume reviewers see only the PDF.

Camera-ready page: https://icdar2027.org/camera-ready-paper-submission

## The 17 page rule cannot be dodged

The limit includes figures and references, and over-length manuscripts are rejected without review. An appendix is part of the manuscript, so it counts.

## Where overflow can go

| Material | Home |
|---|---|
| Code, configs, extra qualitative pages | Anonymous repository linked from the paper |
| Dataset samples and guidelines | Same, if rights allow |
| Proof or derivation a claim rests on | Inside the 17 pages |
| Full per-class tables | Repository, with the summary in the paper |

Anything behind a link is optional reading. A reviewer is under no obligation to follow it, and it disappears from the argument if the link fails.

## Link hygiene

- The link must work without a login.
- It must not log visitors in a way that you inspect.
- Freeze it at the deadline; changing it during review looks like adding results.
- No author names in file metadata, commit history or image EXIF.

```bash
D=extra
command -v exiftool >/dev/null || { echo "STOP: exiftool missing; image metadata not checked"; exit 1; }
[ -d "$D" ] || { echo "STOP: no folder $D"; exit 1; }
exiftool -r -Author -Creator -Artist -OwnerName -Copyright -GPSPosition "$D"
```

Scans and phone photographs of documents often carry a camera owner or location.

## Cutting to fit

In order of least damage:

1. Merge two qualitative figures into one with four crops.
2. Replace a related work paragraph with a sentence and citations.
3. Move secondary dataset results to one table.
4. Shorten the method's description of standard components to a citation.

Do not reduce font size, line spacing or margins: breaking the LNCS format is itself a ground for rejection without review.

## After acceptance

The published paper is what survives. If the repository matters, give it a tagged release and, ideally, an archival deposit, and cite it in the camera-ready.

## A test of self-sufficiency

Disconnect from the network and read your PDF. If any claim in the abstract cannot be verified from what is on the pages, bring that evidence back in.

## Output

```text
[Pages] <n>/17 with appendix
[Linked material] <what>, works signed out yes/no
[Metadata] cleared yes/no
[Claims supported in PDF] all / <gap>
```

## Reverify each cycle

- Any new supplement rule or CMT upload slot.

---
name: mmsys-supplementary
description: Use when an MMSys paper exceeds its limit or wants to attach video. Applies each track's length and keeps the research paper self-contained. Does not build repositories.
---

# MMSys supplementary

Use this to decide what is on paper and what is only on disk.

Call: https://2027.acmmmsys.org/research-track.html

## Limits by track

| Track | Pages | References |
|---|---|---|
| Research | up to 10 | extra |
| Special session 1 | up to 6 preferred, up to 10 considered | excluded |
| Open source and datasets | up to 6 | extra |
| Demos and industry | up to 6 | extra |
| Doctoral symposium | up to 4, single column | excluded |

The research page does not mention appendices or supplementary video. Ask the chairs, or look for an upload field in HotCRP, before building a plan on one.

## If a video is accepted

Make it evidence. Side by side, same time, same trace, labels burned in, unscaled crops. Thirty to ninety seconds. No music, no names, no logos, neutral file metadata. Put the same conclusion in the paper with frames, for the reader who does not press play.

```bash
ffmpeg -i in.mp4 -map_metadata -1 -map_chapters -1 -c copy clean.mp4 && ffprobe -v error -show_entries format_tags -of json clean.mp4
```

## Ten pages

Where space goes in this field, and what can shrink:

| Usual use | Better |
|---|---|
| History of adaptive streaming | Two sentences |
| Player architecture | One numbered figure |
| A CDF per metric per trace set | Small multiples, shared axes |
| A table of every clip | One row per genre, list in the repository |
| Equations of a known QoE model | Citation and weights |
| Screenshots of the interface | None |
| All ablations | The two that were not obvious |

Do not shrink frames. A reader must see the artifact you speak of. Prefer one large pair to six thumbnails.

## Essential on paper

Trace and clip selection rule, ladder, buffer, rivals' tuning, components apart, people's numbers, timing method, AI use in methods, break case.

## Moving to the other track

If cutting to ten removes the description of the dataset or tool, consider a separate open source submission with its own contribution: collection, design, usefulness. The two may not be the same paper, and its blinding differs: it names the authors while the research paper hides them. If both are under review at once, a reader can connect them. Ask the chairs how they want it handled.

## Output

```text
[MMSys space] track <x> · pages <n> of <limit>
[Video] accepted by <field/mail>: yes/no · metadata stripped
[Cut] <item -> replacement>
[Frames] shown at native scale: <n>
[Essentials on paper] <checked list>
[Split to open source] yes/no, chairs asked: yes/no
```

## Reverify each cycle

- Limits of the chosen track and whether uploads are offered.

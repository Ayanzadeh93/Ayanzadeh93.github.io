---
name: icme-supplementary
description: Use when assembling the ICME supplement: anonymized video, audio, appendices and related submissions in one ZIP of at most 20 MB, each referenced from the paper. Does not move core evidence out.
---

# ICME supplementary

The author instructions allow optional anonymized supplements, all compressed into a single ZIP of at most 20 MB. Reviewers are not obliged to open them.

Instructions: https://2027.ieeeicme.org/authors/initial-author-instructions

## Allowed

- A short presentation summarising the paper.
- Videos of results that cannot be shown in the paper.
- Screen recordings of demonstration programs.
- Anonymized related submissions to other venues.
- Appendices or technical reports with proofs, more experiments or derivations.

## Layout

```
supp.zip
  README.txt        what to open first, three lines
  results/          01_failure_fix.mp4, 02_hard_cases.mp4
  audio/            pairs named A_input, B_baseline, C_ours
  appendix.pdf
```

## Make 20 MB enough

Choose five examples, not fifty. Encode with a widely playable codec, at a bitrate that does not hide your artefacts. For a compression paper this matters: never recompress outputs. Show crops, losslessly if needed, and say so.

```bash
ls -l supp.zip | awk '{ if ($5 > 20*1000*1000) print "OVER 20 MB:", $5; else print "size ok:", $5 }'
unzip -l supp.zip | grep -iE '__MACOSX|\.DS_Store|\.git/' && echo "REMOVE system files"
rm -rf x && mkdir x && unzip -q supp.zip -d x && grep -rniE '/Users/|/home/|@[a-z0-9.-]+\.(edu|ac\.)' x | head
for f in x/*/*.mp4; do ffprobe -v error -show_entries format_tags -of default=nw=1 "$f"; done
```

## Anonymity inside media

Watch each video for logos, lab walls, name tags, window titles and file paths. Listen for names. Strip container tags.

## Point at it

Each file needs a sentence in the paper. The paper must still stand if nobody opens the ZIP.

## README that gets read

```
1. results/01_failure_fix.mp4  (40 s)  the claim in Figure 1, playing
2. results/02_hard_cases.mp4   (30 s)  where we still fail
3. appendix.pdf  section A      the ablation referred to in Section 4.3
```

## Choosing examples honestly

State how examples were chosen: first N of the test list, random with a fixed seed, or picked to show a behaviour. Mix at least one of the first two with the picked ones.

## Related submissions

If a paper of yours under review elsewhere is close, the instructions allow an anonymized copy in the supplement. Add one paragraph that states the difference. It does not make significant overlap acceptable.

## Output

```text
[Supplement] <size>/20 MB, <n> files, README present
[Referenced] every file: yes/no
[Anonymity] frames, audio, tags, paths: clean
```

## Reverify each cycle

- Size cap and allowed content.

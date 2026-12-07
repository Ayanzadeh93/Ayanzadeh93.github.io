---
name: aamas-supplementary
description: Use when deciding what goes into the single AAMAS supplementary zip versus the 8 pages, keeping it under the size cap, anonymous, and ready to publish after acceptance. Does not review the science.
---

# AAMAS supplementary

## The rules for the zip

- Optional, one zip file, no more than 25MB.
- It may hold fuller proofs, experiment details, code, data and other material that helps reproduction.
- Reviewers are not required to open it.
- It is not for an extended or corrected version of the paper.
- Anything essential for understanding or judging the work has to be in the paper.
- It must not break anonymity.
- IFAAMAS does not publish it, but accepted authors, in Proceedings or Findings, should post a revised version openly in archival form at publication and cite it in the camera-ready.

An appendix placed inside the paper PDF is part of the paper and counts toward the 8 pages, per the Q&A.

## Sort your material

| Material | Place |
|---|---|
| Theorem statements, assumptions, proof idea | paper |
| Routine algebra, extended case analysis | zip, as a PDF appendix |
| The figure that supports the headline claim | paper |
| Per-environment curves, extra population sizes | zip |
| Prompts central to the method | short form in paper, full text in zip |
| Transcripts, logs, raw simulation output | sample in zip, full set released later |
| Code | zip |
| AI assistance records | paper or zip, as the policy allows |

## Layout that a reviewer can use in five minutes

```text
supp/
  README.txt        what is here, which claim each item backs
  appendix.pdf      proofs and extra tables, numbered A, B, C
  code/             source, run.sh, requirements.lock
  data/             small samples, instance generators
  results/          csv files behind each figure
```

## Staying under 25MB

Model checkpoints, videos and full logs are what break the limit. Ship generators instead of generated instances, one checkpoint only if a script needs it, short low-resolution clips for robot or simulation behaviour, and a sample of transcripts with the selection rule written down. State what was left out.

## Anonymity and size check

```bash
Z=supp.zip
command -v unzip >/dev/null 2>&1 || { echo "STOP: unzip not installed"; exit 1; }
unzip -tq "$Z" >/dev/null 2>&1 || { echo "STOP: $Z is not a readable zip"; exit 1; }
s=$(wc -c < "$Z"); [ "$s" -gt 25000000 ] && echo "LOOK: $s bytes, above 25 million; the cap is 25MB"
unzip -Z1 "$Z" | grep -E '(^|/)\.git/|\.DS_Store|__MACOSX|\.env$' && echo "REMOVE the entries above"
d=$(mktemp -d); unzip -qq "$Z" -d "$d"
grep -rInE '/home/[a-z]+|/Users/[A-Za-z]+|@[a-z0-9.-]+\.(edu|ac\.[a-z]{2})|github\.com/[A-Za-z0-9_-]+' "$d" | head -20
```

The patterns are a starting point. Add your names, lab name, cluster hostnames and grant numbers. Open PDFs and notebooks and look at their properties, since metadata and saved outputs often carry user names.

## Output

```text
[Zip] size <MB>/25, readable yes / no
[Essential items outside paper] <list or none>
[Anonymity hits] <list or none>
[Publication plan] archive <where>, citation line drafted yes / no
```

## Reverify each cycle

- Size cap, file type and the archival expectation.

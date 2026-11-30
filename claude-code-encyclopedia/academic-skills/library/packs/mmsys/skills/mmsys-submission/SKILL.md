---
name: mmsys-submission
description: Use when auditing an MMSys submission against its track. Selects the right class line and blinding rule, checks 10 pages, methods disclosure, and video metadata. Does not change content.
---

# MMSys submission

Use this on the final file. First decide the track, because the checks reverse.

Research: https://2027.acmmmsys.org/research-track.html

## Which rules

| | Research, special session 1 | Open source, demo | Doctoral |
|---|---|---|---|
| Class | `[sigconf,review,anonymous]` | `[sigconf,review]` | ACM style, one column |
| Names | Hidden | Shown | Shown, with affiliation |
| Pages | 10 (session: 6 preferred) | 6 | 4 |
| Also | AI in methods | Repository URL for open source | Supervisor's letter |

Research site in 2027: https://mmsys27research.hotcrp.com/. Other tracks link their own.

## Sweep

```bash
F=paper.pdf; TRACK=research      # research | open | demo | doctoral
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
case $TRACK in research) L=10;; open|demo) L=6;; doctoral) L=4;; *) echo "STOP: unknown track $TRACK"; exit 1;; esac
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^(REFERENCES|References)$' && { r=$p; break; }; done
echo "pages $n, references start on page ${r:-NOT FOUND}, limit $L"
[ -n "$r" ] && [ "$r" -gt $((L+1)) ] && echo "OVER LIMIT"
if [ $TRACK = research ]; then
  pdfinfo "$F" | grep -E '^Author: +[^ ]' && echo "AUTHOR IN METADATA"
  pdftotext "$F" - | grep -nEi 'acknowledg|github\.com|youtube\.com|youtu\.be|our (previous|prior|earlier)|funded by|project page' || echo "no identity text"
else
  pdftotext -l 1 "$F" - | grep -nEi 'anonymous author' && echo "NAMES ARE EXPECTED IN THIS TRACK"
fi
[ $TRACK = open ] && { pdftotext "$F" - | grep -nE 'https?://' | head -5 | grep . || echo "NO REPOSITORY URL"; }
pdftotext "$F" - | grep -nEi 'language model|generative|copilot|chatgpt|claude|gemini' || echo "no AI tool mentioned: correct only if none was used in the research"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

References that begin at the top of the page after the limit are fine. If they share that page with body text, the body is over.

## What scripts cannot see

1. Frames showing a logo, a face of an author, a lab, a watermark.
2. Player screenshots with account names.
3. A test server's host name in a manifest.
4. Content that only your group has. Describe by properties.
5. Text in images of plots.
6. Permission for each frame printed.

## Methods disclosure

Search your own log, not your memory. Code, data, analysis, figures, test content: each use of AI in the research has a sentence in methods.

## Form

Authors final: lists may not change once review has started, and no one can be added for a revision or camera-ready. Conflicts by ACM policy. Topics chosen for reviewers. In round 2, for a resubmission: revision and response both uploaded, same authors.

## Output

```text
[MMSys submission] track <x> · round <x> · ready / blocked
[Body] <n> of <limit>, references page <n>
[Names] hidden / shown as the track requires
[AI in methods] <uses listed> / none in log
[Frames] permission <n of n>, identity seen <n>
[Authors] final, conflicts done
[Resubmission] response uploaded: yes/no/na
```

## Reverify each cycle

- Class line, limit, blinding, and site for the exact track.

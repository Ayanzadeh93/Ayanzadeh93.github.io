---
name: recsys-camera-ready
description: Use after RecSys acceptance. Runs the TAPS production steps, registration deadline, video for orals, accessibility, and fees. Does not change results.
---

# RecSys camera-ready

Use this from the notification. It was 18 days to camera-ready in 2026 (9 to 27 July) and marked strict.

Instructions, 2026: https://recsys.acm.org/recsys26/camera-ready/

## Order

1. **eRights form.** Authors, affiliations, ORCID, and, for orals, the audio and video release. Check spam. Do not write to the chairs about a missing form until seven days before the deadline.
2. **TAPS invitation**, about 24 hours after the form.
3. **Source**: one ZIP named `ProceedingAcronym-PaperId.zip` with everything, only packages from ACM's approved list, no local paths.
4. **Proofs**: PDF and HTML, within about a day. Approve only if right.
5. **One week after** the deadline is the strict end for resolving TAPS and fee problems.
6. **Registration** of an author: 17 August 2026.
7. **Video**, for orals.
8. **Poster** file, for posters, encouraged.

## Pages disagree about video

The call says a recorded video of each accepted submission is due within a week after camera-ready. The camera-ready page says video is required for papers accepted for oral presentation, not for posters only, and due 28 August 2026. The later and more specific page was the second. In your year, ask if they still differ.

## Source preparation

`\documentclass[sigconf]{acmart}`, without `anonymous`, `review`, or `manuscript`. No page numbers. Paste the rights macros received. CCS concepts and keywords. Title in initial caps, and identical title and abstract in TAPS. Limits stay: 8, 4, and so on, excluding references.

```bash
grep -RnE 'documentclass|usepackage' --include='*.tex' . 
grep -RnE 'anonymous|manuscript|review' --include='*.tex' . | grep documentclass && echo "REMOVE OPTION"
grep -RLE 'Description' --include='*.tex' . ; grep -Rc 'includegraphics' --include='*.tex' . | grep -v ':0'
grep -RnE 'includegraphics[^{]*\{(/|\.\./)' --include='*.tex' . && echo "LOCAL PATH"
```

Figures without a `\Description` have no alternative text. HTML proofs expose it, so read it there.

## Text

Authors and affiliations exactly as at the abstract deadline: no updates for camera-ready by the general policy. Restore names, thanks, and links. Keep the human-subjects statement, now with the board. Acknowledge generative AI use as the page asks, following ACM's FAQ. Do not cite yourself to excess: the chairs may ask for cuts.

## Fees in 2026

Covered if the corresponding author's institution is in ACM Open. Otherwise $250 or $350, paid before publishing, for main, reproducibility, and industry papers. Other categories had no charge. The 2027 rates differ across ACM: read the new page.

## Output

```text
[RecSys camera-ready] eRights <date> · TAPS <date> · proofs approved <date>
[Authors] equal to abstract record
[Packages] all approved · ZIP name <ok>
[Alt text] <n of n figures>, HTML proof read
[Registration] <author> by <date>
[Video] required (oral) <date> / not required
[Fee] ACM Open via <author> / paid
```

## Reverify each cycle

- Every date and the video rule, which two pages gave differently.

---
name: sigcse-camera-ready
description: Use after SIGCSE acceptance for the six plus one page final: restored names in frozen order, acknowledgements, accessibility, ORCID, fees, video permission, modality. Does not add studies.
---

# SIGCSE camera-ready

Use this from notification. The 2027 final files were due on 11 November 2026 with Sheridan. The page said "TBD" for detailed instructions, so the mail decides.

Call: https://2027.sigcse-ts.acm.org/track/sigcse-ts-2027-Papers-1 · Accessibility: https://2027.sigcse-ts.acm.org/info/accessibility-tips-for-authors

## Frozen

Author names and order equal the submission. Not added, removed, reordered. The final must fit six pages with true author blocks and acknowledgements, for which you reserved room. Page 7 only references.

## Restore

- Names, institutions, addresses. One block each.
- Acknowledgements inside the six pages: funding, helpers, the participants. Permission for copyrighted works used with a model has to be disclosed **here**.
- Project and tool names, course, institution, if consent and approval permit. Think of students: naming a small course may identify them.
- Approval number of the review board.
- Links to the adoption kit, with DOI.
- Running header of this year.

```bash
F=final.pdf
for t in pdfinfo pdftotext; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); echo "pages $n"; [ "$n" -gt 7 ] && echo "OVER 6 + 1"
pdftotext "$F" - | grep -nEi 'author ?[0-9]|affiliation ?[0-9]|anon[0-9]*@|trovato|anonymi[sz]ed|XXXX|TODO' || echo "no placeholder"
pdftotext "$F" - | grep -nE "SIGCSE( TS)? ?('|20)[0-9]{2}" | head -3
pdftotext "$F" - | grep -nEi 'acknowledge?ments?' || echo "LOOK: no acknowledgements"
pdfinfo "$F" | grep -E '^(Title|Tagged)'
```

`Tagged: no` means that a screen reader gets no structure. Word exports tags if asked. For LaTeX follow ACM's current advice.

## Accessibility

Asked of everyone. Alternative text: concise, about 150 characters, what the picture is meant to say, without the words "image of". Simple tables with captions, no merged cells. Heading levels in order. Information by shape and label as well as by colour. Help from ud2027@sigcse-ts.acm.org, if you ask in good time.

## Reviews

Table: comment, decision, place. Reference integrity once more, for every reference added.

## ACM

ORCID for all authors. Open access: no charge if the institution is in ACM Open, otherwise an article processing charge unless waived, and waivers are rare. The official publication date may be up to two weeks before the symposium and can matter for patents. SIGCSE TS 2027 does not take part in TAPS.

## Video

Optional, for the digital library. If you want it, choose "YES" for being recorded on the rights form, otherwise it will not be included.

## Modality and registration

A survey goes to the first corresponding author. Without an answer: in person. Online places are limited and are requested only shortly after acceptance. At least one contributor registers, attends, and presents. Online presenters register too.

## Output

```text
[SIGCSE final] <n>/6 + 1 · names and order as submitted
[Acknowledgements] funding, permissions for AI inputs, inside page 6
[Students protected] course named <y/n, reason>
[Accessibility] alt text <n of n>, tagged <y/n>, colour, tables
[Reviews] changed <n>, clarified <n>, declined <n>
[ORCID] all · [Fee] ACM Open / charge / waiver
[Video] yes/no on rights form · [Modality] <x> · [Registered] <who>
```

## Reverify each cycle

- Sheridan instructions, registration date, modality deadline.

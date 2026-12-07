---
name: ismb-camera-ready
description: Use when an ISMB paper is accepted: OUP ScholarOne upload, publication fee and waiver, authorship and funding freeze, proofs, registration. Does not pay anything.
---

# ISMB camera-ready

## The publisher takes over

After acceptance OUP invites you to upload the manuscript to ScholarOne, the journal's system. The invitation comes by email, so allow mail from the publisher. The upload deadline is given in that message, not on the conference pages. Upload a clean version, with any needed conflict of interest statement and three to five keywords.

The call describes the production schedule as time-sensitive and expects the corresponding author to be reachable by OUP from acceptance until proofs are approved, which it estimates at four to six weeks or longer.

## Freeze on authorship and funding

Changes to authorship statements, bylines or funding statements after submission are approved only through a formal change process following COPE guidelines. That can delay publication or keep the paper out of the supplement issue. So the funding line and author order in January should already be right.

## Fee

Authors of accepted Proceedings papers pay a publication fee of 1052 US dollars. Payment opens 5 April and is due 6 May 2027. Those unable to pay in part or full may request a waiver by email, giving name, full institute address and a justification of at most 50 words, with the subject line "ISMB/ECCB 2027 Publications Fee Waiver Request". The address is on the call page.

Ask your library whether an institutional agreement or grant covers it; this is a suggestion, not something the call states.

## What publication means

Proceedings are an online-only, open access (CC BY) part of the journal Bioinformatics, citable and indexed.

## Before upload

1. All conditions from the area chair met.
2. Repository tag matches the final numbers; archive identifier added.
3. Data accessions are public, not embargoed.
4. Every image still has alt text.
5. Supplement final: it will be published exactly as sent.
6. Funding, conflicts and contributor roles agree with what was submitted.
7. Page count at most nine.

```bash
command -v pdftotext >/dev/null || { echo "STOP: pdftotext missing"; exit 1; }
pdftotext submitted.pdf a.txt && pdftotext final.pdf b.txt || { echo "STOP: cannot read a PDF"; exit 1; }
diff a.txt b.txt | grep '^[<>]' | head -60
```

Read the differences with the response letter beside you.

## Registration and presenting

Paper presenters must register and pay to attend and present. The presenter registration deadline and the participation form are both 10 June.

## Proofs

When proofs arrive, check equations, algorithm indentation, gene and protein capitalisation or italics, table alignment and the repository address character by character. Reply within the time given.

## Output

```text
[ScholarOne] invited yes/no · due <from email>
[Fee] paid / waiver requested / due 6 May
[Authorship and funding] unchanged yes/no
[Corresponding author] available <dates>
[Registration] <name> by 10 June
```

## Reverify each cycle

- Fee amount, payment dates, publisher steps.

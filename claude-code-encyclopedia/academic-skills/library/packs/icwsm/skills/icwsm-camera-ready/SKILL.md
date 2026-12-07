---
name: icwsm-camera-ready
description: Use when finalising an accepted ICWSM paper for the AAAI proceedings: 12-page limit, funding and competing-interest disclosure, AI statement, copyright transfer and public data links. Does not upload.
---

# ICWSM camera-ready

## What the submit page requires after acceptance

- Funding disclosure: all financial activity supporting the work, including grants and contracts.
- Competing interests: related financial activity outside the work that could create a conflict.
- Both go in the Acknowledgments section of the camera-ready, not in the review version.
- Copyright transfer to AAAI.
- Full papers: up to 12 pages including references.

The pages read on 2026-12-07 do not give camera-ready dates, the file upload route or registration fees. Authors are told they will be contacted about registration.

## Acknowledgments block

```text
Acknowledgments
Funding: This work was supported by <funder> under <number>. (or: No external funding.)
Competing interests: <author initials> holds <relationship>. (or: The authors declare none.)
Use of generative AI: <tool> was used for <text / code / figures / ...>.
```

The wording is a template to fill truthfully; the three topics come from the rules.

## Edits to make

1. Restore names and affiliations in the AAAI style, with the copyright slug that submission allowed you to omit.
2. Make the minor edits reviewers suggested.
3. Keep the checklist complete and unaltered; update answers that changed, and follow the publication instructions on whether it is printed.
4. Replace anonymised links with permanent ones.
5. Restore first-person where a self-citation reads oddly without it.

## Social science track

Only the abstract goes into the proceedings. Prepare it to stand alone and confirm with the chairs what file they want; the full text remains yours to publish elsewhere.

## Re-examine privacy before print

Once in the proceedings, the paper is permanent. Search your figures for usernames, avatars and message text. A network diagram with node labels can expose people.

```bash
command -v pdftotext >/dev/null 2>&1 || { echo "STOP: pdftotext is needed"; exit 1; }
pdftotext camera.pdf - >/dev/null 2>&1 || { echo "STOP: camera.pdf cannot be read"; exit 1; }
pdftotext camera.pdf - | grep -noE '(^|[[:space:]])[@u]/?[A-Za-z0-9_]{4,}' | head -20
pdftotext camera.pdf - | grep -niE 'anonym(ous|ised|ized) (link|repository|institution)|\?\?'
```

The first pattern catches handles and forum user paths, along with false hits.

## Open access to data

If the paper promises data, publish it or the access procedure before the proceedings appear, with a DOI where you can.

## Output

```text
[Camera-ready] pages <n>/12
[Disclosures] funding, interests, AI: present
[Privacy sweep] <findings>
[Links] permanent yes / no
[Copyright] AAAI transfer done by <name>
```

## Reverify each cycle

- Dates, copyright process and disclosure requirements.

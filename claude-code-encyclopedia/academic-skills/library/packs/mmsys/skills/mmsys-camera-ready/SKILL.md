---
name: mmsys-camera-ready
description: Use after acceptance in any MMSys track. Handles the common date, names by track, media rights, and release. Does not revise findings.
---

# MMSys camera-ready

Use this from acceptance. In 2027 all tracks share 19 February.

Dates: https://2027.acmmmsys.org/deadlines.html

Round 1 authors have almost four months, round 2 authors eight weeks with a holiday, January tracks under three weeks. Read the acceptance mail for page limits and forms, since the track pages do not give them for the final version. The research page also states no fee: look at ACM's current open access information.

## By track

| Track | Change |
|---|---|
| Research, special session | Names, affiliations, thanks, project and video links appear |
| Open source, datasets | Repository tagged and archived; badges arranged |
| Demo | Final requirements for space and power sent to the chairs |
| Doctoral | Accepted for symposium and proceedings, or symposium only. Know which |

The author list in research papers stays as reviewed.

## Media rights

Each printed frame and each published clip needs a right. Make a table: figure, clip, owner, licence, attribution text, people visible, consent. Replace what you cannot clear. Film and game frames need permission from owners: "research use" is not a licence. Test sequences from standards groups have their own terms on publication.

For people who appear: consent to be printed. For head traces and ratings: consent to release.

## Text

1. Requested changes, with a list.
2. Methods paragraph on AI, accurate for the final state. It stays in print.
3. Clip and trace names with sources.
4. Version of the player and codec in a table.
5. Links: project, code, dataset, archived with identifiers.
6. Figure descriptions. For frames describe what differs, because a blind reader cannot see an artifact.

## Figures

Export crops losslessly. JPEG compression by the publisher may destroy the effect you show, so check the proof at 200%. If the effect vanished, enlarge the crop and write to the publisher.

```bash
pdfimages -list final.pdf | awk 'NR<3 || $9=="jpeg"'   # crops that were stored as JPEG
pdftotext final.pdf - | grep -nEi 'anonymous|omitted|under review|will be released' || echo "clean"
```

## ACM steps

Rights form, ORCID, categories. Retraction is possible where integrity issues from AI use are found later, so the authors' check of generated code and data is worth a last hour.

## Output

```text
[MMSys camera-ready] track <x> · due <date>
[Rights table] frames <cleared of total> · people <consents>
[Requests] <done of total>
[Methods AI text] matches what was done: yes/no
[Release] code, data, traces archived: <identifiers>
[Proof at 200%] effect visible: yes/no
[Presenter] <name>
```

## Reverify each cycle

- The common date, fee, badge steps, and final page limits.

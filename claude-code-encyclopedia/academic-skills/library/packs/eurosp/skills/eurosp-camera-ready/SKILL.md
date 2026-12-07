---
name: eurosp-camera-ready
description: Use when preparing the accepted EuroS&P paper: shepherd changes, tentative 15 April date, restoring names, final data availability and presentation duties. Does not file publisher forms.
---

# EuroS&P camera-ready

## Date

15 April 2027, which the call marks as tentative. Notification is 18 March, so assume four weeks and check the acceptance e-mail for the binding date. The pages read on 2026-12-07 give no final page limit, publisher checker or copyright route; the 13 page figure is stated for submissions. Ask before adding pages.

## Shepherded papers

Send a change list within a few days: item, review that raised it, section, status. Ship intermediate PDFs early enough for one round of comments.

## Restoring identity

| Piece | Do |
|---|---|
| Authors | Same list as submitted, since changes after submission are not permitted |
| Acknowledgments | Funding, people, AI use disclosure |
| Disclosure story | Add CVE numbers and vendor responses if agreed |
| Links | Public, licensed, archived release in place of anonymous mirrors |
| Self-citations | Natural phrasing |

## Open science follow-through

Publish what the Data Availability statement promised, before the camera-ready date if possible. The call says a paper failing these commitments may be removed from the conference.

## Clearances

Authors are responsible for publication clearances. Company, government and some university authors need an internal review; start on notification day.

## Disclosure timing

If an embargo runs past publication, talk to the vendor and the chairs immediately. Do not quietly remove the technical content after review.

## Check

```bash
command -v pdftotext >/dev/null 2>&1 || { echo "STOP: pdftotext not installed"; exit 1; }
pdftotext camera.pdf - >/dev/null 2>&1 || { echo "STOP: cannot read camera.pdf"; exit 1; }
pdftotext camera.pdf - | grep -niE '4open\.science|anonym(ous|ized) (repository|for)|TODO|XXX|\[\?\]'
```

Any anonymous mirror left in the final paper should be replaced.

## Presenting

One of the authors is expected to present in person. Remote presentation may be allowed only where all authors have legitimate reasons they cannot attend.

## Output

```text
[Camera-ready] due <date>, shepherd <yes/no>
[Promises] data/code released: yes / no
[Clearances] done / pending
[Presenter] <name>, travel <state>
```

## Reverify each cycle

- Final date, page limit, publisher steps.

---
name: imc-camera-ready
description: Use after IMC acceptance through shepherding: artifacts delivered, anonymity lifted, sections kept, final numbers frozen, ACM open access and publisher checks. Does not re-measure.
---

# IMC camera-ready

Use this immediately after notification, since the shepherd should hear from you at once.

Instructions: https://conferences.sigcomm.org/imc/2027/submission-instructions/ · Call: https://conferences.sigcomm.org/imc/2027/cfp/

## Calendar

| | Cycle 1 | Cycle 2 |
|---|---|---|
| Notification | 25 February 2027 | 22 July 2027 |
| Shepherd approves | 17 March 2027 | 12 August 2027 |
| Camera-ready | 14 April 2027 | 2 September 2027 |

Three weeks for the shepherd in both. After the deadline the publisher reviews the file, and someone has to answer editing requests.

## Two checks by the shepherd

Issues raised by the committee are reflected. **Artifacts promised are available.** Send a list before being asked: promised (quote), link, level, licence, who tested it.

A paper is considered accepted only when the shepherd finds it acceptable. Conflicts go to the chairs.

## Freeze numbers

Do not update figures with newer data. Reviewers accepted these. If a later scan shows change, add a sentence with its date. If a bug is found, tell the shepherd, show old and new, let them decide. Cached aggregates are rebuilt once from raw and compared:

```bash
test -s numbers.yml || { echo "STOP: numbers.yml is missing"; exit 1; }
test -s numbers.submitted.yml || { echo "STOP: keep the version from submission as numbers.submitted.yml"; exit 1; }
diff -u numbers.submitted.yml numbers.yml && echo "numbers unchanged since submission"
command -v pdftotext >/dev/null && test -s final.pdf || { echo "STOP: pdftotext or final.pdf is missing"; exit 1; }
pdftotext final.pdf - | grep -nEi 'anonymous|under review|xxx|todo|medium size (european )?university' || echo "no placeholder found"
for k in Ethics 'Open Science' 'Generative AI'; do pdftotext final.pdf - | grep -qi "$k" && echo "has $k" || echo "MISSING $k"; done
```

## Lift anonymity

Authors, thanks (operators who helped, if they agree), grants, vantage points by name where permitted, earlier work as ours. Links in Open Science become permanent ones with DOI. Remove `anonymous,nonacm` from the class options and add the rights commands sent by ACM. Text grows by the copyright block, so test early. The instructions warn that camera-ready formats may change.

Changes to the title need approval by the chairs if substantive. Author lists change only in exceptional circumstances with their approval.

## ACM

Open access. No charge if the institution takes part in ACM Open. Otherwise in 2027 $500 for ACM or SIG members, $750 for others. Waivers are rare. ORCID for all. Publication may be up to two weeks before the conference, which can matter for patents, and for **disclosure embargoes**: agree with vendors on a date before that.

## After publication

Watch the contact address. Operators will write. Keep the opt-out list working. Record corrections in the artifact with a version.

## Output

```text
[IMC final] cycle <n> · shepherd approved <date>
[Issues] <n of n> · [Promised artifacts] <n of n>, tested by <who>
[Numbers] unchanged / changed <list, shepherd agreed>
[Sections] Ethics, Open Science (permanent links), Generative AI
[Title, authors] unchanged / approved
[Fee] ACM Open / $500 / $750 / waiver · [ORCID] all
[Embargo] vendors agreed on <date before publication>
```

## Reverify each cycle

- Fees, final format, dates.

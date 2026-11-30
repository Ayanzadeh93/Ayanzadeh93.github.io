---
name: asiaccs-related-work
description: Use when comparing attacks, defences, and measurements in AsiaCCS papers, citing blind and avoiding overlap. Aligns threat models before numbers. Does not evaluate.
---

# AsiaCCS related work

Use this for comparison and references.

Call: https://asiaccs2027.cityu.edu.mo/call-for-papers/

## Align threat models first

Two defences with the same benchmark and different attackers are not comparable, and neither are two attacks with different access. Build the table in this order of columns:

| Work | Attacker can | Property | Where it stops | Cost | Tested on | Artifact |
|---|---|---|---|---|---|---|

Only rows that agree in the first three columns may share a chart. For the others write the difference in words. If your attacker is weaker than theirs, your better number proves less. Say it before a reviewer does.

## Families

Attacks: the first to show the class, the strongest now, the one with the most similar primitive. Defences: deployed ones by version, academic ones with code, and "do nothing plus monitoring". Measurements: earlier measurement of the same thing, with dates. SoKs: every earlier systematization, and what axis it lacked.

## Where

CCS, S&P, USENIX Security, NDSS, AsiaCCS, ACSAC, EuroS&P, ESORICS, RAID, PETS, SOUPS, WiSec, CHES. Outside: vendor advisories, CVE records, bug trackers, Black Hat and DEF CON talks, blogs by practitioners, RFC security sections, source commits. Practitioners often found it first. Credit them by link and date. "Not in the academic literature" is not "unknown".

## Attackers read too

Cite exploit code and markets with care: name and date, no live link to working malware.

## Own work, blind

Avoid obvious self-references and blind those used. Third person is the usual form. CVE entries, advisories, and disclosure credits name you: describe them without identifiers in the submission ("a vendor assigned a high severity identifier"), with a note that identifiers come later. Bug bounty screenshots show handles.

Preprints are allowed. Do not advertise broadly: the call names social media and seminars. Do not contact committee members about the work.

## Overlap

No substantial overlap with published or concurrently submitted work at venues with proceedings. Double submission means immediate rejection, and may be reported to other venues. Workshop version with proceedings: ask.

## References as evidence

Each opened, since fabrication is a ground for desk rejection. For web sources: access date and an archive link. For software: version. For CVE: the record and what it says today.

## Output

```text
[AsiaCCS related] rows <n>, comparable rows <n>
[Attacker weaker/stronger than theirs] stated
[Practitioners credited] <list>
[Blind] advisories and CVEs described without identity
[Overlap] none / workshop asked
[References opened] <n of n>, archived <n>
```

## Reverify each cycle

- Preprint, advertising, and overlap rules.

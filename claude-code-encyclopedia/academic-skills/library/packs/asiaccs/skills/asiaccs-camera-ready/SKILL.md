---
name: asiaccs-camera-ready
description: Use after AsiaCCS acceptance or shepherding. Restores identities and CVEs, releases what may be released, and completes ACM steps. Does not add findings.
---

# AsiaCCS camera-ready

Use this from the decision. Round 2: shepherd approval 21 April, camera-ready 7 May 2027. Round 1: 4 and 11 December 2026.

Call: https://asiaccs2027.cityu.edu.mo/call-for-papers/

## With a shepherd

Light: language and presentation. Agree on a list within two days, send a marked draft a week before approval, and answer the same day.

## Put back

Authors, affiliations, thanks, funding. CVE identifiers, advisories, credits, vendor names where allowed. First person for earlier work. Public repository for the anonymous one. The author list in the submission cannot be changed for the camera-ready.

## Recheck what time has changed

| Item | Ask |
|---|---|
| Fixes | Shipped? Versions? Bypassed since? |
| Embargo | Does the proceedings date respect it? Ask production if not |
| Affected lists | Still true on the print date, or dated |
| Withheld parts | Now releasable by the table? |
| Ethics appendix | Facts final |
| Open Science appendix | Link permanent, in the same place |
| Links in text | None points to live malware or a hijacked domain |

```bash
pdftotext final.pdf - | grep -oE 'https?://[^ )]+' | sort -u > links.txt; wc -l < links.txt
while read -r u; do printf '%s %s\n' "$(curl -sIL -m 20 -o /dev/null -w '%{http_code} %{url_effective}' "$u")" "$u"; done < links.txt | awk '$1!=200'
pdftotext final.pdf - | grep -nEi 'anonymous|4open|identifier withheld|to be assigned' || echo "nothing withheld in text"
```

Read the final address in the output as well as the status. A domain that changed owner answers 200. Do not run the loop on links to hostile infrastructure: list those separately, and write them defanged.

## ACM

Rights form and block, CCS concepts and keywords (kept since submission), ORCID. Open access: free with an ACM Open institution. Otherwise the call names $500 for ACM or SIG members and $750 for others in 2027. The same page still carries the 2026 rates of $250 and $350 further down. Go by ACM's own page.

## Presence

Authors guarantee presentation. At least one author registers per accepted paper at the appropriate full conference rate. Visa for Macau: see the site's visa page, and start at notification. Registration details were to be announced.

## Output

```text
[AsiaCCS camera-ready] shepherd approved <date> / none · due <date>
[Restored] authors, CVEs, vendors, repository
[Time checks] fixes, embargo, affected lists, withheld parts: <ok or changed>
[Appendices] Open Science permanent link, Ethics final
[Links] checked <n>, hostile ones defanged <n>
[Fee] ACM Open / $<x> · [Registered] <author>, full rate · visa <state>
```

## Reverify each cycle

- Fee, dates, registration, and presentation rules.

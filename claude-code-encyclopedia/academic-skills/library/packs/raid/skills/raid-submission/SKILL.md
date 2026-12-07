---
name: raid-submission
description: Use when checking a RAID PDF before upload for page limit, LNCS format, double-blind anonymity, ethics discussion and originality. Runs a sweep and reports. Does not modify or submit the paper.
---

# RAID submission

These are RAID 2026 rules, for a deadline that has passed. Re-read the 2027 call when it appears.

Call: https://raid2026.org/call.html · Next: https://raid2027.org/

## Limits and format

Papers are up to 20 pages in the Springer LNCS template, excluding references, submitted as PDF. Appendices have no page limit at submission. Do not change font or margins; a wrong format may be rejected without review.

## Sweep

Save as `raid_check.sh`, run `bash raid_check.sh paper.pdf`.

```bash
F=${1:-paper.pdf}; LIMIT=20
missing=""; for t in pdfinfo pdftotext pdffonts; do command -v "$t" >/dev/null || missing="$missing $t"; done
[ -z "$missing" ] || { echo "STOP: missing:$missing (poppler). No check ran."; exit 1; }
info=$(pdfinfo "$F" 2>/dev/null) || { echo "STOP: $F cannot be opened as a PDF. No check ran."; exit 1; }
pages=$(echo "$info" | awk '/^Pages:/{print $2}')
text=$(pdftotext -layout "$F" - 2>/dev/null); [ -n "$text" ] || { echo "STOP: no extractable text in $F."; exit 1; }
find_page() { for i in $(seq 1 "$pages"); do pdftotext -layout -f "$i" -l "$i" "$F" - | grep -qE "$1" && { echo "$i"; return; }; done; }
ref=$(find_page '^ *References *$'); app=$(find_page '^ *(Appendix|Appendices|A +[A-Z][a-z]+)( |$)')
echo "pages $pages; References page ${ref:-?}; first appendix-like heading page ${app:-none}"
end=$ref; if [ -n "$app" ] && [ "$app" -gt 1 ] && { [ -z "$end" ] || [ "$app" -lt "$end" ]; }; then end=$app; echo "NOTE: appendix before references; confirm page $app really starts it"; fi
if [ -z "$end" ]; then echo "CANNOT MEASURE: no References heading. Total is $pages."
elif [ "$end" -gt $((LIMIT+1)) ]; then echo "OVER: body appears to reach page $end, limit $LIMIT"
elif [ "$end" -eq $((LIMIT+1)) ]; then echo "VERIFY: no body text may sit above the heading on page $end"
else echo "within $LIMIT"; fi
echo "$info" | grep -E '^(Author|Title):'
echo "$text" | grep -niE 'acknowledg|funded by|supported (in part )?by|grant (no\.|number|[A-Z]{2,}-)' && echo "REMOVE: funding or thanks"
echo "$text" | grep -niE '\b(we|our) (previously|earlier|prior)\b|in our (previous|prior) (work|paper)' && echo "REWRITE: first-person self-citation"
echo "$text" | grep -nE '[[:alnum:]._-]+@[[:alnum:]-]+\.[[:alpha:]]{2,}|(github|gitlab)\.(com|io)/' && echo "LOOK: address or repository"
echo "$text" | grep -qiE 'ethic|disclos|institutional review|IRB' || echo "NO ETHICS OR DISCLOSURE WORDING FOUND"
pdffonts "$F" | awk 'NR>2 && $(NF-4)=="no"{print "font not embedded: "$1}'
```

Heading detection is text matching; always open the page it names. An email in a phishing example is fine, one in a header is not.

## Anonymity

No names or affiliations, own work in the third person, no title matching a public technical report, anonymised bibliography where needed. Failure may mean rejection without review.

## Ethics content

For human subjects or human-derived data: IRB approval or waiver and treatment of affected people. For vulnerabilities: steps taken or planned, such as coordinated vendor disclosure. For personal or sensitive data: handling and protection. Significant concerns alone can lead to rejection.

## Originality

No substantial duplication of published work and no parallel submission to a venue with proceedings. Preprints are allowed.

## Output

```text
[RAID submission] ready / blocked: <items>
[Length] body <n>/20, references from p<n>, appendices <n> pages
[Anonymity] text / metadata / links / title: ok?
[Ethics] human data / disclosure / PII: covered?
[Format] LNCS unmodified
```

## Reverify each cycle

- Page limit, appendix wording, anonymity detail, submission site.

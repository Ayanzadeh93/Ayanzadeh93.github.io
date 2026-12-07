---
name: fc-submission
description: Use when auditing a Financial Cryptography PDF and web form before upload: category page limit, title prefix, LNCS format, anonymity, appendices, ethics text and conflicts. Reports problems. Does not edit or upload.
---

# Financial Cryptography submission

These are the FC27 rules. FC27 submission closed on 24 September 2026 (AoE); re-read the FC28 call before using any number here.

Call: https://fc27.ifca.ai/cfp.html · FC27 site for uploads: https://submit.inf.unibe.ch/fc27/

## Limits

Regular papers are up to 15 pages in standard LNCS format, excluding references and appendices. Short papers are up to 8 pages excluding references, with no appendices. SoK papers are up to 20 pages excluding references and appendices. PDF only, in LNCS format; other formats are rejected.

## Sweep

Save as `fc_check.sh` and run `bash fc_check.sh paper.pdf regular` (or `short`, `sok`).

```bash
F=${1:-paper.pdf}; TYPE=${2:-regular}
for t in pdfinfo pdftotext pdffonts; do command -v "$t" >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
[ -r "$F" ] && pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: cannot read $F as a PDF. Nothing was checked."; exit 1; }
case $TYPE in regular) L=15; M="";; short) L=8; M="Short Paper:";; sok) L=20; M="SoK:";; *) echo "STOP: type must be regular, short or sok"; exit 1;; esac
head1=$(pdftotext -f 1 -l 1 "$F" - | head -8 | tr '\n' ' ')
[ -n "$head1" ] || { echo "STOP: no text on page 1 (scanned file?)."; exit 1; }
[ -n "$M" ] && { echo "$head1" | grep -qF "$M" || echo "TITLE: must begin with \"$M\""; }
[ -z "$M" ] && echo "$head1" | grep -qE 'Short Paper:|SoK:' && echo "LOOK: title prefix says short or SoK but type is regular"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""; a=""
for p in $(seq 1 "$n"); do x=$(pdftotext -layout -f "$p" -l "$p" "$F" -)
  [ -z "$r" ] && echo "$x" | grep -qE '^ *References *$' && r=$p
  [ -z "$a" ] && echo "$x" | grep -qE '^ *(Appendix|Appendices|[A-H] +(Appendix|Proof|Proofs|Additional|Supplementary))' && a=$p
done
echo "type $TYPE, limit $L, total pages $n, references on ${r:-NOT FOUND}, appendix heading on ${a:-none seen}"
e=$r; [ -n "$a" ] && { [ -z "$e" ] || [ "$a" -lt "$e" ]; } && e=$a
if [ -z "$e" ]; then [ "$n" -gt "$L" ] && echo "OVER or unclear: $n pages and no References heading found" || echo "LOOK: no References heading found"
elif [ "$e" -gt $((L+1)) ]; then echo "OVER $L PAGES: body runs to page $e"
elif [ "$e" -eq $((L+1)) ]; then echo "LOOK: page $e must start with References or an appendix, with no body text above it"
else echo "length looks within $L"; fi
[ "$TYPE" = short ] && [ -n "$a" ] && echo "SHORT PAPER HAS AN APPENDIX: not allowed"
pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonymous && echo "AUTHOR IN METADATA"
pdftotext "$F" - | grep -niE 'acknowledg|funded by|supported by|grant (no|number)|our (previous|prior|earlier) (work|paper)' && echo "LOOK: identifying text" || echo "no acknowledgment or self-reference phrase"
pdftotext "$F" - | grep -nE '[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.[a-z]{2,}|github\.com/|0x[0-9a-fA-F]{40}' && echo "LOOK: mail, repository or address that may identify you"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "font not embedded: "$1}'
```

The script finds headings by text. Open the page it names and look. It cannot tell whether the LNCS class was altered; compile with the unmodified class and check the log.

## Anonymity

No author names, affiliations, acknowledgments or obvious references, for regular, short and SoK papers alike. The call says failure to anonymise properly is grounds for desk rejection without review. A public preprint is allowed.

## Text the paper must carry

- Vulnerability found: the steps taken or planned to address it.
- Human subjects or derived data: IRB approval or waiver where applicable, and how people were protected.
- Personal or sensitive data: how harm to those identified is mitigated.

The financial and non-financial interest declaration is not required at submission; it goes in the camera-ready.

## Form

- Conflicts with program committee members: same affiliation, advisor or advisee ever, close personal relationship, or co-authorship within the past two years.
- Program chairs cannot submit.
- No substantially overlapping work under review or accepted elsewhere with proceedings or a journal.

## Output

```text
[FC submission] ready / blocked by <items>
[Category] <x>, body <n>/<limit> pages, prefix ok
[Appendices] none / after references / violates short rule
[Anonymity] text, metadata, links, addresses
[Ethics text] disclosure / IRB / data: present or not needed
[Conflicts] entered
```

## Reverify each cycle

- Limits, appendix rule, prefixes, anonymity wording, submission URL.

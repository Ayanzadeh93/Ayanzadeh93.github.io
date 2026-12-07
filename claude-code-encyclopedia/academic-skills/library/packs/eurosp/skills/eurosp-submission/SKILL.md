---
name: eurosp-submission
description: Use when auditing a EuroS&P PDF and submission record: 13 body pages, A4 and the supplied template, anonymity, harms section, AI acknowledgment, conflicts, seven paper cap and overlap. Does not edit.
---

# EuroS&P submission

Research and SoK papers are up to 13 pages of body text in A4 with the supplied template, plus unlimited pages for references and appendices.

Call: https://www.ieee-security.org/TC/EuroSP2027/cfp.html · Server: https://hotcrp.eurosp2027.ieee-security.org

The 2027 registration and deadline have passed. Run this on a camera-ready candidate, a mock, or a draft for a later edition after re-reading that call.

## Format

LaTeX, A4 and not US letter, using the IEEE conference template that the call supplies as `eurosp2027-template.zip`. The call says not to use other IEEE templates. Breaking the page or format rules can be grounds for rejection without review.

## Sweep

```bash
F=${F:-paper.pdf}
missing=""; for t in pdfinfo pdftotext pdffonts; do command -v "$t" >/dev/null 2>&1 || missing="$missing $t"; done
[ -n "$missing" ] && { echo "STOP: missing:$missing (poppler). The file was not examined."; exit 3; }
info=$(pdfinfo "$F" 2>/dev/null) || { echo "STOP: could not read '$F'. The file was not examined."; exit 3; }
n=$(echo "$info" | awk '/^Pages:/{print $2}')
echo "$info" | grep -E '^Page size:' | grep -q 'A4' && echo "paper: A4" || echo "FAIL paper: $(echo "$info" | grep '^Page size:')"
mark=""; p=1
while [ $p -le "$n" ]; do
  if pdftotext -f $p -l $p "$F" - | grep -qE '^([IVX]+\. )? *(R ?EFERENCES|References|A ?CKNOWLEDG[A-Z ]*|Acknowledg[a-z]*|A ?PPENDI(X|CES)|Appendix)'; then mark=$p; break; fi
  p=$((p+1))
done
case "$mark" in
  "") echo "UNKNOWN: cannot locate end of body among $n pages";;
  *) if [ "$mark" -gt 14 ]; then echo "FAIL body: uncounted headings first appear on page $mark"
     elif [ "$mark" -eq 14 ]; then echo "VERIFY: page 14 may carry no body text above its first heading"
     else echo "body ends by page $mark (limit 13)"; fi;;
esac
all=$(pdftotext "$F" -)
echo "$all" | grep -qiE 'e ?thic|potential harm|responsible disclosure' || echo "FAIL harms: no ethics or harm discussion found"
echo "$all" | grep -qiE 'd ?ata a ?vailability|open s ?cience' || echo "NOTE: no data availability statement found (encouraged)"
echo "$all" | grep -niE 'github\.com|drive\.google' && echo "VERIFY: excluded host if this is your material"
echo "$all" | grep -niE 'we thank|this work (was|is) (supported|funded)|grant (no|number)' && echo "VERIFY: acknowledgment may identify you"
echo "$all" | grep -niE '[a-z0-9._-]+@[a-z0-9-]+(\.[a-z]+)+' && echo "VERIFY: e-mail address"
echo "$info" | grep -E '^(Author|Title|Subject):.*[A-Za-z]'
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "FAIL font not embedded: " $1}'
```

Printed metadata lines are for you to read. The script cannot tell which template you used; compare your preamble with the supplied one. If an appendix precedes the acknowledgments or references, check the body boundary by eye.

## Anonymity

- No names or affiliations; text should not reveal them.
- No identifying acknowledgments, including funding or colleagues thanked.
- Own work in third person.
- Hosted material on anonymous services only.
- Preprints, talks and vendor disclosure are allowed; contacting PC members about the paper is not.

## Record and eligibility

- Registration with title, abstract, authors, conflicts, primary area and topics.
- Conflicts: co-authors of the paper; same company or university within two years; collaborators within two years; primary thesis advisor or advisee at any time; relatives and close friends. Declare all and only these; other cases go to the chairs. Wrong or incomplete conflicts can mean immediate rejection.
- No author changes after submission.
- At most seven papers per author.
- SoK titles begin "SoK:".
- Overlap documented.

## AI disclosure

AI-generated content is disclosed in the acknowledgments, naming the system, the sections and the level of use. At submission those acknowledgments do not count toward the limit. Editing and grammar help need not be disclosed, though it is recommended. Word the disclosure so that it does not identify you.

## Output

```text
[EuroS&P submission] ready / blocked: <items>
[Body] <n>/13 · [Paper] A4 · [Template] supplied / other
[Harms in body] yes / no · [Data availability] yes / no
[Identity] clean · [Conflicts] complete
[Per author] <n>/7 · [AI] disclosed / none
```

## Reverify each cycle

- Template file, limit, paper size, caps, site.

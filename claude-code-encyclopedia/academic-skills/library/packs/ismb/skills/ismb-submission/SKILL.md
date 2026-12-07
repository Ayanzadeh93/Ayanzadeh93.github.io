---
name: ismb-submission
description: Use when auditing the final ISMB Proceedings PDF and EasyChair entry before 14 January: 9 pages, structured abstract, code link, areas, bib file and corresponding author. Does not edit.
---

# ISMB submission

## Limit and format

Proceedings papers cannot exceed 9 pages, including figures and references, formatted to the OUP Bioinformatics layout for accepted manuscripts; no other format is accepted. The count includes author information, abstract, tables and bibliography. Changing the template's font size or spacing, or exceeding the length, is grounds for rejection, and non-conforming papers are not reviewed.

Submissions are not double-blind: put authors and affiliations on the paper.

Call: https://www.iscb.org/ismbeccb2027/call-for-submissions/proceedings

The call links the journal's author guidelines at academic.oup.com. That page answered automated reading with a bot check on 2026-12-07, so nothing here comes from it: read it yourself. The call links an Overleaf copy of the OUP general template.

## Sweep

```bash
F=paper.pdf; BIB=refs.bib
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
[ -r "$F" ] && pdfinfo "$F" >/dev/null 2>&1 || { echo "STOP: cannot read $F. Nothing was checked."; exit 1; }
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); echo "pages $n of 9"
[ "$n" -gt 9 ] && echo "OVER: references and figures count too"
T=$(pdftotext "$F" - 2>/dev/null)
for h in Motivation Results "Availability and [Ii]mplementation" Contact; do
  echo "$T" | head -80 | grep -qE "^ *$h" || echo "ABSTRACT HEADING not found near the start: $h"; done
A=$(echo "$T" | awk '/^ *Motivation/{f=1} f{print; k++} f && /Contact/{c=1} (c && /@/) || /Introduction/ || k>60{if(f)exit}')
w=$(echo "$A" | wc -w | tr -d ' '); echo "abstract about $w words (headings included)"
[ "$w" -gt 250 ] && echo "LOOK: abstract may exceed 250 words"
echo "$A" | awk '/Availability and [Ii]mplementation/{f=1} /^ *Contact/{f=0} f' | grep -qiE 'https?://|github|gitlab|zenodo' || echo "NO CODE LINK under Availability and Implementation"
echo "$A" | grep -qE '[^ @]+@[^ @]+\.[a-z]{2,}' || echo "LOOK: no email address under Contact"
echo "$T" | grep -niE 'available (up)?on (reasonable )?request|will be (made )?(publicly )?available' && echo "LOOK: the code rule needs access now"
echo "$T" | grep -niE 'TODO|XXX|\?\?' | head
[ -s "$BIB" ] || echo "MISSING OR EMPTY: $BIB (references are to be included as a .bib file)"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "LOOK: font not embedded: "$1}'
```

The word count runs from Motivation to the contact address, so it leaves out a Supplementary Information line, and two-column text extraction can interleave lines; count the abstract in your source if the figure is near 250. The script cannot tell whether the template is the right one, whether fonts were shrunk, or whether images carry alt text.

## Not checkable by script

- Open the repository link while signed out.
- Compare a page with a template sample for spacing.
- Confirm alt text for every image in your source.

## EasyChair entry

| Field | Note |
|---|---|
| Corresponding author | Exactly one must be selected |
| First and second area | Determines area chairs and reviewers |
| COSIs | Up to three |
| CRediT roles | Supplied at submission per the OUP reminders |
| Supplement | Separate file, only if truly needed |
| Transfer | Opt out here if you do not want a Bioinformatics Advances offer |

Submission address as linked: https://easychair.org/conferences/?conf=ismbeccb2027

## Deadline

14 January 2027, 23:59 anywhere on Earth, and the call states that no extension will be granted. Upload a complete version a day earlier and replace it if EasyChair allows.

## Originality

New work, not published in a peer-reviewed outlet, and not under review elsewhere for the whole review period.

## Output

```text
[ISMB submission] ready / blocked by <items>
[Pages] <n>/9
[Abstract] <words>, headings ok, code link ok
[Entry] corresponding <name>, areas, COSIs, CRediT
[Files] pdf, bib, supplement <or none>
```

## Reverify each cycle

- Page limit, template, abstract headings, EasyChair fields.

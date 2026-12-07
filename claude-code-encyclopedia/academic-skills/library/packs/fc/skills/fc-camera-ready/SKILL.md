---
name: fc-camera-ready
description: Use when preparing the final Financial Cryptography pre-proceedings and proceedings version: dates, copyright form or open access, registration, deanonymisation and the financial-interest declaration. Does not sign forms.
---

# Financial Cryptography camera-ready

## FC27 obligations

| Item | Rule |
|---|---|
| Pre-proceedings paper | Final version due 22 December 2026 |
| Publication | Springer LNCS |
| Copyright | Authors sign the IFCA copyright form with the final version, or publish the paper fully open access for a publisher's fee |
| Registration | At least one registration at the general or academic rate for each accepted paper or poster |
| Interests | Declare competing financial and non-financial interests in the camera-ready |
| Length | A total page restriction may apply to the printed version |

Sources: https://fc27.ifca.ai/cfp.html · https://fc27.ifca.ai/ethics.html · https://ifca.ai/documents/copyright.html

Springer's LNCS author guideline page did not load for automated reading on 2026-12-07, so open it yourself for class version and file requirements: https://www.springer.com/gp/computer-science/lncs/conference-proceedings-guidelines

## Pre-proceedings and proceedings

The calendar names a "final pre-proceedings" version, which suggests a later round before LNCS publication; the pages read do not give its date. Keep sources and figures ready after the conference, and fold in discussion from the talk if the instructions allow.

## The interests declaration

It goes beyond a funding line. The ethics page gives examples: an advisory board seat at a foundation, founding a security firm, an internship at a company that helped with data and approved the manuscript. Include research support, employment, shares or contracts, consulting fees and relevant patents. In ledger research, token holdings in a system you analyse are the obvious case to disclose.

```text
Disclosure of interests. <Author> holds <tokens or equity> in <organisation>, <role if any>.
This work was supported by <funder>. <Company> provided <data or access> and did / did not
review the manuscript before publication. The other authors declare no competing interests.
```

## Copyright points to read before signing

The 2001 IFCA form assigns copyright to IFCA, lets authors reuse their work with notice, and permits posting on personal web pages after the conference with an IFCA copyright notice. It asks for consent for some distribution before publication. If you already posted a preprint, or your funder requires open access, ask the chairs how that fits, or take the open access option.

## Deanonymise carefully

- Authors, affiliations, order, identifiers.
- Acknowledgments and the declaration.
- Real repository and contract links.
- Self-citations may now be written naturally, but check numbering.
- Disclosure section updated with vendor fixes and dates.

## Final checks

```bash
F=camera.pdf
command -v pdftotext >/dev/null || { echo "STOP: pdftotext missing"; exit 1; }
[ -r "$F" ] || { echo "STOP: cannot read $F"; exit 1; }
T=$(pdftotext "$F" -) || { echo "STOP: text extraction failed"; exit 1; }
echo "$T" | grep -niE 'anonymi[sz]ed|anonymous author|redacted|TODO|\?\?' && echo "LOOK: leftovers" || echo "no leftovers"
echo "$T" | grep -niE 'competing interest|disclosure of interest|conflicts? of interest' || echo "NO INTERESTS DECLARATION FOUND"
```

## Output

```text
[Version] pre-proceedings / proceedings, due <date>
[Rights] copyright form / open access
[Registration] <who, rate>
[Declaration] included: yes / no
[Deanonymised] authors, links, acknowledgments
[Leftovers] none
```

## Reverify each cycle

- Dates, rights options, registration category, page cap.

---
name: fpga-submission
description: Use when auditing an FPGA PDF and HotCRP entry. Checks category limits, sigconf, blinding of people, grants, and repositories, five-year conflicts, and the artifact answer. Does not rewrite text.
---

# FPGA submission

Run this on the final file. For the industry track read the last section, because blinding differs.

Call: https://www.isfpga.org/call-for-papers/ · Site in 2027: https://fpga27.hotcrp.com/

## Fixed by the call

- Long at most 10 pages, short at most 6, excluding references. English PDF.
- ACM `sigconf`, in the form of `sample-sigconf`.
- Manuscripts that identify authors or affiliations are not considered.
- Grant numbers and government markings are blinded.
- Open-source repositories are blinded.
- Authors are final once submitted.
- The artifact question is answered.

## Sweep

```bash
F=paper.pdf; LIMIT=10            # 6 for a short paper
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
pdfinfo "$F" | grep -E '^(Title|Author|Subject|Keywords|Creator|Pages):'
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); ref=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^(REFERENCES|References)$' && { ref=$p; break; }; done
[ -n "$ref" ] && echo "references begin on page $ref (limit $LIMIT)" || echo "NO REFERENCES HEADING FOUND"
[ -n "$ref" ] && [ "$ref" -gt $((LIMIT+1)) ] && echo "OVER THE LIMIT"
# Lines that already occur before the references are running heads, not appendix headings.
pdftotext -l 2 "$F" - | tr '\f' '\n' | grep . > heads.tmp
[ -n "$ref" ] && pdftotext -f "$ref" "$F" - | tr '\f' '\n' | grep -vxFf heads.tmp | grep -nE '^(APPENDIX|Appendix)|^[A-C]$|^[A-C] +[A-Z][A-Za-z-]+( [A-Za-z-]+){0,4}$' && echo "LOOK: a heading after the references. The call describes no appendix"
pdftotext "$F" - | grep -nEi 'acknowledg|\bgrants?\b|award no|contract|DARPA|NSF [A-Z0-9-]+|distribution statement|approved for public release' || echo "no funding text"
pdftotext "$F" - | grep -nEi 'github\.com|gitlab\.com|bitbucket|our (previous|prior|earlier)|we (previously|earlier) ' || echo "no repository or self text"
pdftotext "$F" - | grep -nE 'Removed for blind review' || true
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
grep -RnE 'enlargethispage|vspace\*?\{-|\\(tiny|scriptsize)|setlength\{\\(textheight|textwidth|columnsep)' --include='*.tex' . || true
```

`anonymous.4open.science` is a blinded host and passes. Open it as a stranger: file headers, commit text inside archives, Tcl paths, licence files, and waveform screenshots name people.

If references begin partway down page 10, the body ended there and the limit holds.

## By eye

Floorplans and GUI captures show user names and project paths. Board photos show labels. A cluster, shell, or overlay name known to be yours is identity. Utilization reports pasted as images carry host names.

## Conflicts, five years

Co-authored a publication, shared a funding award, or shared an institution, with any possible committee member. An undeclared one may lead to rejection. An invented one means immediate rejection. Go through the committee by name for each author.

## Industry track

Select "Industry Track" as the submission track. Names stay blind. Affiliation, and the exact product if there is one, are revealed. First author and most authors are from industry. Same lengths and dates. Do not run the affiliation checks above on it.

## Output

```text
[FPGA submission] ready / blocked · track regular/industry · category long/short
[Body ends] page <n> of <10/6>
[Blind] names <ok> · grants <ok> · repository <host> · images <ok>
[Removed for blind review] <n> uses
[Conflicts] five-year pass by author: <n of n>
[Artifact question] answered: yes/no
[Authors] final list confirmed by all
[Stored copy] compared
```

## Reverify each cycle

- Template, limits, blinding rules, and whether the industry track still reveals affiliation.

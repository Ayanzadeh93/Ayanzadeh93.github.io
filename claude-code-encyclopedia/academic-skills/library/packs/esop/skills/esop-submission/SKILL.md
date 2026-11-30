---
name: esop-submission
description: Use when auditing an ESOP file and EasyChair form: category, layout, 15-page checks, double-blind wording, data statement, conflicts, no parallel ETAPS submission. Does not revise.
---

# ESOP submission

Use this on the last file before a firm deadline.

Limits: an experience report or a fresh perspective has at most 15 pages. A research paper may be longer when submitted, and its final version has at most 25 pages. All are LNCS pages, without the bibliography.

Call: https://etaps.org/2027/conferences/esop/ · Joint call: https://etaps.org/2027/cfp/

## Layout

```latex
\documentclass[runningheads]{llncs}                 % all categories
% research papers may instead use:
\documentclass[acmsmall,review,anonymous]{acmart}   % PACMPL or TOPLAS layout
```

In LNCS there is no anonymous option. Write it:

```latex
\author{Anonymous Author(s)} \institute{Submission under double-blind review}
\authorrunning{Anonymous}
```

## Sweep

```bash
F=paper.pdf; CAT=research     # research | experience | fresh
for t in pdfinfo pdftotext pdffonts; do command -v $t >/dev/null || { echo "STOP: $t is missing (install poppler). Nothing was checked."; exit 1; }; done
case $CAT in research) L=0;; experience|fresh) L=15;; *) echo "STOP: unknown category $CAT"; exit 1;; esac
pdfinfo "$F" | grep -E '^(Title|Pages|Page size)'
pdfinfo "$F" | grep -E '^Author: +[^ ]' | grep -vi anonymous && echo "AUTHOR IN METADATA"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); r=""
for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qE '^([0-9]+ +)?(REFERENCES|References)$' && { r=$p; break; }; done
echo "pages $n, references start on ${r:-NOT FOUND}"
[ "$L" -gt 0 ] && [ -n "$r" ] && [ "$r" -gt $((L+1)) ] && echo "OVER $L PAGES"
[ "$L" -gt 0 ] && [ "$r" = $((L+1)) ] && echo "LOOK: page $r may hold only the data statement and references"
d=""; for p in $(seq 1 "$n"); do pdftotext -f $p -l $p "$F" - | grep -qiE 'data[ -]availability' && d=$p; done
[ -n "$d" ] && echo "data availability statement: last seen on page $d" || echo "DATA AVAILABILITY STATEMENT MISSING"
pdftotext "$F" - | grep -nEi 'funded by|\bgrants? (no|number|agreement)|supported by the|our (previous|prior|earlier) (work|paper|logic|calculus|tool)|we (previously|earlier) (showed|introduced)' || echo "no identity phrase"
pdftotext "$F" - | grep -nE 'github\.com|gitlab\.|bitbucket\.org|zenodo\.org|arxiv\.org/abs' && echo "LOOK: no link may lead to you"
pdftotext -l 1 "$F" - | grep -v 'permissions@acm.org' | grep -nE '[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.[a-z]{2,}|orcid' && echo "LOOK: address or ORCID on page 1"
pdffonts "$F" | awk 'NR>2 && $(NF-4)!="yes"{print "not embedded: "$1}'
```

## Read for identity

The joint call asks: omit names and institutions, refer to prior work in the third person just as prior work by others, no acknowledgements that might identify. The ESOP page asks for a good-faith effort, with nothing explicit **or by implication**. Implications in this field: file paths in prover output, a namespace with your group's name, the name of a framework said to be "ours", data statement linking to a personal archive.

## Data statement

Directly before the references. Anonymous for now. Mandatory for all papers, also purely theoretical: "This paper has no associated data" is a statement.

## Form

EasyChair, PDF, English. Category. Conflicts: not specifying them may result in desk rejection. Author who will attend. Not in parallel at FoSSaCS, TACAS, iFS, or anywhere. Not rejected in round 1 of the same edition. If a round 1 revision: the list of requests answered, in the manner EasyChair provides.

Deadlines are firm. The call says so twice. EasyChair accepts updates until then, so upload two days early.

## Output

```text
[ESOP submission] ready / blocked by <items> · round <n>, category <x>
[Layout] llncs / acmart · [Pages] <n> before references, limit <none/15>
[Data statement] present before references, anonymous
[Identity] metadata, page 1, phrases, links, namespaces: clean
[Parallel] none · [Round 1 history] none / revision with list
[Conflicts] entered · [Attending] <who>
[Stored file] downloaded, page 1 read
```

## Reverify each cycle

- Category limits, the data statement rule, and conflict rule.

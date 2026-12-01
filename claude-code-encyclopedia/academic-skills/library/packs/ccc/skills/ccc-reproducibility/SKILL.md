---
name: ccc-reproducibility
description: Use when keeping theorem versions, parameter tables, proofs' dependency graph, computer checks, and the AI log for a CCC paper through interviews and journal version. Does not publish.
---

# CCC reproducibility

Use this from the first draft.

Call: https://computationalcomplexity.org/Archive/2027/cfp.html

## Version discipline for statements

Theorems drift: the constant in the introduction, the exponent in Section 5. Keep statements in one file and include them:

```latex
% statements.tex
\newcommand{\MainThm}{For every constant $d\ge 2$ there is $c_d>0$ such that for all large $n$ ...}
```

Introduction, body, and video slides use the macro. The informal version sits next to it in the file, so that both are changed together.

## Dependency graph

A list: lemma, uses, used by, verified by (initials, date, version). When a lemma changes, everything above it loses its check mark.

```bash
T=deps.tsv; test -s "$T" || { echo "STOP: write deps.tsv: lemma <tab> uses (comma list) <tab> changed YYYY-MM-DD <tab> verified YYYY-MM-DD <tab> by"; exit 1; }
awk -F'\t' 'NR>1 && $1!=""{c[$1]=$3; v[$1]=$4; u[$1]=$2; b[$1]=$5}
END{for(l in c){ if(v[l]=="") print "NOT VERIFIED " l; else if(v[l]<c[l]) print "STALE " l ": changed " c[l] ", verified " v[l];
 n=split(u[l],a,","); for(i=1;i<=n;i++){gsub(/ /,"",a[i]); if(a[i]!="" && !(a[i] in c)) print "UNKNOWN " a[i] " used by " l; else if(a[i]!="" && v[l]!="" && c[a[i]]>v[l]) print "RECHECK " l ": " a[i] " changed on " c[a[i]]}}}' "$T" | sort
echo "lemmas: $(($(wc -l < "$T")-1))"
```

No output except the count means that each lemma has been verified after its last change and after the last change of what it uses.

## Parameters

A table of all parameters with definition, range, dependence, and place of choice. Choose them in one place. Recompute the final bound from the table by a small script or by hand, by another person.

## Computer checks

Code, seeds, versions, output, and time. Exact arithmetic. Two implementations if a claim depends on it.

## AI log

For the statement: date, tool, version, purpose (search, idea, proof attempt, writing, checking, figures), what entered the paper, who verified. "All usage" is the wording, therefore log also failed attempts that shaped the paper, and editing.

## Talk

Keep slides, recording, and the questions with answers. They help in an interview, in the rebuttal you do not have, and in July.

## Public version

The posted paper is a record. Corrections appear as new versions on ECCC or arXiv with a note. Keep the submitted PDF unchanged with checksum.

## Output

```text
[CCC record] statements in one file · lemmas <n>, stale <0>, unverified <0>
[Parameters] table, final bound recomputed by <who>
[Computer checks] <n>, exact, second implementation <y/n.a.>
[AI log] entries <n>, verified by initials
[Submitted PDF] checksum <x> · [Errata policy] versions on <server>
```

## Reverify each cycle

- Wording of the AI statement.

---
name: esop-artifact
description: Use when preparing the voluntary ESOP artifact after acceptance, aiming at the ETAPS badges, and deciding on the five-page artifact report in the proceedings. Does not change the paper.
---

# ESOP artifact

Use this from December, or earlier.

ETAPS badges: https://etaps.org/about/artifact-badges/ · Call: https://etaps.org/2027/conferences/esop/ · Joint call: https://etaps.org/2027/cfp/

## Facts

Voluntary, after acceptance, no influence on the decision. Submission 11 January 2027, result 11 February 2027. Details of form were to be on the conference page, which on 30 November 2026 had only a paragraph. Watch it.

**The extra.** For ESOP, artifacts may be submitted with a short experience report of five pages, one of which is bibliography, that **appears in the conference proceedings**. Four pages of text about how the artifact was built, what was hard, how to reuse it. Few conferences print this. If your mechanization or tool took a year, it is a publication you already earned.

## Badges, three independent kinds

| Kind | Badge | Meaning |
|---|---|---|
| Evaluated (at most one) | Functional | Documented, consistent, complete, exercisable, with a licence that allows evaluation |
| | Reusable | All of it, and well suited for other purposes, following the community's norms |
| Available | Available | Permanent public archive with a declared plan and DOI. DOI referenced in the data availability statement. Need not be functional |
| Validated | Reproduced | Main results obtained by others, partly with your artifact |
| | Replicated | Without your artifact. Not attainable in a normal evaluation |

An evaluation committee may decide not to award certain kinds. Available alone is possible, even for data behind figures. There is no excuse for not having it.

## Theorem artifacts

Evaluators want three things: that it builds, that it proves what the paper states, and that nothing is assumed silently.

```bash
set -u; L=build.log
command -v make >/dev/null || { echo "STOP: make is missing"; exit 1; }
test -f Makefile || { echo "STOP: no Makefile here"; exit 1; }
make clean >/dev/null 2>&1; { time make; } > "$L" 2>&1; echo "build exit $?"; tail -4 "$L"
grep -RnE '\b(Admitted|admit|Axiom|Parameter|sorry|postulate|Abort)\b' --include='*.v' --include='*.lean' --include='*.agda' --include='*.thy' . | grep -v '/vendor/' | head -20
grep -cE '[Ww]arning' "$L"
```

List every hit in the README with the reason. `Parameter` in a module type is harmless, and you should say so before they ask.

README: table theorem to formal name to file to line, printed statement beside the paper's, notation dictionary (paper symbol to ASCII), build time and memory, and where definitions differ from the paper.

## Tool artifacts

Container or virtual machine with everything installed. Smoke test of five minutes. Script for each table and figure. Examples from the paper by number. One exercise: "change line 12 of `queue.prog` to drop the acquire, and the checker should report ...". It shows evaluators that the tool is alive.

For Reusable: a guide to add a rule, a case, a benchmark. Licence that permits it. Tests.

## Order of the paperwork

The final paper is due on 25 January, before the result on 11 February. So reserve the DOI in December, put it in the data availability statement, and upload the version. Later versions get their own DOI, and the concept DOI covers all.

## Five-page report

Outline: what it is (half a page), how it is built and why so (one), what was hard, with numbers (one), how to reuse it (one), what we would do otherwise (half). LNCS. Do not repeat the paper.

## Output

```text
[ESOP artifact] kind proofs / tool / data · badges sought <x>
[Build from empty] exit 0, <minutes>, <memory>
[Assumptions] <n>, each explained in README
[Statement beside statement] <n theorems>
[Exercise] <what to change, what happens>
[DOI] reserved <x>, in data statement
[Report] yes <pages>/5 incl. 1 bibliography / no
```

## Reverify each cycle

- Form, dates, which badges the committee awards, report length.

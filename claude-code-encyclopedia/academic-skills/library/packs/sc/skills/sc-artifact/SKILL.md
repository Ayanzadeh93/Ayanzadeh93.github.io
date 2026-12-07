---
name: sc-artifact
description: Use when preparing SC artifacts and applying for badges after acceptance: DOI before the freeze, the eight-hour review budget, Chameleon, and what each badge asks. Does not promise a badge.
---

# SC artifact

## Two stages

Stage one, the Artifact Description, is mandatory at submission and checked for completeness and accessibility. Stage two, Artifact Evaluation, is optional and open to accepted papers that apply for badges.

## Badges named on the SC27 page

| Badge | What the page asks, in short |
|---|---|
| Artifacts Available | A DOI by the artifact freeze, code and data on a platform that keeps versions, open licences |
| Artifacts Evaluated-Functional | Documentation, completeness and exercisability: an evaluator can compile or run something meaningful |
| Results Reproduced | Evaluators reproduce the central results and claims; behaviour, not bit-identical numbers |

The page calls them incremental, so applying for a higher one includes the lower ones. In one sentence it names the third badge "Results Replicated" and elsewhere "Results Reproduced"; use the form's wording when you apply. Research posters are not eligible for badges.

Applications are marked mandatory by date while the AE appendix is marked optional. Read the badge form in the submission system in July so you know which you must file to receive any badge.

## Dates

AE appendix and badge application 26 July, committee feedback 2 August, revision 9 August, freeze with DOI 25 August, badge decision 27 September 2027. After the freeze the artifact must not change.

## Eight hours

Each AE appendix gets an eight-hour review budget of net reproduction time; queue waiting is not counted. Design three tiers:

```text
tier 1  smoke test, one node, under 15 minutes
tier 2  one headline figure at reduced scale, about 2 hours
tier 3  remaining central figures, within the rest of the budget
```

The page also warns that a reduced-scale run can show that an artifact works, but Results Reproduced cannot be granted when the paper's principal results needed an order of magnitude more resources and time.

## Where reviewers run it

The preferred route is Chameleon Cloud, where the page asks authors to use the code SC27AE in a project request, subject to PI eligibility, with a limited number of such projects on a first come basis. If your hardware is special, give reviewers accounts early. Evaluation that requires reviewers to pay, for example on a commercial cloud, is not allowed, and such artifacts may apply only for Artifacts Available.

## Hosting

Zenodo, FigShare, Dryad, Software Heritage and similar are named. Git alone does not mint a DOI. The page asks authors not to use personal web pages or shared drives such as Dropbox or Google Drive.

## README that respects the budget

```text
1 What this reproduces: Fig. 5, Fig. 7, Table 3
2 Hardware needed and what happens on less
3 ./smoke.sh            expected last line, minutes
4 ./fig5_small.sh       expected trend, hours
5 How to compare: which curve should be lower, by roughly how much
6 Known problems and maturity
```

The page prefers that build and run instructions sit in the AE appendix itself rather than only behind a repository README, and asks for more than "run script.sh".

## Reports are public

Evaluators write a report justifying each badge, and those reports accompany the papers in the proceedings where applicable. Treat committee messages as part of your publication record.

## Output

```text
[Badges sought] <list>
[Tiers] smoke <min>, small <h>, full <h> (sum <= 8)
[Platform] Chameleon / own system with accounts / available only
[DOI] <reserved or minted>, freeze 25 Aug
```

## Reverify each cycle

- Badge names, criteria, budget, platform code, dates.

# EuroS&P skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about EuroS&P

EuroS&P 2027 (Madrid, 5 to 9 July) asks for 13 body pages in A4 with its own template, wants harms discussed in the body, and gives every accepted paper both a short talk and a poster. Review has an early reject round and a rebuttal, with only accept or reject at the end. Authors cannot change after submission, a paper cannot be withdrawn once reviews are sent, and each author may submit at most seven. The 2 December 2026 deadline has passed.

Call: https://www.ieee-security.org/TC/EuroSP2027/cfp.html

Stored length: Research and SoK papers are up to 13 pages of body text in A4 using the supplied IEEE template, with unlimited further pages for references and appendices. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [eurosp-topic-selection](skills/eurosp-topic-selection/) | Use when weighing whether a security or privacy paper or SoK suits EuroS&P rather than IEEE S&P, USENIX Security, CCS, NDSS, CSF or PETS, or belongs in its poster track. Does not draft the paper. |
| [eurosp-workflow](skills/eurosp-workflow/) | Use when tracking a EuroS&P 2027 submission from review to camera-ready and conference, or planning registration, submission and rebuttal effort for a later edition. Does not write. |
| [eurosp-writing-style](skills/eurosp-writing-style/) | Use when writing or tightening a EuroS&P paper: threat model, claim calibration, harms discussion in the body and 13 page structure. Does not format or run the checks. |
| [eurosp-related-work](skills/eurosp-related-work/) | Use when positioning a EuroS&P submission, declaring overlap with your other papers, handling anonymous self-citation and checking references. Does not search databases for you. |
| [eurosp-experiments](skills/eurosp-experiments/) | Use when designing or auditing evaluation for a EuroS&P paper: attacks, defences, measurements, ML security and user studies, with base rates and adaptive adversaries. Does not run experiments. |
| [eurosp-reproducibility](skills/eurosp-reproducibility/) | Use when deciding what code, data and instruments to release for EuroS&P, writing the Data Availability statement and justifying anything withheld. Does not give legal advice. |
| [eurosp-supplementary](skills/eurosp-supplementary/) | Use when dividing EuroS&P content among the 13 body pages, appendices and an anonymous repository, knowing reviewers need not read appendices. Does not edit LaTeX. |
| [eurosp-artifact](skills/eurosp-artifact/) | Use when packaging exploits, defences, datasets or tools behind a EuroS&P paper for safe review and later open release. Does not assume an artifact evaluation committee or badge. |
| [eurosp-submission](skills/eurosp-submission/) | Use when auditing a EuroS&P PDF and submission record: 13 body pages, A4 and the supplied template, anonymity, harms section, AI acknowledgment, conflicts, seven paper cap and overlap. Does not edit. |
| [eurosp-review-process](skills/eurosp-review-process/) | Use when interpreting the EuroS&P two round review, early rejection, accept or reject decisions, shepherding and desk rejection grounds. Does not estimate odds. |
| [eurosp-author-response](skills/eurosp-author-response/) | Use when drafting the EuroS&P rebuttal, 24 February to 1 March 2027: answering committee questions precisely, adding limited evidence and keeping anonymity. Does not invent results. |
| [eurosp-camera-ready](skills/eurosp-camera-ready/) | Use when preparing the accepted EuroS&P paper: shepherd changes, tentative 15 April date, restoring names, final data availability and presentation duties. Does not file publisher forms. |
| [eurosp-oral](skills/eurosp-oral/) | Use when preparing the EuroS&P short talk that precedes the poster session, with one claim, a believable threat picture and a pointer to the poster. Does not state a slot length. |
| [eurosp-poster](skills/eurosp-poster/) | Use when making the required poster for an accepted EuroS&P paper, or a separate poster abstract for the poster call, noting that the posted poster call still carries 2026 dates. Does not invent board sizes. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/eurosp/skills/* ~/.claude/skills/
cp -R packs/eurosp/skills/* ~/.agents/skills/
cp -R packs/eurosp/skills/* ~/.gemini/config/skills/
```

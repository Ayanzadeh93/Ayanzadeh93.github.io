# CSF skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about CSF

CSF 2027 (Tokyo, 13 to 17 September) takes papers in three cycles and can answer with accept, reject or major revision. Papers without foundational aspects risk desk rejection, ethics omissions mean summary rejection, a senior author must stand by as a reserve reviewer, and a rejected paper that returns within 11 months must carry its old reviews and a response. The winter deadline, 28 January 2027, is the one still open.

Call: https://csf2027.ieee-security.org/cfp.html

Stored length: Regular submissions are up to 12 pages in two-column IEEE conference style with line numbers, not counting an acknowledgment of AI use, the bibliography or well-marked appendices; major revisions are up to 16 pages including everything. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [csf-topic-selection](skills/csf-topic-selection/) | Use when asking whether a security or privacy result is foundational enough for CSF, whether it is a regular, SoK or challenge paper, and how it compares with S&P, CCS, POPL, CAV or CRYPTO. Does not write it. |
| [csf-workflow](skills/csf-workflow/) | Use when picking a CSF 2027 cycle, planning proofs and text toward 28 January 2027, or timing a major revision or resubmission across cycles. Does not prove anything. |
| [csf-writing-style](skills/csf-writing-style/) | Use when writing or revising CSF prose so that the threat model, definitions, theorems, assumptions and limits are precise and the paper reads without its appendix. Does not check proofs. |
| [csf-related-work](skills/csf-related-work/) | Use when positioning a CSF paper against earlier definitions and verification results, citing own prior work under double-blind rules, and verifying references. Does not invent literature. |
| [csf-experiments](skills/csf-experiments/) | Use when choosing the evidence behind CSF claims: proofs, mechanisation, protocol analysis, case studies, tool benchmarks or measurements, and what each does not show. Does not run tools. |
| [csf-reproducibility](skills/csf-reproducibility/) | Use when making CSF proofs, models and tool results checkable by others: pinned prover versions, clean builds, run scripts and honest scope notes. Does not host anything. |
| [csf-supplementary](skills/csf-supplementary/) | Use when deciding what goes into the 12 pages, the well-marked appendix, the anonymized tar ball or an external technical report for a CSF submission or revision. Does not write proofs. |
| [csf-artifact](skills/csf-artifact/) | Use when packaging a CSF verification tool, model suite or mechanisation for reviewers and for later public release, without claiming badges. Does not run an evaluation committee. |
| [csf-submission](skills/csf-submission/) | Use when auditing a CSF 2027 PDF before upload: 12 pages or a 16 page revision, IEEEtran with line numbers, anonymity, ethics, AI acknowledgment, reserve reviewer and resubmission papers. Does not edit. |
| [csf-review-process](skills/csf-review-process/) | Use when anticipating or interpreting CSF reviews, the accept, major revision and reject outcomes, shepherding and the AI rules binding reviewers. Does not predict acceptance. |
| [csf-author-response](skills/csf-author-response/) | Use when writing the CSF major revision writeup or the response that must accompany a resubmitted rejected paper, since no rebuttal phase is described. Does not rewrite proofs. |
| [csf-camera-ready](skills/csf-camera-ready/) | Use when preparing the final CSF paper after acceptance or shepherding: de-anonymizing, acknowledgments, appendices and finding the publisher instructions. Does not submit rights forms. |
| [csf-oral](skills/csf-oral/) | Use when preparing a CSF talk that carries a definition, a theorem and its limits to a mixed audience of protocol, language and privacy researchers. Does not fix slot length. |
| [csf-poster](skills/csf-poster/) | Use when a CSF author is asked for a poster or wants a one-page visual for a session or workshop conversation. Does not assume CSF 2027 holds a poster session. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/csf/skills/* ~/.claude/skills/
cp -R packs/csf/skills/* ~/.agents/skills/
cp -R packs/csf/skills/* ~/.gemini/config/skills/
```

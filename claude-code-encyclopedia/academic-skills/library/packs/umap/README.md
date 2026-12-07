# UMAP skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about UMAP

ACM UMAP 2027 (Chicago, 9 to 12 June 2027) sits between AI and HCI. Appendices count inside the content limit and references are capped at two pages. The author list and order freeze at the abstract deadline of 22 January 2027. AI use in the research goes in the methods section while writing help needs no disclosure, fabricated references mean desk rejection, and accepted papers must be presented in person.

Call: https://um.org/umap2027/call-for-full-and-short-paper/

Stored length: Long papers are up to 8 pages of content plus up to 2 of references, and short papers up to 4 pages plus up to 2, in the ACM two-column format. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [umap-topic-selection](skills/umap-topic-selection/) | Use when asking whether work is really about modeling or adapting to users, and choosing between a UMAP long paper, short paper, late-breaking result, demo or another venue such as RecSys, IUI or CHI. Does not draft. |
| [umap-workflow](skills/umap-workflow/) | Use when scheduling a UMAP 2027 submission: study timeline, ethics approval, author order freeze, abstract, paper, rebuttal, camera-ready, registration and visa steps. Plans and assigns. Does not write. |
| [umap-writing-style](skills/umap-writing-style/) | Use when writing a UMAP paper readable by both AI and HCI reviewers: stating the user model plainly, naming who benefits, keeping claims about users within the evidence, and the ethics discussion. Does not format. |
| [umap-related-work](skills/umap-related-work/) | Use when positioning UMAP work in user modeling, recommender, HCI and learning literature, writing anonymous self-citations, handling preprints and fitting references in two pages. Does not search for you. |
| [umap-experiments](skills/umap-experiments/) | Use when planning UMAP evaluations: offline tests, user studies, longitudinal and field work, simulated users with validation, subgroup effects and appropriate statistics. Does not run studies. |
| [umap-reproducibility](skills/umap-reproducibility/) | Use when documenting a UMAP study or model so it can be repeated: protocols, instruments, preprocessing, model and prompt versions, AI-use description and shareable data. Does not publish materials. |
| [umap-supplementary](skills/umap-supplementary/) | Use when choosing what to place in the paper and what behind an anonymous external link for UMAP review, given that appendices count toward the page limit. Does not restructure the paper for you. |
| [umap-artifact](skills/umap-artifact/) | Use when preparing a UMAP demo, or releasing the adaptive system, user model code or dataset that accompanies a paper. Covers demo requirements and a safe public release. Does not claim artifact badges. |
| [umap-submission](skills/umap-submission/) | Use when auditing a UMAP long or short paper and its EasyChair entry: page limits with appendices counted, two-page reference cap, sigconf review anonymous, frozen authors, ethics statement. Does not fix the file. |
| [umap-review-process](skills/umap-review-process/) | Use when explaining how UMAP 2027 assesses papers: double-blind long and short review, criteria, length comments, desk rejection grounds, rebuttal and the lighter review for other tracks. Does not predict acceptance. |
| [umap-author-response](skills/umap-author-response/) | Use when writing the UMAP rebuttal in the March window: correcting factual errors, clarifying misunderstandings and answering study and modeling concerns without adding unsupported results. Does not decide what is true. |
| [umap-camera-ready](skills/umap-camera-ready/) | Use when preparing an accepted UMAP paper for ACM: production platform, ORCID, open access charge check, registration, alt text and promised revisions. Does not submit or pay. |
| [umap-oral](skills/umap-oral/) | Use when preparing a UMAP presentation, including long-paper plenary talks, short-paper talks and the approved remote fallback with its backup video. Does not assume talk lengths. |
| [umap-poster](skills/umap-poster/) | Use when preparing a UMAP poster for a short paper, late-breaking result or demo: on-site printed poster, adaptation shown visually, and a conversation plan. Does not assume poster dimensions. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/umap/skills/* ~/.claude/skills/
cp -R packs/umap/skills/* ~/.agents/skills/
cp -R packs/umap/skills/* ~/.gemini/config/skills/
```

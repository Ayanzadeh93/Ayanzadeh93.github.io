# WSDM skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about WSDM

Every full paper is also considered for Findings, where authors choose to publish as a poster paper or withdraw. An ethical considerations section goes before the references and does not count. Reviewers are blind to authors but Associate Chairs are not. Each author may be on at most 10 full papers, and papers must be covered by a non-student registration with its own early deadline.

Call: https://www.wsdm-conference.org/2027/cffp.html

Stored length: 9 pages including diagrams, tables, and appendices, plus unrestricted references and an ethical considerations section. Read on 2026-11-29 from the 2027 call.

| Skill | What it does |
|---|---|
| [wsdm-topic-selection](skills/wsdm-topic-selection/) | Use when deciding whether work belongs at WSDM, as full paper, short paper, or with Findings in mind. Tests the Web object and the method's reach. Does not format anything. |
| [wsdm-workflow](skills/wsdm-workflow/) | Use when planning WSDM work from abstract to Hong Kong, including the Findings choice and the author registration deadline. Keeps the calendar. Does not write sections. |
| [wsdm-writing-style](skills/wsdm-writing-style/) | Use when drafting WSDM prose and the ethical considerations section. Starts from one search or session and keeps claims tied to the data behind them. Does not set margins. |
| [wsdm-related-work](skills/wsdm-related-work/) | Use when comparing a WSDM paper with search, mining, recommendation, and agent literature. Aligns collections, budgets, and dates, and cites safely. Does not design studies. |
| [wsdm-experiments](skills/wsdm-experiments/) | Use when planning WSDM evaluation over collections, logs, graphs, recommenders, or agents. Matches the design to bias in Web data. Does not archive results. |
| [wsdm-reproducibility](skills/wsdm-reproducibility/) | Use when tracking data snapshots, prompts, and runs behind a WSDM paper. Handles sources that change or disappear. Does not prepare the repository for release. |
| [wsdm-supplementary](skills/wsdm-supplementary/) | Use when fitting WSDM content into nine pages that include appendices. Uses the free ethics section properly and the anonymous repository sparingly. Does not edit results. |
| [wsdm-artifact](skills/wsdm-artifact/) | Use when sharing code and data for WSDM, anonymously in review and openly afterward. Covers logs, crawls, model outputs, and licences. Does not validate claims. |
| [wsdm-submission](skills/wsdm-submission/) | Use when auditing a WSDM PDF and the CMT entry. Checks nine counted pages, anonymity with permitted company names, the ethics section, caps, and conflicts. Does not judge novelty. |
| [wsdm-review-process](skills/wsdm-review-process/) | Use when a WSDM decision arrives: Main, Findings, or reject. Reads reviews by the stated criteria and settles the commit-or-withdraw choice. Does not draft a response. |
| [wsdm-author-response](skills/wsdm-author-response/) | Use when someone wants to answer WSDM reviews. The call has no rebuttal, so this handles process errors, Findings messages, and turning reviews into a revision plan. Does not argue scores. |
| [wsdm-camera-ready](skills/wsdm-camera-ready/) | Use after WSDM acceptance to Main or Findings. Handles author registration rules, unblinding, ethics text, and ACM publication. Does not introduce results. |
| [wsdm-oral](skills/wsdm-oral/) | Use when preparing a WSDM oral in Hong Kong. Uses the published session grid, the in-person rule, and one traced example. Does not design the poster. |
| [wsdm-poster](skills/wsdm-poster/) | Use when presenting a WSDM poster, including every Findings paper. Uses the published poster session times and attendance rules. Does not prepare slides. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/wsdm/skills/* ~/.claude/skills/
cp -R packs/wsdm/skills/* ~/.agents/skills/
cp -R packs/wsdm/skills/* ~/.gemini/config/skills/
```

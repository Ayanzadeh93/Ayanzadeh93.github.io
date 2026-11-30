# AsiaCCS skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about AsiaCCS

Every submission carries an Open Science appendix after the references or is desk-rejected, and all authors need an ORCID in HotCRP by the deadline. Authors choose one of seven tracks. A first-round rejection cannot enter the second round, and only first-round papers can receive a major revision. Purely theoretical work and work focused mainly on blockchains or machine learning is discouraged.

Call: https://asiaccs2027.cityu.edu.mo/call-for-papers/

Stored length: 12 pages excluding bibliography and well-marked appendices, with up to 10 additional pages for those. Read on 2026-11-29 from the 2027 call.

| Skill | What it does |
|---|---|
| [asiaccs-topic-selection](skills/asiaccs-topic-selection/) | Use when deciding whether security work fits AsiaCCS, in which of seven tracks, and as regular or SoK paper. Tests for a real-world security claim. Does not check format. |
| [asiaccs-workflow](skills/asiaccs-workflow/) | Use when planning an AsiaCCS submission to a round with no abstract deadline, from disclosure and ORCIDs to shepherding. Orders what cannot be rushed. Does not write sections. |
| [asiaccs-writing-style](skills/asiaccs-writing-style/) | Use when writing AsiaCCS prose for general security readers. Covers threat model, attack and defence wording, the half-page appendices, and AI responsibility. Does not count pages. |
| [asiaccs-related-work](skills/asiaccs-related-work/) | Use when comparing attacks, defences, and measurements in AsiaCCS papers, citing blind and avoiding overlap. Aligns threat models before numbers. Does not evaluate. |
| [asiaccs-experiments](skills/asiaccs-experiments/) | Use when designing AsiaCCS evidence for attacks, defences, measurement, usability, AI security, or hardware. Tests what an adaptive adversary would do. Does not write reports. |
| [asiaccs-reproducibility](skills/asiaccs-reproducibility/) | Use when recording AsiaCCS experiments involving exploits, live systems, malware, or users. Keeps evidence safe, dated, and shareable in part. Does not decide what to release. |
| [asiaccs-supplementary](skills/asiaccs-supplementary/) | Use when dividing an AsiaCCS paper between 12 pages and 10 more for references and appendices, including the Open Science and Ethics appendices. Does not write them. |
| [asiaccs-artifact](skills/asiaccs-artifact/) | Use when preparing the anonymous artifact that AsiaCCS asks for at submission through the Open Science appendix. There is no formal artifact evaluation. Does not alter results. |
| [asiaccs-submission](skills/asiaccs-submission/) | Use when auditing an AsiaCCS PDF and HotCRP entry. Checks 12 plus 10 pages, kept ACM block, Open Science appendix, anonymity, ORCIDs, track, and two-year conflicts. Does not edit text. |
| [asiaccs-review-process](skills/asiaccs-review-process/) | Use when an AsiaCCS early rejection, reviews, or one of the decisions arrives. Explains who sees reviews when, track chairs, shepherding, and major revision. Does not write answers. |
| [asiaccs-author-response](skills/asiaccs-author-response/) | Use when writing the AsiaCCS rebuttal or the response that goes with a round 1 major revision. Handles ethics and artifact questions first. Does not introduce new attacks. |
| [asiaccs-camera-ready](skills/asiaccs-camera-ready/) | Use after AsiaCCS acceptance or shepherding. Restores identities and CVEs, releases what may be released, and completes ACM steps. Does not add findings. |
| [asiaccs-oral](skills/asiaccs-oral/) | Use when preparing an AsiaCCS talk for general security researchers. Tells the attack or defence as a case from the victim's side and handles live demos safely. Does not design posters. |
| [asiaccs-poster](skills/asiaccs-poster/) | Use when submitting an AsiaCCS poster. Applies the published three-page proposal rules, warns that the page's dates are from the previous edition, and lays out an A0 board. Does not cut the paper. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/asiaccs/skills/* ~/.claude/skills/
cp -R packs/asiaccs/skills/* ~/.agents/skills/
cp -R packs/asiaccs/skills/* ~/.gemini/config/skills/
```

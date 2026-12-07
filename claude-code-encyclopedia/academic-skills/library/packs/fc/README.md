# Financial Cryptography skills

CORE 2026 rank: `A`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

## What is different about Financial Cryptography

These are FC27 rules; its submission deadline (24 September 2026, AoE) has passed and no FC28 call was readable, so re-check everything. FC spans cryptography, systems security, blockchains, markets and economics, with three paper categories and mandatory title prefixes for two of them. Posters could not be submitted directly in FC27: they came only as invitations to authors of unaccepted main-track papers. The ethics page expects a 45 to 90 day disclosure window and a financial-interest declaration in the camera-ready.

Call: https://fc27.ifca.ai/cfp.html

Stored length: FC27 (last cycle, submission closed) allowed regular papers 15 pages, short papers 8 and SoK papers 20 in LNCS format, excluding references (and appendices for regular and SoK; short papers may have none). Re-check for FC28. Read on 2026-12-07 from the 2027 call.

| Skill | What it does |
|---|---|
| [fc-topic-selection](skills/fc-topic-selection/) | Use when judging whether a security, cryptography, blockchain or market-design result suits Financial Cryptography, and as which of its three paper categories. Compares neighbouring venues. Does not draft the paper. |
| [fc-workflow](skills/fc-workflow/) | Use when scheduling work toward a Financial Cryptography deadline, notification, pre-proceedings version and conference, including disclosure and ethics lead times. Gives an order of work. Does not submit anything. |
| [fc-writing-style](skills/fc-writing-style/) | Use when drafting or revising the prose of a Financial Cryptography paper for a mixed audience of cryptographers, systems researchers and economists, in LNCS layout. Gives structure and wording tests. Does not check compliance. |
| [fc-related-work](skills/fc-related-work/) | Use when positioning a Financial Cryptography submission against academic papers, preprints, protocol documentation and deployed practice, while keeping the text anonymous. Builds comparisons. Does not invent citations. |
| [fc-experiments](skills/fc-experiments/) | Use when designing or auditing the evidence in a Financial Cryptography paper: on-chain measurement, attack validation, protocol benchmarks, proofs with cost models, simulations of markets, or user data. Does not run experiments. |
| [fc-reproducibility](skills/fc-reproducibility/) | Use when making the results of a Financial Cryptography paper checkable by others: frozen datasets, block ranges, seeds, proof completeness, parameter files and environment notes. Does not publish anything. |
| [fc-supplementary](skills/fc-supplementary/) | Use when deciding what goes into appendices, an extended online version or linked material for a Financial Cryptography submission, given that reviewers need not read appendices and short papers may have none. Does not upload. |
| [fc-artifact](skills/fc-artifact/) | Use when preparing code, contracts, datasets or proof scripts to accompany a Financial Cryptography paper, including dual-use attack material. Packaging advice. Does not claim badges or submit to an evaluation. |
| [fc-submission](skills/fc-submission/) | Use when auditing a Financial Cryptography PDF and web form before upload: category page limit, title prefix, LNCS format, anonymity, appendices, ethics text and conflicts. Reports problems. Does not edit or upload. |
| [fc-review-process](skills/fc-review-process/) | Use when explaining how Financial Cryptography judges papers, what the outcomes can be, or how to act on an FC decision letter. Reports only published facts plus labelled advice. Does not predict a decision. |
| [fc-author-response](skills/fc-author-response/) | Use when a Financial Cryptography author needs to reply to reviewers, answer chairs' clarification requests, or handle conditions after a decision. Drafts replies. Does not assume a rebuttal phase exists. |
| [fc-camera-ready](skills/fc-camera-ready/) | Use when preparing the final Financial Cryptography pre-proceedings and proceedings version: dates, copyright form or open access, registration, deanonymisation and the financial-interest declaration. Does not sign forms. |
| [fc-oral](skills/fc-oral/) | Use when building or rehearsing a talk for Financial Cryptography, a mixed research and practitioner audience. Suggests structure and timing from past programs. Does not make slides or state an unpublished slot length. |
| [fc-poster](skills/fc-poster/) | Use when preparing a Financial Cryptography poster after an invitation, or explaining how FC posters are selected. Plans content and layout. Does not assume a size or accept direct poster submissions. |

```bash
mkdir -p ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills
cp -R packs/fc/skills/* ~/.claude/skills/
cp -R packs/fc/skills/* ~/.agents/skills/
cp -R packs/fc/skills/* ~/.gemini/config/skills/
```

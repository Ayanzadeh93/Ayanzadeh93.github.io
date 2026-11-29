# Awesome Academic Skills

AI agent skills for computer science conferences. The current layout is a **pack per venue**. Most packs have 14 skills. ACL, EACL, EMNLP, and NAACL have 15, and ARR has 2. Each skill has `SKILL.md`, `README.md`, and `references/sources.md`, plus install steps for Claude Code, Codex, and Antigravity.

This shape follows venue packs such as [Awesome-Journal-Skills](https://github.com/brycewang-stanford/Awesome-Journal-Skills): a pack README, one folder per stage, and a plugin manifest. The text is written here. Their skill files are not copied.

Start at [packs/README.md](packs/README.md), the [rank index](packs/by-rank/README.md), and [INSTALL.md](INSTALL.md). The [pack check](.github/workflows/check-packs.yml) runs on pushes and pull requests to `main` and `draft`.

The shorter checklists under `skills/` are the previous draft. The packs are the version to extend.

## How the folders work

- `skills/shared/` is one skill for every venue.
- `skills/<field>/<venue>/` is only what is specific to that conference.
- A number in a checklist is a snapshot. The skill tells the agent to open the current call for papers and to follow the live page when they disagree.

## Shared

| Skill | Use it for |
|---|---|
| [oral-talk](skills/shared/oral-talk/) | Timed oral or spotlight talk |
| [poster](skills/shared/poster/) | Poster content and a 60-second tour |
| [rebuttal](skills/shared/rebuttal/) | Author response, inside the venue limit |
| [related-work](skills/shared/related-work/) | Related work that a reviewer of that venue will recognize |
| [camera-ready](skills/shared/camera-ready/) | Accepted paper, final files and forms |
| [literature](skills/shared/literature/) | Search and read papers without inventing citations |
| [peer-review](skills/shared/peer-review/) | Review someone else's submission |
| [study-ethics](skills/shared/study-ethics/) | Consent, compensation, and anonymity for studies with people |
| [datasets](skills/shared/datasets/) | Licenses, splits, and what the paper may promise to release |

## By field

| Field | Venue | Skill |
|---|---|---|
| Vision | CVPR | [checklist](skills/cv/cvpr/), [poster](skills/cv/cvpr/poster/) |
| Vision | ICCV | [checklist](skills/cv/iccv/) |
| Vision | ECCV | [checklist](skills/cv/eccv/) |
| Vision | WACV | [checklist](skills/cv/wacv/) |
| ML | NeurIPS | [checklist](skills/ml/neurips/) |
| ML | ICML | [checklist](skills/ml/icml/) |
| ML | ICLR | [checklist](skills/ml/iclr/) |
| NLP | ACL | [checklist](skills/nlp/acl/) |
| NLP | EMNLP | [checklist](skills/nlp/emnlp/) |
| HCI | CHI | [checklist](skills/hci/chi/) |
| HCI | UIST | [checklist](skills/hci/uist/) |
| HCI | CSCW | [checklist](skills/hci/cscw/) |
| Accessibility | ASSETS | [paper](skills/accessibility/assets/) |
| Accessibility | W4A | [paper](skills/accessibility/w4a/) |
| Accessibility | CHI accessibility | [paper](skills/accessibility/chi-accessibility/) |

## Earlier starters

These remain in the repo. The shared skills above are the current versions.

- [academic-slides](skills/presentations/academic-slides/)
- [conference-poster-draft](skills/presentations/cvpr-poster/)

## Packs this repo does not copy

- [brycewang-stanford/Awesome-Journal-Skills](https://github.com/brycewang-stanford/Awesome-Journal-Skills) has depth packs for most of the conferences above.
- [SimonZeng7108/ccf-conference-skills](https://github.com/SimonZeng7108/ccf-conference-skills) has one formatting skill and a LaTeX template for many CCF venues.
- [KalarisLabs/research-agent-skills](https://github.com/KalarisLabs/research-agent-skills) and [jin-s13/ai-research-writing-skill](https://github.com/jin-s13/ai-research-writing-skill) cover ML paper writing across several venues in one skill.

No ASSETS or W4A paper-writing pack was found in those catalogs. Those two skills are written here.

## How to use

Copy the skill folder into your agent's skills directory, or point the agent at the `SKILL.md`. Each file has YAML frontmatter (`name`, `description`) so an agent can tell when to load it.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Add a conference folder only when the rule is actually different. Do not add a second copy of a shared talk or rebuttal skill under every venue.

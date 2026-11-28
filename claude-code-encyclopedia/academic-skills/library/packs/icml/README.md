# ICML skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Conference skills for ICML (Machine learning). Fourteen skills, one folder each. Each folder has a `SKILL.md` for the agent, a `README.md` for the person installing it, and a `references/sources.md` file.

This pack does not copy the upstream journal-and-conference packs. Those packs already exist. This one is the conference checklist for the same stages, written to be installed on its own.

## What is different about ICML

The impact statement is required, unnumbered, and placed before the references. It should name a plausible use and a plausible harm, not a slogan. Camera-ready needs the publishing release.

## Skills

| Skill | What it does |
|---|---|
| [icml-topic-selection](skills/icml-topic-selection/) | Decide whether this venue is the right place, or name a better one. |
| [icml-workflow](skills/icml-workflow/) | Order the work from a frozen claim through submission, response, and the meeting. |
| [icml-writing-style](skills/icml-writing-style/) | Write for how this venue's reviewers actually read. |
| [icml-related-work](skills/icml-related-work/) | Place the paper against this venue and its sibling venues. |
| [icml-experiments](skills/icml-experiments/) | Choose the evidence this venue expects for the claim. |
| [icml-reproducibility](skills/icml-reproducibility/) | Record what someone else needs in order to rerun the result. |
| [icml-supplementary](skills/icml-supplementary/) | Split the main paper from the file reviewers may skip. |
| [icml-artifact](skills/icml-artifact/) | Prepare the anonymous review artifact and the public release. |
| [icml-submission](skills/icml-submission/) | Audit the files against the live call before upload. |
| [icml-review-process](skills/icml-review-process/) | Read the reviews in the order that can change the decision. |
| [icml-author-response](skills/icml-author-response/) | Answer the reviews inside this venue's response format. |
| [icml-camera-ready](skills/icml-camera-ready/) | Turn the accepted paper into the version of record. |
| [icml-oral](skills/icml-oral/) | Cut the paper into this venue's talk slot. |
| [icml-poster](skills/icml-poster/) | Lay out this venue's poster after the live board size is confirmed. |

## Install the whole pack

Install one skill, or copy every folder under `skills/`. Paths differ by agent. Restart the session after copying.

| Agent | Project folder | Personal folder |
|---|---|---|
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |
| Antigravity | `.agents/skills/` | `~/.gemini/config/skills/` |

From the repository root:

```bash
# Claude Code
mkdir -p ~/.claude/skills
cp -R packs/icml/skills/* ~/.claude/skills/

# Codex
mkdir -p ~/.agents/skills
cp -R packs/icml/skills/* ~/.agents/skills/

# Antigravity
mkdir -p ~/.gemini/config/skills
cp -R packs/icml/skills/* ~/.gemini/config/skills/
```

Each skill README repeats these three paths for that skill alone.

Typical requests:

- Decide whether this venue is the right place, or name a better one. → `icml-topic-selection`
- Order the work from a frozen claim through submission, response, and the meeting. → `icml-workflow`
- Write for how this venue's reviewers actually read. → `icml-writing-style`
- Place the paper against this venue and its sibling venues. → `icml-related-work`

## Pack structure

```
packs/icml/
├── README.md
├── .claude-plugin/plugin.json
└── skills/
    └── icml-<stage>/
        ├── SKILL.md
        ├── README.md
        └── references/sources.md
```

The plugin file names the pack for a later Claude Code package. It is not published to a marketplace yet.

## Fact discipline

- Open https://icml.cc/Conferences/2026/AuthorInstructions before a submission.
- Length stored here: ICML 2026 author instructions: the main body over 8 pages is rejected. Camera-ready allows one extra body page. References, the impact statement, and the appendix sit outside the review limit.
- Response stored here: Recent public guidance capped each response near 5,000 characters. Verify the live FAQ. No shortened URLs.
- Poster stored here: Confirm the ICML poster size on the current presenter page.
- If the live page disagrees, the live page wins.

## Upstream, not included

- https://github.com/brycewang-stanford/Awesome-Journal-Skills
- https://github.com/SimonZeng7108/ccf-conference-skills
- https://github.com/KalarisLabs/research-agent-skills

## License

MIT. See the repository `LICENSE`.

# CHI skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Conference skills for CHI (Human-computer interaction). Fourteen skills, one folder each. Each folder has a `SKILL.md` for the agent, a `README.md` for the person installing it, and a `references/sources.md` file.

This pack does not copy the upstream journal-and-conference packs. Those packs already exist. This one is the conference checklist for the same stages, written to be installed on its own.

## What is different about CHI

Name the contribution type in the introduction: empirical, artifact, methodological, theoretical, or dataset. A thin related-work section is treated as a desk-reject risk by an existing CHI skill. Verify that policy on the current PC page before repeating it.

## Skills

| Skill | What it does |
|---|---|
| [chi-topic-selection](skills/chi-topic-selection/) | Decide whether this venue is the right place, or name a better one. |
| [chi-workflow](skills/chi-workflow/) | Order the work from a frozen claim through submission, response, and the meeting. |
| [chi-writing-style](skills/chi-writing-style/) | Write for how this venue's reviewers actually read. |
| [chi-related-work](skills/chi-related-work/) | Place the paper against this venue and its sibling venues. |
| [chi-experiments](skills/chi-experiments/) | Choose the evidence this venue expects for the claim. |
| [chi-reproducibility](skills/chi-reproducibility/) | Record what someone else needs in order to rerun the result. |
| [chi-supplementary](skills/chi-supplementary/) | Split the main paper from the file reviewers may skip. |
| [chi-artifact](skills/chi-artifact/) | Prepare the anonymous review artifact and the public release. |
| [chi-submission](skills/chi-submission/) | Audit the files against the live call before upload. |
| [chi-review-process](skills/chi-review-process/) | Read the reviews in the order that can change the decision. |
| [chi-author-response](skills/chi-author-response/) | Answer the reviews inside this venue's response format. |
| [chi-camera-ready](skills/chi-camera-ready/) | Turn the accepted paper into the version of record. |
| [chi-oral](skills/chi-oral/) | Cut the paper into this venue's talk slot. |
| [chi-poster](skills/chi-poster/) | Lay out this venue's poster after the live board size is confirmed. |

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
cp -R packs/chi/skills/* ~/.claude/skills/

# Codex
mkdir -p ~/.agents/skills
cp -R packs/chi/skills/* ~/.agents/skills/

# Antigravity
mkdir -p ~/.gemini/config/skills
cp -R packs/chi/skills/* ~/.gemini/config/skills/
```

Each skill README repeats these three paths for that skill alone.

Typical requests:

- Decide whether this venue is the right place, or name a better one. → `chi-topic-selection`
- Order the work from a frozen claim through submission, response, and the meeting. → `chi-workflow`
- Write for how this venue's reviewers actually read. → `chi-writing-style`
- Place the paper against this venue and its sibling venues. → `chi-related-work`

## Pack structure

```
packs/chi/
├── README.md
├── .claude-plugin/plugin.json
└── skills/
    └── chi-<stage>/
        ├── SKILL.md
        ├── README.md
        └── references/sources.md
```

The plugin file names the pack for a later Claude Code package. It is not published to a marketplace yet.

## Fact discipline

- Open https://chi.acm.org/ before a submission.
- Length stored here: No page limit is stored. CHI length rules change. Open the current call.
- Response stored here: Use the current CHI rebuttal or revise-and-resubmit instructions. Do not assume a one-page CVF PDF.
- Poster stored here: Confirm the CHI poster or late-breaking-work size on the current call.
- If the live page disagrees, the live page wins.

## Upstream, not included

- https://github.com/brycewang-stanford/Awesome-Journal-Skills
- https://github.com/SimonZeng7108/ccf-conference-skills
- https://github.com/KalarisLabs/research-agent-skills

## License

MIT. See the repository `LICENSE`.

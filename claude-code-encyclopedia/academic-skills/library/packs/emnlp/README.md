# EMNLP skills

CORE 2026 rank: `A*`. This is a label from the [ICORE 2026 list](https://portal.core.edu.au/conf-ranks/), not a submission rule. The folder stays here if a later edition changes the rank. Browse [by rank](../by-rank/).

Conference skills for EMNLP (Natural language processing). Fifteen skills, one folder each. Each folder has a `SKILL.md` for the agent, a `README.md` for the person installing it, and a `references/sources.md` file.

This pack does not copy the upstream journal-and-conference packs. Those packs already exist. This one is the conference checklist for the same stages, written to be installed on its own.

## What is different about EMNLP

Put the evaluation next to the claim. Name the languages and datasets. Do not let the word multilingual stand for English plus one other language.

## Skills

| Skill | What it does |
|---|---|
| [emnlp-topic-selection](skills/emnlp-topic-selection/) | Decide whether this venue is the right place, or name a better one. |
| [emnlp-workflow](skills/emnlp-workflow/) | Order the work from a frozen claim through submission, response, and the meeting. |
| [emnlp-writing-style](skills/emnlp-writing-style/) | Write for how this venue's reviewers actually read. |
| [emnlp-related-work](skills/emnlp-related-work/) | Place the paper against this venue and its sibling venues. |
| [emnlp-experiments](skills/emnlp-experiments/) | Choose the evidence this venue expects for the claim. |
| [emnlp-reproducibility](skills/emnlp-reproducibility/) | Record what someone else needs in order to rerun the result. |
| [emnlp-supplementary](skills/emnlp-supplementary/) | Split the main paper from the file reviewers may skip. |
| [emnlp-artifact](skills/emnlp-artifact/) | Prepare the anonymous review artifact and the public release. |
| [emnlp-submission](skills/emnlp-submission/) | Audit the files against the live call before upload. |
| [emnlp-commitment](skills/emnlp-commitment/) | Commit an ARR-reviewed paper to EMNLP, once the upload and the reviews are done. |
| [emnlp-review-process](skills/emnlp-review-process/) | Read the reviews in the order that can change the decision. |
| [emnlp-author-response](skills/emnlp-author-response/) | Answer the reviews inside this venue's response format. |
| [emnlp-camera-ready](skills/emnlp-camera-ready/) | Turn the accepted paper into the version of record. |
| [emnlp-oral](skills/emnlp-oral/) | Cut the paper into this venue's talk slot. |
| [emnlp-poster](skills/emnlp-poster/) | Lay out this venue's poster after the live board size is confirmed. |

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
cp -R packs/emnlp/skills/* ~/.claude/skills/

# Codex
mkdir -p ~/.agents/skills
cp -R packs/emnlp/skills/* ~/.agents/skills/

# Antigravity
mkdir -p ~/.gemini/config/skills
cp -R packs/emnlp/skills/* ~/.gemini/config/skills/
```

Each skill README repeats these three paths for that skill alone.

Typical requests:

- Decide whether this venue is the right place, or name a better one. → `emnlp-topic-selection`
- Order the work from a frozen claim through submission, response, and the meeting. → `emnlp-workflow`
- Write for how this venue's reviewers actually read. → `emnlp-writing-style`
- Place the paper against this venue and its sibling venues. → `emnlp-related-work`

## Pack structure

```
packs/emnlp/
├── README.md
├── .claude-plugin/plugin.json
└── skills/
    └── emnlp-<stage>/
        ├── SKILL.md
        ├── README.md
        └── references/sources.md
```

The plugin file names the pack for a later Claude Code package. It is not published to a marketplace yet.

## Fact discipline

- Open https://2025.emnlp.org/calls/main_conference_papers/ before a submission.
- Length stored here: EMNLP 2025 snapshot: long papers 8 pages at review and 9 at camera-ready; short papers 4 and 5. References, appendix, limitations, and ethics sit outside the limit.
- Response stored here: Use the current ARR response window for the cycle being committed.
- Poster stored here: Confirm the EMNLP poster size on the current call.
- If the live page disagrees, the live page wins.

## Upstream, not included

- https://github.com/brycewang-stanford/Awesome-Journal-Skills
- https://github.com/SimonZeng7108/ccf-conference-skills
- https://github.com/KalarisLabs/research-agent-skills

## License

MIT. See the repository `LICENSE`.

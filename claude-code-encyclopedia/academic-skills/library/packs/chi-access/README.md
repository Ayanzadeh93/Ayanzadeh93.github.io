# CHI accessibility skills

Not a separate CORE venue. The parent conference, CHI, is CORE 2026 `A*`. This pack is the accessibility subset. Browse [by rank](../by-rank/).

Conference skills for CHI accessibility (Accessibility at CHI). Fourteen skills, one folder each. Each folder has a `SKILL.md` for the agent, a `README.md` for the person installing it, and a `references/sources.md` file.

This pack does not copy the upstream journal-and-conference packs. Those packs already exist. This one is the conference checklist for the same stages, written to be installed on its own.

## What is different about CHI accessibility

Say why this is CHI rather than ASSETS. Name the access barrier on the first page. A related-work section that only cites vision or NLP papers is not enough.

## Skills

| Skill | What it does |
|---|---|
| [chi-access-topic-selection](skills/chi-access-topic-selection/) | Decide whether this venue is the right place, or name a better one. |
| [chi-access-workflow](skills/chi-access-workflow/) | Order the work from a frozen claim through submission, response, and the meeting. |
| [chi-access-writing-style](skills/chi-access-writing-style/) | Write for how this venue's reviewers actually read. |
| [chi-access-related-work](skills/chi-access-related-work/) | Place the paper against this venue and its sibling venues. |
| [chi-access-experiments](skills/chi-access-experiments/) | Choose the evidence this venue expects for the claim. |
| [chi-access-reproducibility](skills/chi-access-reproducibility/) | Record what someone else needs in order to rerun the result. |
| [chi-access-supplementary](skills/chi-access-supplementary/) | Split the main paper from the file reviewers may skip. |
| [chi-access-artifact](skills/chi-access-artifact/) | Prepare the anonymous review artifact and the public release. |
| [chi-access-submission](skills/chi-access-submission/) | Audit the files against the live call before upload. |
| [chi-access-review-process](skills/chi-access-review-process/) | Read the reviews in the order that can change the decision. |
| [chi-access-author-response](skills/chi-access-author-response/) | Answer the reviews inside this venue's response format. |
| [chi-access-camera-ready](skills/chi-access-camera-ready/) | Turn the accepted paper into the version of record. |
| [chi-access-oral](skills/chi-access-oral/) | Cut the paper into this venue's talk slot. |
| [chi-access-poster](skills/chi-access-poster/) | Lay out this venue's poster after the live board size is confirmed. |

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
cp -R packs/chi-access/skills/* ~/.claude/skills/

# Codex
mkdir -p ~/.agents/skills
cp -R packs/chi-access/skills/* ~/.agents/skills/

# Antigravity
mkdir -p ~/.gemini/config/skills
cp -R packs/chi-access/skills/* ~/.gemini/config/skills/
```

Each skill README repeats these three paths for that skill alone.

Typical requests:

- Decide whether this venue is the right place, or name a better one. → `chi-access-topic-selection`
- Order the work from a frozen claim through submission, response, and the meeting. → `chi-access-workflow`
- Write for how this venue's reviewers actually read. → `chi-access-writing-style`
- Place the paper against this venue and its sibling venues. → `chi-access-related-work`

## Pack structure

```
packs/chi-access/
├── README.md
├── .claude-plugin/plugin.json
└── skills/
    └── chi-access-<stage>/
        ├── SKILL.md
        ├── README.md
        └── references/sources.md
```

The plugin file names the pack for a later Claude Code package. It is not published to a marketplace yet.

## Fact discipline

- Open https://chi.acm.org/ before a submission.
- Length stored here: No separate page limit. Use the current CHI call.
- Response stored here: The same response window as CHI that year.
- Poster stored here: Use the current CHI poster track if the work is a poster.
- If the live page disagrees, the live page wins.

## Upstream, not included

- https://github.com/brycewang-stanford/Awesome-Journal-Skills
- https://github.com/SimonZeng7108/ccf-conference-skills
- https://github.com/KalarisLabs/research-agent-skills

## License

MIT. See the repository `LICENSE`.

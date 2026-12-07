---
name: icpc-supplementary
description: Use when deciding what goes in the ICPC paper versus supplementary upload or anonymous repository, given that appendices count against the page limit. Does not package code.
---

# ICPC supplementary

## There is no free appendix

For the research track the 10 pages of main text include all figures, tables and appendices, and the two further pages may contain only references. ERA says its 4 pages include appendices. So an appendix after the bibliography breaks the rule; there is nowhere in the PDF to put overflow.

## The two channels

The research call allows supplementary material to be uploaded on the submission site or linked anonymously from the paper, and asks authors to check it for double-anonymity. The pages read on 2026-12-07 state no size limit or file type for it, and do not say reviewers must open it.

## Split rule

A reviewer should be able to judge soundness from the PDF alone.

| Content | PDF | Supplement |
|---|---|---|
| Research questions, design, primary analysis | yes | |
| One representative task, shown | yes | |
| All tasks and snippets | | yes |
| Participant summary table | yes | |
| Per-participant data | | yes |
| Codebook: top level themes | yes | |
| Codebook: every code with examples | | yes |
| Prompt template | yes, short form | full set |
| Secondary models and sensitivity checks | one sentence of outcome | full tables |
| Screenshots of every tool view | one | rest |

## Pointers that survive review

Refer to files by name: "task set in `material/tasks.pdf`". "See our repository" sends a reviewer hunting. Keep a one-page index at the top level that maps each paper claim to a file.

## Anonymity of the channel

- Export code without version control history.
- Clean names from comments, licence headers, notebook outputs, spreadsheet author fields and PDF properties.
- Use a link that does not show an account name, and check it while signed out.
- Screen recordings of your tool must not show your username, bookmarks or lab name.

A scan to run on the export folder, with your own names substituted:

```bash
grep -rniE 'yourname|yourlab|youruniversity|/Users/|/home/' export/ | head -50
find export -name '.git' -o -name '.DS_Store' -o -name '*.pyc'
```

Empty output from both is the goal.

## RENE and tool

Neither is anonymous. RENE replication papers are expected to link all artifacts they build on and report. Tool papers must have publicly available source or binaries, so link the real project.

## Output

```text
[In PDF] <items needed to judge soundness>
[In supplement] <items>, index file: yes / no
[Appendix after references] none
[Anonymity scan] clean / hits: <list> / not applicable (RENE, tool)
```

## Reverify each cycle

- Page wording about appendices, and any new limit on supplements.

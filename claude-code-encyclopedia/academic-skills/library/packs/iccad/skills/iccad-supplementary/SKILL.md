---
name: iccad-supplementary
description: Use when ICCAD material does not fit eight pages: what the 2026 call allows, how to handle code links under double-blind review, and why nothing can be moved later. Does not add attachments.
---

# ICCAD supplementary

## No appendix is offered

The 2026 call fixes a regular paper at eight pages including abstract, figures and tables, with one page for references that does not count. The pages read describe no appendix, supplement upload or video for review. Assume the nine pages are everything a reviewer sees.

## Code links

The call encourages research papers with open-source software, to be made public with the camera-ready if accepted. For review it asks authors not to include a direct link to non-anonymised software, and to state the contribution in words. It mentions anonymous.4open.science as one way to blind a repository.

Safe wording, as an example:

> The implementation and run scripts will be released as open source with the final version.

Only write that if you can keep it: check licence terms of anything you build on and employer approval now.

## Before using an anonymised mirror

```bash
D=release_copy
[ -d "$D" ] || { echo "STOP: make a copy of the repository in $D first"; exit 1; }
PAT=${PAT:?set PAT to your names, lab, tool and server names, e.g. 'alice|exlab'}
grep -rniE "$PAT" "$D" | head -20 || echo "no hits for $PAT"
find "$D" -name .git -type d -print
grep -rnE '/home/[a-z0-9_]+|/Users/[A-Za-z0-9_]+' "$D" | head -10
```

Home directory paths in logs and Tcl scripts are the usual leak. A `.git` folder carries author names.

## Triage when over length

| Material | Choice |
|---|---|
| Proof of optimality or complexity | State result and key argument |
| All benchmark rows | Keep them; shrink columns before dropping designs |
| Algorithm listing and prose that repeats it | Keep one |
| Large layout images | One, with the difference marked |
| Tool settings | A compact table stays; it is evidence |

## Rebuttal attachments

The rebuttal page says the response form may technically accept files, but a revised paper is not expected and any attachment should only support the response. Do not treat it as a second submission.

## Later, longer versions

A journal extension can hold the full tables and proofs. Check the journal's rules on overlap with the conference paper before planning it.

## Do not shrink the layout

Squeezing font below 9 point, altering margins or column spacing risks summary rejection for not adhering to the rules. Cut words.

## Output

```text
[Length] <body pages>/8, references <pages>/1
[Code statement] words only / anonymised mirror
[Identity scan of mirror] clean / hits <n>
[Moved to later journal] <items>
```

## Reverify each cycle

- Any new supplement option, link rules and page limit.

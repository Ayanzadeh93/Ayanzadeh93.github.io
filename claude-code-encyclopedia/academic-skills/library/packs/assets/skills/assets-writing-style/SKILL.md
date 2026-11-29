---
name: assets-writing-style
description: Use when revising ASSETS prose. Puts the access barrier on the first page, names a specific group of people, and refuses cure language. Does not check PDF accessibility tags.
---

# ASSETS writing style

Use this on the words. The accessible-PDF audit belongs to `assets-submission`.

## What the first page has to do

Name the access barrier and who hits it. A reader who stops after the introduction should know both.

Use specific language. "Screen reader users who rely on NVDA 2024" is a claim. "The disabled" is not. Do not describe the work as curing, fixing, or inspiring people.

The contribution type belongs in the introduction: a system, a study, a method, or a social finding. A technical paper still starts from the barrier, not from the model architecture.

Quotes come from notes you have. Do not invent a participant.

ASSETS 2026 says most accepted technical papers are 7,500 to 10,000 words, and short papers 4,000 to 5,000. References do not count. Those are lengths of accepted papers, not a hard cap copied from a vision conference. Confirm the current call. https://assets26.sigaccess.org/technical_papers.html

## Failure table

| Finding | Result | Fix |
|---|---|---|
| The barrier appears only in the discussion | Reviewers do not know what the paper is | Move it to the first page |
| Cure, suffering, or inspiration as the frame | The paper is about the authors' feelings | Rewrite around what people could or could not do |
| A quote with no source in the notes | Fabricated evidence | Delete it |
| Related work that only cites vision or NLP papers | The access literature is missing | Use `assets-related-work` |

## Output

```text
[ASSETS writing] ready / revise
[Barrier on page one] <one line or missing>
[People named] <terms used>
[Cure or inspiration language] <list or none>
[Unsupported quotes] <list or none>
```

## Reverify each cycle

- The current word-count guidance for full and short papers.
- Any required section the year's template adds.
- Person-first or identity-first language the community in the paper actually uses. Do not impose a style they reject.

---
name: stacs-supplementary
description: Use when deciding what goes in a STACS appendix versus the 15-page body, how to include an anonymized full version, and how to attach data or code. Gives placement rules. Does not shorten proofs for you.
---

# STACS supplementary

## The rules that shape the appendix

From the 2027 call:

- The 15 pages exclude the title page, the references and a possible appendix.
- The appendix starts on a new page after the bibliography.
- Proofs omitted for space go into it, and PC members read it at their discretion.
- An anonymized full version as appendix is allowed and encouraged.

Call: https://events.gwdg.de/event/1460/page/476-submissions

The order of the file is therefore: title and abstract page, body, references, new page, appendix. Putting the appendix before the references is a format deviation, and the call warns that such submissions risk rejection without consideration of content.

## Body or appendix

| Item | Place |
|---|---|
| Statement of every main theorem | Body |
| The idea that makes the main proof work | Body |
| A representative case of a symmetric case analysis | Body, rest in appendix |
| Routine concentration or arithmetic calculations | Appendix |
| Reduction gadgets and why they are correct | Body picture and sketch; full check in appendix |
| Definitions needed to read the body | Body, never only the appendix |
| Related work | Body |
| Tables of computer-checked cases | Appendix or external supplement |

## The discretion test

Delete the appendix and reread the body. Can a competent reviewer believe each theorem is plausible and see where the difficulty was handled? If not, something moved out that should not have. A body that is only statements and pointers invites a reject for unverifiability even when every proof exists.

## Two ways to build the full version

**Appendix as continuation.** Each section of the appendix proves the deferred statements in body order. Short and easy to maintain.

**Appendix as complete paper.** The whole full version, restarted, with all proofs inline. Longer but self-contained; reviewers can switch to it. Make sure the two copies do not disagree: generate both from the same source files with a flag.

```latex
% in preamble
\newif\ifbody \bodytrue
% in a proof file
\ifbody \textit{Idea.} ... \else \begin{proof} ... \end{proof} \fi
```

Whichever you choose, restated theorems keep their numbers.

## Output

```text
[Order] title page / body / references / appendix on new page: ok or fix
[Body self-sufficient] yes/no (<theorem that fails the test>)
[Appendix type] continuation / full version
[Numbering] restatements match: yes/no
[External material] <none / link, anonymous>
```

## Reverify each cycle

- What is excluded from the page count.
- Appendix position rule and whether a supplement upload exists.

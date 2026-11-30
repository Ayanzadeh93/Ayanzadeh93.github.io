---
name: cikm-supplementary
description: Use when a CIKM paper passes ten pages or its references pass two. Explains what is inside the limit and how the disclosure section sits outside it. Does not rewrite experiments.
---

# CIKM supplementary

Use this at the end of drafting.

Call: https://cikm2026.diag.uniroma1.it/full-research-papers/

## The layout

```text
pages 1..10   everything: text, figures, tables, appendices
then          GenAI Usage Disclosure (not counted, right before the references)
then          references, at most 2 pages
```

Overlength papers are rejected without review. The short track: 4 pages with an appendix inside them, disclosure and references unlimited.

The policy says the disclosure comes at the end of the limited pages of main contents and appendix. So if you have an appendix, it comes before the disclosure, inside the ten. An appendix after the references does not exist in this layout.

Put only disclosure in the disclosure. Moving a methods paragraph there is visible.

## Three budgets to watch

| Budget | Limit | Typical overflow |
|---|---|---|
| Body | 10 | Datasets described three times |
| References | 2 | Survey-like introduction |
| Attention | one sitting | Four contributions of unequal worth |

## Moves

1. Join the dataset paragraphs of all experiments into one table: source, date, size, labels, licence, used in.
2. State each community's background in two sentences, with a pointer to the definitions box.
3. Combine quality and cost in one scatter plot, in place of two bar charts.
4. Show one prompt. Put the others in the repository.
5. Move derivations to three lines and a citation, or an appendix of a third of a page.
6. Cut the fourth contribution. Reviewers average.
7. Replace the conclusion that repeats the abstract with limits.

## The repository does not count and may not be read

Sharing data and code with reviewers is strongly encouraged. It must be anonymous. A claim cannot depend on it.

## Check for the hidden eleventh page

Double columns that end unevenly, a float pushed to a page alone, a disclosure that begins on page 10 and lets text continue after. Look at the page where the body ends: the last body line must be on page 10 or before.

## Output

```text
[CIKM space] body <n> of 10 incl. appendix · disclosure <lines> · references <n> of 2
[Order] body, appendix, GenAI Usage Disclosure, references
[Disclosure] only disclosure
[Cut] <items> · contributions kept <n>
[Repository] anonymous, not needed for any claim
```

## Reverify each cycle

- The order of parts, the limit, and the reference cap.

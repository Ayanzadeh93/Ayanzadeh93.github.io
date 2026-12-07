---
name: saner-writing-style
description: Use when writing SANER prose: making the extracted information and its use concrete, explaining analyses to non-specialists, and stating the evolution problem early. Does not format.
---

# SANER writing style

## First page contract

Within the first column the reader should learn: which existing software is the problem, what cannot be seen or changed today, and what your analysis recovers. A listing of eight lines with the troublesome construct highlighted beats three paragraphs on the growth of software.

## Say what the analysis keeps and loses

Reengineering readers ask about precision early. State the unit analysed, what is approximated and what is ignored, in plain words near the start of the approach.

| Property | Sentence to write |
|---|---|
| Language scope | "We handle the C89 subset plus the vendor's pragma extensions; inline assembly is skipped." |
| Soundness | "The call graph misses calls through reflection." |
| Granularity | "Changes are tracked per method, not per statement." |
| Input needs | "The system need not build; we parse files in isolation." |

The contents are invented examples of the kind of statement needed.

## Names and anonymity affect the prose

Where a project or tool name identifies you, the call asks for a different name, which you may say was changed for review. Choose a neutral, pronounceable name and use it from the abstract onward, so that restoring the real one later is one search and replace.

## Pipelines

Show your technique as a short pipeline figure with numbered stages, then use those numbers as subsection titles. For each stage give input, output and one example from the same system.

## Tables of systems

Reviewers of evolution work look for age and size. Include: language, lines, first and last commit studied, releases, and why the system was chosen. A system with eight months of history says little about evolution.

## Phrases to avoid and what to say

| Instead of | Write |
|---|---|
| "legacy systems are hard to maintain" | the specific obstacle in your system |
| "we leverage a powerful LLM" | which model does which step and what checks its output |
| "significant improvement" | the difference, its unit, and the test if you ran one |
| "developers can easily" | what the developer did and how long it took |

## Closing the loop

End the evaluation by returning to the opening listing: what does your analysis report on it? If the answer is nothing interesting, choose a different opening.

## Data Availability section

The research call asks that it follow the conclusions under that exact name. Draft it early and keep it to a few factual sentences.

## Page split

| Section | Pages |
|---|---|
| Introduction with listing | 1.25 |
| Background | 0.5 |
| Technique or study design | 2.75 |
| Evaluation | 3.25 |
| Discussion and threats | 1 |
| Related work | 0.9 |
| Conclusion and Data Availability | 0.35 |

## Output

```text
[Page one] system <>, hidden information <>, use <>
[Limits stated] language / soundness / granularity / inputs
[Names] anonymised consistently: yes / not needed
[Return to opening example] yes / no
```

## Reverify each cycle

- Formatting wording and the section name for data availability.

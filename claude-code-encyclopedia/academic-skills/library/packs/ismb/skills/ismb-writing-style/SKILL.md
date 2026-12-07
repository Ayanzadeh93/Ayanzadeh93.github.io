---
name: ismb-writing-style
description: Use when writing an ISMB Proceedings paper: the five-heading structured abstract, nine page budget, biological claims, and the ISCB limits on language model use. Does not check files.
---

# ISMB writing style

## The structured abstract is fixed

No more than 250 words, divided under these headings: Motivation, Results, Availability and Implementation, Contact, and Supplementary Information, the last only if there is some. The call fixes nothing else about section order or titles.

| Heading | What belongs | Common error |
|---|---|---|
| Motivation | The biological or computational gap | A textbook sentence about sequencing costs |
| Results | Method idea and the main measured finding | A list of experiments without outcomes |
| Availability and Implementation | Repository link, language, licence | "Code available on request" |
| Contact | Corresponding author's address | Left blank in a draft |
| Supplementary Information | What the separate file holds | Heading with no file |

Illustrative Results text with invented numbers: "We index minimisers per haplotype path and prune seeds that no path supports. On simulated and real long reads this halves mapping time at matched accuracy, and recovers 3% more reads in two highly variable loci."

## Nine pages including references

A workable split, offered as advice:

| Part | Pages |
|---|---|
| Title block, abstract, introduction | 1.5 |
| Methods | 2.5 |
| Results with figures | 3 |
| Discussion with limits | 0.75 |
| References | 1.25 |

Changing the template's font size or spacing is itself grounds for rejection, so the only lever is cutting.

## Write for the split audience

- Define each biological term once, in a clause, for the algorithm reader.
- Define each computational term once for the biologist.
- Open Results with the question, not with the dataset: "Does pruning unsupported seeds lose true alignments?"
- End each subsection with what it means biologically or practically.

## Claim strength

| Wording | Licensed by |
|---|---|
| "predicts" | Held-out evaluation that matches intended use |
| "is associated with" | Statistical analysis with correction and confounders |
| "regulates", "causes" | Perturbation evidence, not a model's attention weights |
| "clinically useful" | Prospective or at least independent cohort evidence |

Reviewers here catch the step from correlation to mechanism quickly.

## Figures and alt text

Alt text is required for every image in the paper. Write it as what a reader should learn: "Line plot: mapping time grows linearly with read count for both tools; ours has half the slope." Label axes with units, avoid red and green as the only distinction, and keep panel letters consistent with the text.

## Language models and authorship

The ISCB policy says papers and abstracts must be written by humans: using language models to draft sections is not acceptable. Acceptable uses include spelling and grammar correction, translation with the author responsible, finding inconsistencies, help with code and code documentation, and finding background that you then verify. Model output quoted as an example must be labelled and explained. Models cannot be authors.

Policy: https://www.iscb.org/about-iscb/policy-statements-bylaws-and-legal-documents/acceptable-use-of-large-language-models-policy

So an assistant using this skill should comment on your text and suggest what to fix, and should not draft sections for you.

## Output

```text
[Abstract] <words>/250, five headings yes/no
[Page budget] <per part>
[Overclaims] <phrase: needed evidence>
[Alt text] <n of n figures>
[LLM use] within policy yes/no
```

## Reverify each cycle

- Abstract headings and word cap, alt text rule, ISCB policy date (read as updated 3 April 2025).

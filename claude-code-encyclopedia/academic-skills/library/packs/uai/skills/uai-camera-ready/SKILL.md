---
name: uai-camera-ready
description: Use after UAI acceptance. Applies the 9-page final version, three required files, the accepted class option, and PMLR licence. Keeps title and authors as submitted. Does not add claims.
---

# UAI camera-ready

Use this from the decision. In 2026: decision 1 June, all deliverables 8 July.

Instructions: https://www.auai.org/uai2026/camera-ready_instructions

## Upload on OpenReview

1. Compiled PDF.
2. ZIP of the **LaTeX source** for that PDF.
3. Signed **PMLR licence agreement**: https://proceedings.mlr.press/pmlr-license-agreement.pdf
4. Optional: ZIP of supplementary material other than appendices. Links to code and video.

## Rules

| Rule | Detail |
|---|---|
| Content | Up to 9 pages. References may begin there. Then only references and appendices, unlimited |
| Appendices | Same file, after the references |
| Class | `\documentclass[accepted]{uai2026}`, which shows the authors. Use your year's |
| Tricks | No `\vspace`, `\small`, `\pagebreak`, no packages changing margins |
| Captions | Readable with the naked eye |
| Contributions, acknowledgements | Their environments at the end, outside the 9 pages |
| Title, authors, order | **As at the submission deadline. No change** |
| References | Replace arXiv by peer-reviewed versions where possible, consistent fields, capitals protected with braces |

Failure to comply: the paper is not included in the proceedings.

```bash
grep -nE 'documentclass' main.tex | grep -q '\[accepted\]' && echo "accepted option present" || echo "ADD [accepted]"
grep -RnE 'vspace|\\small\b|pagebreak|usepackage(\[[^]]*\])?\{[^}]*(geometry|fullpage)' --include='*.tex' . && echo "REMOVE"
grep -cE 'arXiv preprint|CoRR|abs/[0-9]{4}\.' *.bib
grep -nE 'title *= *\{[^}]*\b(Bayes|Markov|Gauss|Kalman|Monte|Gibbs|Dirichlet|Poisson|AI|MCMC)' *.bib | grep -vE '\{(Bayes|Markov|Gauss|Kalman|Monte|Gibbs|Dirichlet|Poisson|AI|MCMC)' | head
grep -nE 'begin\{(contributions|acknowledgements)\}' main.tex
```

The fourth line lists titles with names whose capital letter is not protected.

## Content

The meta-review may contain requested changes: do those first. Then the sentences that you promised in the discussion, word for word, since the thread becomes public beside the paper. The repaired statement, with its new assumption, in the claims table, the abstract, the introduction, and the appendix. The ninth page is for this.

Restate who did what in the contributions section, if you use it. Funding and thanks return.

## Dates and people

Registration: at least one author. Presentation in person or remote, as the conference decides: 2026 was in person with virtual elements.

## Output

```text
[UAI final] due <date> · content <n> of 9
[Files] PDF, source ZIP (compiles to it), licence signed
[Class] accepted, right year, no tricks
[Meta-review requests] <n of n> · [Promised sentences] <n of n>
[Title, authors, order] unchanged
[References] arXiv replaced <n>, capitals protected
[Code link] <x> · [Registered] <author>
```

## Reverify each cycle

- Files, class year, and the page allowance.

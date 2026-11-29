---
name: rss-supplementary
description: Use when an RSS paper points at a demo, a website, or an extra file. Keeps the falsifiable claim in the PDF. Does not let the supplement carry the only result.
---

# RSS supplementary

The PDF has to state the claim if the reviewer never opens the extra material. The author page says a demo paper may be shorter because the demo is the evidence. Shorter is not the same as empty. https://roboticsconference.org/information/authorinfo

## What stays in the paper

- The falsifiable sentence.
- What the reviewer would see in the demo.
- The result, even if the full logs are extra.

If the review is anonymous, the website and the video follow the same rule as the PDF. No lab name, no faces that identify the authors, no public repository URL unless the call allows it.

## Failure table

| Finding | Result | Fix |
|---|---|---|
| The only statement of the result is a URL | The PDF is not a paper | Move the sentence into the PDF |
| An anonymous-year link to a named lab | Identity leak | Remove it until camera-ready |
| A demo that does not match the claim | Reviewers will notice | Change the claim or the demo |
| Extra pages used to repeat the method | The length is not necessary | Cut them. RSS has no cap, and still objects to repetition |

## Output

```text
[RSS supplement] PDF states the claim: yes/no
[Demo] none / matches the claim / blocked
[Identity in the extra files] clean / hits / not anonymous this year
```

## Reverify each cycle

- What demo files the form accepts.
- The anonymity rule for links.
- https://roboticsconference.org/information/authorinfo

---
name: uai-poster
description: Use when making a UAI poster, which every accepted paper has. Applies A0 portrait and lays out the uncertain quantity, the assumptions, and the dial. Does not prepare spotlights.
---

# UAI poster

Use this for every accepted paper.

Rules, 2026: https://www.auai.org/uai2026/poster_instructions

## What is fixed

A0 portrait: 84.1 x 118.9 cm (33.1 x 46.8 inches). Means of hanging are provided. The page said nothing on fabric, paper, or printing services. Check your year.

## Wall, not page

Four bands, top to bottom, readable at four distances.

**1. The quantity (top quarter).** The uncertain thing as a large drawing and the decision that hangs on it. The title is the result in words: "Groupwise coverage is possible without splitting the data, if groups are fixed in advance." Put in yours.

**2. The bargain.** Two columns. *You give*: assumptions in words, with a green, amber, or red mark (and a letter, for those who do not see colours). *You get*: the guarantee in words, the rate, the cost. The formula below in smaller type.

**3. The dial.** A wide plot. Horizontal: violation of the red assumption. Vertical: coverage, error, or regret. Two rivals. The place of two real data sets marked on the axis, so that visitors see where life is.

**4. Foot.** Proof in a picture (which inequality, where), `play.py` link with a code, name, and a box: "Counterexamples welcome".

Leave out abstract, introduction, conclusion, references, and the table of eight data sets.

## People who come

*Theorist*: goes to the bargain, asks about tightness. Have the tight example on a sheet.
*Statistician*: asks about the older literature. Have the 1987 paper's relation ready.
*Practitioner*: asks "can I use it?" Start at the dial and ask where they think their problem is.
*Reviewer*, perhaps: be as candid as you were in the thread.

Bring a laptop with `play.py`. Let them set the parameters so that it fails. A method whose failure can be predicted by a visitor is a method they understand.

## Uncertainty on paper

Every number has its interval or n. If a band is drawn, the caption says of what. Do not use a rainbow for probability. Print labels inside the plot instead of a legend.

## Remote authors

If no author comes, ask the chairs who may hang it. A printed sheet with five questions and answers and a video call hour helps.

## Output

```text
[UAI poster] A0 portrait, checked against the year's page
[Bands] quantity, bargain (lights + letters), dial (life marked), foot
[Title] result in words
[Sheets] tight example, older work relation, five questions
[play.py] on laptop, visitors can break it
[Intervals] every number · [Presenter] <name>
```

## Reverify each cycle

- Size, orientation, sessions, and hanging.

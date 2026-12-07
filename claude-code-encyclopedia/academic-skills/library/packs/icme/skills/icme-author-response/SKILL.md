---
name: icme-author-response
description: Use when writing the one-page ICME rebuttal on the official template between 26 February and 4 March 2027, aimed at area chairs. Corrects facts without new contributions. Does not revise the paper.
---

# ICME author response

The rebuttal is limited to 1 page on the official ICME template. Other templates or longer files are not considered. It should clarify misunderstandings and fix factual errors, and should not introduce substantial new contributions or experimental results.

Instructions: https://2027.ieeeicme.org/authors/initial-author-instructions

## Shape

1. Three lines at top: what the paper claims, and the two disagreements that decide it.
2. One short block per decisive concern, with the reviewer number.
3. A compact list of minor fixes.

## Writing for an area chair

The expected reader is the area chair. Restate each concern in your own words before answering, so the block can be read alone.

> R2: gain may come from the larger backbone. Table 3, row 4 uses the baseline backbone and keeps 1.1 of the 1.4 dB.

## Do

- Cite table, figure, line.
- Give a number you already have from logged runs when it only supports a claim in the paper, and say what it is.
- Concede a true limit once and say what changes in the final text.

## Do not

- Add a new method or dataset result as a selling point.
- Reveal identity, including links.
- Argue about tone or reviewer competence.
- Shrink fonts or margins.

## Last check

```bash
command -v pdfinfo >/dev/null || { echo "STOP: install poppler"; exit 1; }
pdfinfo rebuttal.pdf | awk '/^Pages/{ if ($2>1) print "OVER 1 PAGE"; else print "1 page ok"}'
pdftotext rebuttal.pdf - | grep -nE 'https?://' && echo "REMOVE links"
```

## A one-page skeleton

```
Summary: claim in one line. Two questions decide: (A) ... (B) ...
A (R1, R3): answer, evidence location, edit promised.
B (R2): answer, evidence location, edit promised.
Details: R1.2 ... R2.3 ... R3.1 ...
```

## Two replies compared

Weak: "We respectfully disagree. Our method is clearly novel."

Better: "R3 cites X as doing the same. X aligns streams offline with the full utterance; Sec. 3.2 uses 200 ms of look-ahead, which is the setting of Table 4."

## When reviewers conflict

Say so neutrally and give the area chair the fact that settles it. That is help they can use.

## Output

```text
[Rebuttal] <pages>/1, official template
[Decisive points] <2>
[Promised edits] <list>
[New results] none / <what and why it is only clarification>
```

## Reverify each cycle

- Window, length, template, audience.

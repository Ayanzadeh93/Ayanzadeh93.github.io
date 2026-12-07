---
name: models-supplementary
description: Use when deciding what stays in the 10 MODELS pages and what goes to an anonymised repository or upload: full metamodels, rule sets, proofs, models, videos. Does not seek badges.
---

# MODELS supplementary

## No spare pages

Appendices count inside the 10 pages of main text, and the 2 extra pages take references only. A full metamodel, a complete rule set or a long proof therefore lives outside. The Foundations call mentions that data may be given to the program committee by uploading supplemental material or linking a repository, provided it does not identify the authors.

## Split by what the argument needs

| Material | Paper | Outside |
|---|---|---|
| Metamodel | The excerpt used | Complete, as source file and rendered diagram |
| Transformation | Two or three rules that show the idea | All rules |
| Proof | Theorem, assumptions, key case | Remaining cases or mechanised script |
| Evaluation models | Table of characteristics | The files |
| Tool | Architecture sketch, one interaction | Build, instructions, video |
| Study material | Task summary | Task sheets, answers, rating guide |

The test: could a sceptical reviewer accept the claim from the paper alone? A theorem whose only difficult case is outside has not been shown.

## Proof placement

Give the induction or simulation relation in the paper, and the one case where the construction could fail. Reviewers trust a proof sketch that names its hard case more than a sentence saying the proof is online.

## Video

A short silent or voiced walk through the editor helps a reader judge a graphical language. Strip window titles, user names and logos for the blind track, and host it where the uploader's account is not shown.

## Anonymous hosting

Pick a host that does not display your account, and keep the content frozen during review. Do not link your public tool website from a Foundations submission if it lists the team; describe the tool in the paper and provide an anonymous build.

## Pointers

Cite exact files from the paper: "rules in transform/state2class.atl". A reviewer who has to hunt will give up.

## Failure cases

- The metamodel in the package differs from the figure.
- The proof assumes determinism; the paper never says so.
- The anonymous build contacts an update server on your lab's domain.
- A file list shows a folder named after the conference you were previously rejected from.

## Before upload

Unpack the archive into an empty directory and walk the paper's pointers one by one, opening each file.

## Output

```text
[Inside] <>
[Outside] <> via upload / repository
[Pointers] <n> checked
[Blind] build, video, file names: clean
```

## Reverify each cycle

- Supplement mechanism and page counting.

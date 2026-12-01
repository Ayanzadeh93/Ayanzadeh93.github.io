---
name: hotos-related-work
description: Use when locating a HotOS position in older debates, crediting who said it before, and handling earlier public versions under another project name. Does not survey.
---

# HotOS related work

Use this as part of the argument rather than as a section.

Call: https://sigops.org/s/conferences/hotos/2027/cfp.html

## Someone said it in 1983

Every position about systems has an ancestor. Find it. Then the paper becomes better: *X argued this in 1983 and was right for the wrong reason*, or *wrong because memory was expensive, and it is not*. The committee contains people who were there.

Search in: earlier HotOS (all online), HotNets, Operating Systems Review, SOSP keynotes, the Multics and Plan 9 documents, USENIX login, books by practitioners, mailing lists of kernels. Ask someone who is retired.

| Earlier position | When | Premise then | Premise now | Outcome |
|---|---|---|---|---|

Five rows are enough. Outcome: adopted, abandoned, forgotten, rediscovered.

## Debate and not list

Two camps, not twenty citations. State each camp in the strongest form, cite its best paper, say which premise divides them, and where you stand. If you invent a third position, show why it is not merely the middle.

## What was tried

If a similar approach failed, why? Cost, deployment, timing, people, a wrong bet. "Previous work did not consider" is nearly always false. They considered it and stopped.

## Adjacent fields

The call mentions economics, social organization, biology. If you borrow from them, read a textbook chapter and cite it rather than a popular article. Have someone from that field read the paragraph.

## Your own public versions

arXiv papers, reports, talks, and posts are permitted. But the submission must use an **anonymized name for the project or system that differs from any used in such contexts**. Third person for own papers. Simultaneous submission elsewhere, or earlier publication, is not allowed.

```bash
N='PublicName|public-name'      # every public name, as a pattern
test "$N" != 'PublicName|public-name' || { echo "STOP: put the public names into N"; exit 1; }
grep -RnEi "$N" --include='*.tex' --include='*.bib' --include='*.svg' --include='*.csv' . && echo "LOOK: public name" || echo "no public name in the sources"
```

Images are not searched. Look at each.

## References

Unlimited in length and not in patience: forty at most. Each opened by a person. Old ones cited from the original, because secondary accounts of famous papers are usually wrong.

## Output

```text
[HotOS related] ancestor <x, year>, premise changed <x>
[Camps] <A best paper>, <B best paper>, dividing premise <x>
[Tried and stopped] <x, reason>
[Adjacent field read by] <who> / none
[Public name] replaced by <review name>, images checked
[References] <n>, opened <n>
```

## Reverify each cycle

- The sentence on names and prior versions.

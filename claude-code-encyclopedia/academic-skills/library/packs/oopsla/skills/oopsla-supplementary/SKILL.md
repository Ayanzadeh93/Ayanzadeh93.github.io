---
name: oopsla-supplementary
description: Use when splitting an OOPSLA paper between the 23 pages and material reviewers may skip. Keeps the body self-contained and the supplement anonymous. Does not raise the page cap.
---

# OOPSLA supplementary

Use this to decide what leaves the body.

Rule page: https://2027.splashcon.org/track/splashoopsla2027

OOPSLA 2027 snapshot: at most 23 pages in the template. Required statements, references, and supplementary material, appendices included, do not count. The paper has to be self-contained, and reviewers are under no obligation to read the rest.

## What must stay

The problem program, the idea, every rule a reader needs to follow the example, each theorem's statement and the reason it holds, the main table, the threats, and the closest related work.

## What may leave

Full proofs, the complete rule set, extra benchmarks, more examples, study materials, and prompts. Refer to each by section, and write the sentence in the body so that it is true without the reader turning the page.

## Anonymity covers the supplement

The call says supplementary material has to be anonymous. Check file names, code headers, licences, commit authors, notebook paths, and image metadata. For public code, cite it and replace the address with a phrase such as "link removed for double-blind review". If you think reviewers need the code during the response, ask the chairs first.

## After acceptance

The camera-ready does not carry appendices. They go to supplementary material or Zenodo. Do not plan on buying pages: the call says there is no such option. So an appendix the published paper depends on is a problem you have now, not in March.

## Failures

| Finding | Result | Fix |
|---|---|---|
| The key lemma's statement is only in the appendix | The body is not self-contained | Move the statement, leave the proof |
| A table cell explained only in the supplement | The reviewer may never see it | Put the explanation in the caption |
| A git history in the zip | Authors named | Export without it |
| Body text with references to "Appendix" after acceptance | Dead references in the published paper | Cite the Zenodo record |

```bash
# Run on the unpacked supplement. Hits need a look.
grep -rIlniE 'copyright|@author|/Users/|/home/|github\.com|gitlab\.com|acknowledg' . || true
find . -name .git -o -name .DS_Store -o -name '*.ipynb_checkpoints'
```

## Output

```text
[OOPSLA supplement] body self-contained: yes/no
[Moved in] <items> · [Moved out] <items>
[Identity hits] <list or none>
[Needs a home after acceptance] <items: Zenodo or ACM supplement>
```

## Reverify each cycle

- What the page cap excludes.
- Where appendices go at camera-ready.

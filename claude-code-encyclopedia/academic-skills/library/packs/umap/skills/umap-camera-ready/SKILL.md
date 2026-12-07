---
name: umap-camera-ready
description: Use when preparing an accepted UMAP paper for ACM: production platform, ORCID, open access charge check, registration, alt text and promised revisions. Does not submit or pay.
---

# UMAP camera-ready

## Dates and instructions

Camera-ready for long and short papers is 30 March 2027 on the call page and 2 April on the home page. Work to the earlier one. LBR, demo and industry camera-ready is 28 April; the doctoral consortium page gives 2 April.

Detailed instructions come after acceptance, may include preparing a video, and papers go through ACM's production platform where authors check PDF and HTML output.

## Before you can finish

- ORCID for each author.
- ACM rights step, as ACM sends it.
- Open access: all ACM publications are open access. If your institution is not in ACM Open, an article processing charge may apply to research papers such as long and short ones. The 2027 subsidised rates shown are 500 US dollars for ACM or SIG members and 750 for non-members. Waivers exist under ACM criteria and are described as rare.

Check the ACM Open participating institutions list early; the corresponding author's affiliation matters to the process ACM runs.

## Registration is a condition

One author must register at the full non-student member or non-member rate by the author early-bird date; one registration can cover several contributions by that person, which must be listed. Uncovered contributions are removed from the proceedings and program.

## The text

1. Remove review and anonymous options; add authors in the frozen order.
2. Restore acknowledgments and funding, which count inside the content limit unless the camera-ready instructions say otherwise.
3. Make the edits promised in the rebuttal.
4. Add alt text to figures and tables.
5. Replace anonymous links with permanent ones.
6. Use only packages on ACM's approved list so the production system accepts the source.

```latex
\documentclass[sigconf]{acmart}
\begin{figure}
  \includegraphics[width=\linewidth]{trust.pdf}
  \Description{Trust ratings rise across four sessions only in the editable-profile condition.}
  \caption{Trust by session.}
\end{figure}
```

The description text is an invented example of stating the finding.

## Publication date

The official date is when the proceedings appear in the ACM Digital Library, which may be up to two weeks before the conference. If a patent is possible, file before that.

## Last checks

```bash
command -v pdftotext >/dev/null 2>&1 || { echo "STOP: pdftotext not found"; exit 1; }
pdftotext camera.pdf - >/dev/null 2>&1 || { echo "STOP: camera.pdf unreadable"; exit 1; }
pdftotext camera.pdf - | grep -niE 'anonymous|anonymised|XXXXXXX|\?\?'
```

## Output

```text
[Camera-ready] due <date used>
[ORCID] <n/n> · [APC] covered / due <amount> / waiver
[Registration] <author>, <contributions listed>
[Alt text] <n/n figures>
```

## Reverify each cycle

- Dates, charges and production instructions.

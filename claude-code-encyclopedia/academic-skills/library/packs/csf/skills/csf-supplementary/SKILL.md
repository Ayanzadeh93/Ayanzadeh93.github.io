---
name: csf-supplementary
description: Use when deciding what goes into the 12 pages, the well-marked appendix, the anonymized tar ball or an external technical report for a CSF submission or revision. Does not write proofs.
---

# CSF supplementary

## Four places

| Place | Counts against limit | Must reviewers read it | Good for |
|---|---|---|---|
| Body | yes | yes | argument, definitions, main proof ideas |
| Appendix, clearly marked | no (regular submissions) | no | full proofs, long rules, extra cases |
| Supplementary tar ball | no | no | scripts, models, code |
| Anonymous report or repository linked | no | no | very long developments |

The FAQ says proofs and other textual supplements can go in clearly marked appendices, and other material in the supplementary field or an anonymous hosting service with a URL in the paper. If a reviewer worries that visiting a URL reveals them, the chairs can fetch it.

## Revisions are different

A major revision has 16 pages that hold everything, bibliography and appendix included, prepared like a camera-ready paper but still anonymous. Anything beyond goes into a technical report or supplement. So a regular submission with a ten-page appendix must be restructured, not just edited, when it comes back as a revision. Plan for that from the start: write the appendix so that it can move out as a standalone report.

## Test for the body

Give the 12 pages alone to a colleague. Ask them to state the theorem, name the assumption it depends on most, and explain why the obvious proof fails. Anything they cannot answer is in the wrong place.

## Appendix manners

- Start with a short map: which section proves what.
- Restate each theorem before proving it, with the same number.
- Do not introduce new definitions there that the body relies on.
- Do not add new results; unreviewed claims are a liability.

## Supplement for a resubmission

When a rejected paper returns within 11 months, the old reviews and the explanation go in as supplementary material. They are mandatory. Put them in a clearly named file, first in the archive listing, and check that your explanation does not name you.

## Archive check

```bash
A=supplement.tar.gz
[ -r "$A" ] || { echo "STOP: $A not readable"; exit 1; }
tar -tzf "$A" >/dev/null 2>&1 || { echo "STOP: not a gzip tar archive"; exit 1; }
tar -tzf "$A" | grep -E '(^|/)(\.git|\.DS_Store|__MACOSX|\._)' && echo "remove these"
tar -tvzf "$A" | awk '{print $3, $4}' | sort -u | head   # owner names stored in the archive
```

The last line matters: a tar file records user and group names. Rebuild with `--owner=0 --group=0 --numeric-owner` on GNU tar, or `--uid 0 --gid 0 --uname '' --gname ''` on the BSD tar that macOS ships.

## Output

```text
[Placement] body <items>, appendix <items>, tar <items>
[Body stands alone] yes / no
[Tar owner fields] neutral / identifying
```

## Reverify each cycle

- Appendix rule, revision page rule, supplement channel.

---
name: eurosp-related-work
description: Use when positioning a EuroS&P submission, declaring overlap with your other papers, handling anonymous self-citation and checking references. Does not search databases for you.
---

# EuroS&P related work

## Overlap must be declared

The submitter must clearly document any overlap with previously published or simultaneously submitted papers by any of the authors. Plagiarism of others or of oneself is grounds for rejection, and so is failing to point out and explain overlap. Simultaneous submission of the same or a substantially similar paper to a proceedings venue or journal means automatic rejection. Ask the chairs when unsure.

An overlap note in anonymous form:

"A concurrent submission [anonymised, copy to chairs] studies the same crawl for cookie lifetimes. This paper analyses consent interfaces; no figure, table or result is shared."

## Third person, and blinding only as a last resort

Cite your earlier work as someone else's. The call says to blind a reference only in the unusual case where third-person phrasing is infeasible. "Reference removed for review" attached to your main prior tool hurts the reviewer's ability to judge novelty.

## Compare on the axes security readers use

| Prior work | Adversary | Assumption it needs | Evaluated on | What it misses |
|---|---|---|---|---|

Fill it before writing prose. Two works with the same technique and different adversaries are different works; say which is weaker or stronger.

## Where to look

IEEE S&P, EuroS&P, USENIX Security, CCS, NDSS, PETS, CSF, ACSAC, RAID, SOUPS, and domain venues for the system under study. Include vendor advisories and vulnerability records where the paper concerns real flaws, and say if a blog or advisory predates your finding.

## Concurrent discoveries

Offensive results are often found twice. If you learn of one during review, note it for the rebuttal with dates: when you found it, when you disclosed. Keep those records now.

## For SoK

State the inclusion rule: venues, years, search terms, who screened, how many remained. A reader should be able to argue with the rule.

## Reference integrity

The EuroS&P call page read does not itself state a rule on fabricated references. It does require AI-generated content to be disclosed, and a made-up citation will damage any paper. Open every entry.

```bash
command -v pdftotext >/dev/null 2>&1 || { echo "STOP: pdftotext not installed"; exit 1; }
pdftotext paper.pdf /dev/null 2>/dev/null || { echo "STOP: cannot read paper.pdf"; exit 1; }
pdftotext paper.pdf - | grep -oE '(CVE-[0-9]{4}-[0-9]{4,}|https?://[^ )]+)' | sort -u
```

Check each vulnerability number against the public record and each link against what you claim it shows. Remember that a CVE you reported can identify you.

## Output

```text
[Overlap] none / documented: <note>
[Comparison table] <n> works, axes filled
[Self-cites] third person; blinded <n> with reason
[Links and CVEs] verified <n of n>
```

## Reverify each cycle

- Overlap and anonymity wording.

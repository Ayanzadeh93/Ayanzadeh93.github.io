---
name: issta-related-work
description: Use when comparing ISSTA work with tools by oracle, input, and guarantee, re-running them fairly, and verifying every reference, as confirmed fabrication means desk rejection. Does not design experiments.
---

# ISSTA related work

Use this for the section and for a safety check of the bibliography.

Call: https://conf.researchr.org/track/issta-2027/issta-2027-research-papers

## Compare on three axes

| Tool | Generates or inspects | Decides by (oracle) | Promises | Public? | Run here? |
|---|---|---|---|---|---|
| <fuzzer> | inputs by coverage | crash, sanitizer | nothing | yes | yes |
| <symbolic> | paths | assertion | complete to bound | yes | on subset |
| <static> | code | rule | over-approximates | yes | yes |
| <LLM tool> | tests | generated assertion | nothing | partly | yes, model of <date> |
| ours | | | | | |

Same first and second columns: rival, run it. Same first only: ablation of oracle. Same second only: ablation of generator. Different: one sentence.

## Fair use of other people's tools

Newest release plus the paper's version if results differ. Their recommended configuration, seeds, and budget. First reproduce **one** number of theirs. If it cannot be reproduced, write to them, state it neutrally, and say what you did. Record failures to build: they are data for readers, and unkind when presented as a score of zero.

## Where else

Compilers and PL (metamorphic relations, sanitizers), security (exploitability, fuzzing evaluation), systems (record and replay, crash consistency), databases (logic bugs), formal methods, machine learning (robustness, red teaming), human factors (debugging). The same idea returns: differential testing since the 1990s, delta debugging, invariants, mutation. Name the ancestor.

## Own work

Third person: "the prior work of XYZ". Include it. Same abstract idea as a paper of yours under review elsewhere? Must not overlap. The chairs may share lists of submissions with other conferences and use plagiarism software.

## Every reference opened

"Submissions will be checked for fabricated, hallucinated, or unverifiable references." Confirmed: desk rejection without review. Unverifiable is in the list too, thus a blog post that disappeared needs an archived address.

```bash
B=refs.bib; test -s "$B" || { echo "STOP: $B is missing or empty"; exit 1; }
python3 - "$B" <<'PY'
import re, sys, urllib.request, urllib.parse, json
for e in re.split(r'(?m)^@', open(sys.argv[1], encoding='utf-8', errors='replace').read())[1:]:
    key = re.match(r'\w+\s*\{\s*([^,\s]+)', e)
    if not key: continue
    f = lambda n: (re.search(r'(?is)\b%s\s*=\s*[{"](.+?)[}"]\s*(?:,|\n|$)' % n, e) or [None, ''])[1].replace('{', '').replace('}', '').strip()
    doi, title = re.sub(r'^https?://(dx\.)?doi\.org/', '', f('doi')), re.sub(r'\s+', ' ', f('title'))
    if not doi: print('NO DOI   ', key[1], '|', title[:70]); continue
    try:
        m = json.load(urllib.request.urlopen('https:' + '//api.crossref.org/works/' + urllib.parse.quote(doi), timeout=20))['message']
        got = (m.get('title') or [''])[0]
        a, b = (set(re.findall(r'[a-z0-9]{4,}', t.lower())) for t in (title, got))
        if a and len(a & b) / len(a) < 0.6: print('DIFFERENT', key[1], '|', title[:50], '|', got[:50])
    except Exception as x: print('CHECK    ', key[1], doi, type(x).__name__)
PY
```

It sends DOIs to a public registry. Prints nothing for entries that agree. Entries without DOI are for a person.

## Output

```text
[ISSTA related] rivals run <n>, one number of each reproduced <n>
[Ablations from axes] generator <x>, oracle <x>
[Could not build] <list, authors asked>
[Ancestor] <x>
[References] <n>, title agrees <n>, opened by hand <n>, archived web <n>
```

## Reverify each cycle

- The sentence on references and on sharing submission lists.

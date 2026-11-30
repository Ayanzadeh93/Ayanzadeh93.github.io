---
name: cikm-artifact
description: Use when sharing CIKM code, corpora, indexes, or knowledge with reviewers or after acceptance. The full paper call encourages sharing and describes no badges. Does not certify results.
---

# CIKM artifact

Use this for what others receive.

Call: https://cikm2026.diag.uniroma1.it/full-research-papers/

The 2026 full paper call strongly encourages authors to make data and code available to reviewers. It describes no artifact committee and no badges. The Resource track has its own call, for work whose contribution is the resource.

## For reviewers

Anonymous and small. A reviewer has ten minutes. Offer:

1. A page that says what is where, in twenty lines.
2. `verify`: from stored outputs to the paper's main table, in a minute, with no GPU and no keys.
3. `try`: one item through the pipeline, with cached model replies.
4. The rest, for those who wish.

Nothing in it should call an external service by default: it costs money, logs the reviewer's address, and breaks.

```bash
# offline check: run it with the network cut off
python3 -c "import socket; socket.socket.connect = lambda *a, **k: (_ for _ in ()).throw(OSError('network disabled')); import runpy; runpy.run_path('verify.py', run_name='__main__')"
grep -RInEi 'api[_-]?key|token *=|secret|password|Authorization:' . --include='*.py' --include='*.json' --include='*.yaml' --include='*.ipynb' | head
```

The first line blocks connections made from Python in that process only. Use a container without a network for certainty.

Identity: repository owner, commit names, notebook metadata, dataset cards, tracker links, bucket names, licence holder. Company data named neutrally.

## After acceptance

| Thing | Release as | Watch |
|---|---|---|
| Corpus | Ids with script, or files if allowed | Copyright of text |
| Index | Build script, plus the file if small | Engine version |
| Knowledge | Dump with date and ontology | Share-alike of the source |
| Labels | Raw and adjudicated | Consent, rater codes |
| Prompts and replies | Files, hash keys | Provider terms |
| Model | Weights or adapter, with card | Base model licence |
| Results | Per item | Nothing. Always release |

Deposit with a DOI. Say what will be maintained, by whom, until when.

## Resource track instead?

If readers would cite the paper for the data, send it there: documentation, licence, hosting, use, and limits are then the content, and you have a shorter talk in exchange. Do not send one work to both.

## Knowledge has owners

People described in a knowledge base can be harmed by a wrong fact. Provide a way to report and remove. Document known errors by type, from your labelled sample.

## Output

```text
[CIKM artifact] reviewers: page, verify <s>, try <s>, offline checked
[Anonymous] owner, commits, notebooks, buckets, licence
[Secrets] none found
[Release] corpus <x>, index <x>, knowledge <x>, labels <x>, replies <x>, results per item
[Licences] combined <x> · DOI <x>
[Better as resource paper] yes/no
[Correction route] <contact>
```

## Reverify each cycle

- Whether the full track adds an artifact process, and the Resource call.

---
name: wsdm-writing-style
description: Use when drafting WSDM prose and the ethical considerations section. Starts from one search or session and keeps claims tied to the data behind them. Does not set margins.
---

# WSDM writing style

Use this on the words.

Call: https://www.wsdm-conference.org/2027/cffp.html

## Begin with one trace

A query and its result list. A session of five clicks. A post and its replies. An agent's four page visits. Put it on page 1, shortened, annotated at the point where things go wrong, from a source you may publish. After it, one sentence on how common this is.

Then: what current systems assume that makes it happen; what you assume instead; how you test it; what it costs. Reviewers are asked about novelty, technical depth, elegance, practical or theoretical impact, and presentation. Elegance is unusual in such lists. A method with three losses and four modules should explain why fewer do not work.

## Sentences that need a qualifier

| Draft | Add |
|---|---|
| "users prefer" | Who, how asked, or is it a click? |
| "relevance" | Judged by whom, at which depth |
| "web-scale" | Documents, edges, queries per second |
| "state of the art" | On which collection, at which date, at which cost |
| "robust to noise" | The kind, and the level where it fails |
| "agents succeed" | Success defined by what check, over how many runs |
| "LLM-judged" | Model, prompt, agreement with people |
| "real-world deployment" | Traffic share, duration, guardrails |

## The ethics section

It goes before the references, outside the nine pages. The call asks for reflection on negative societal impact and gives examples: fairness, privacy, security, safety, misuse, and harm even when the technology works as intended. If there are impacts, discuss mitigation.

Write it for this method. A useful order:

1. Who is affected and did not choose to be: posters, people ranked, people in logs.
2. What happens when it works. A better ranking moves attention from someone.
3. What happens when it fails, and for whom more.
4. How someone would abuse it, concretely.
5. What you did: filter, aggregate, withhold, limit, test by group.
6. What you could not resolve.

"Our work poses no ethical concerns" is seldom true of logs, and reviewers notice.

## Anonymity in prose

Explicitly revealing authorship means rejection without review. Naming a company that supplied data, hosted an experiment, or deployed the system is explicitly acceptable, and reviewers are told it does not imply affiliation. So write "deployed at X", never "deployed at our company X".

## Generative tools

The call links the ACM authorship policy, recently updated for generative tools, and the ACM guide. Read both. Models used in the method are described in the method: name, version, date, prompts.

## Output

```text
[WSDM prose] <section>
[Opening trace] <query/session/post/agent>, publishable: yes/no
[Parts of the method justified] <n of n>
[Qualifiers added] <draft -> final>
[Ethics] affected, works, fails, abuse, done, unresolved: <present or missing>
[Company mentions] neutral: yes/no
```

## Reverify each cycle

- The ethics wording and the ACM policy linked from the call.

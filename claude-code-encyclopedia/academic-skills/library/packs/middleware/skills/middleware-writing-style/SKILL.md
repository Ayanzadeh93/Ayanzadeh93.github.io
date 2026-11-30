---
name: middleware-writing-style
description: Use when writing Middleware prose around an interface, its users, and its price, for each of the three types. Places AI and ethics text as required. Does not trim.
---

# Middleware writing style

Use this for sentences.

Call: https://middleware-conf.github.io/2027/call-for-papers/

## Two programs side by side

On page 1 show the same small program twice: without your layer and with it. Ten lines each. The removed lines are the motivation, and the remaining lines are the interface. Under them, the price in one sentence. Readers of this conference write such programs and will understand before the first paragraph.

For a system with no visible program (scheduler, proxy, runtime) show two traces or two deployment files.

## The contract

State what the layer promises and what it does not, in a box:

| | Promise |
|---|---|
| Delivery, ordering, consistency | Which, under which failures |
| Isolation and trust | Who can see what, what is assumed |
| Performance | What is guaranteed, what is best effort |
| Portability | Across what |
| Failure | What the program above sees |
| Not promised | List |

Reviewers measure evaluation against this box. Without it they invent one.

## By type

**Research.** Problem's significance, then the idea, then why earlier ones could not. The verb is "shows".

**Experimentation and deployment.** Alternatives, setting, results, **lessons**, each as a sentence someone could act on: "Retry budgets belong to the caller, since ..." with the figure that supports it. The verb is "we learned".

**Big ideas.** A claim that people will dispute, the strongest counterargument stated fairly, first evidence, and the questions that follow. Six pages. The verb is "suppose".

## Words

"Transparent": to whom, what leaks through. "Scalable": to what size, what limits. "Lightweight": bytes and microseconds. "Seamless": delete. "Fault-tolerant": which, how many, during what. "Serverless", "edge", "agent": define once.

## AI text

All uses are disclosed. Grammar and light polish: a brief note in the acknowledgements (which must not reveal identity in review). Generated or substantially rewritten content: a section **Generative AI Usage** after the main content and references, naming tools, parts, and how the output was validated. Outside the limit. Invented citations or results may lead to desk rejection and count as misconduct.

## Ethics

Required when the work raises ethical questions: people, user data, real vulnerabilities. A section **Ethical Considerations** which weighs risks and benefits and lists measures. After main body and references, outside the limit. Not required otherwise. LLM serving on user prompts, tracing of production users, and scanning of public endpoints do raise them.

## Output

```text
[Middleware prose] type <x>, section <x>
[Two programs] lines removed <n>, price stated
[Contract box] promises <n>, not promised <n>
[Lessons] <n>, each with figure / not this type
[Words fixed] <list>
[AI] note / section <tools, parts, validation> / none
[Ethics] required: yes/no, measures <n>
```

## Reverify each cycle

- Both policies were marked new in 2027.

---
name: umap-writing-style
description: Use when writing a UMAP paper readable by both AI and HCI reviewers: stating the user model plainly, naming who benefits, keeping claims about users within the evidence, and the ethics discussion. Does not format.
---

# UMAP writing style

## Put the person on page one

Open with someone doing something: a learner stuck on fractions whose system keeps offering easier items, a listener whose recommendations froze around one bad week. Then say what the system would need to know about them.

## State the user model as an object

Readers should find these in one place:

| Property | Example answer |
|---|---|
| What it represents | mastery of 24 skills |
| Built from | answer correctness and response time |
| Updated when | after every item |
| Visible to the user | yes, as editable bars |
| Used for | choosing the next item |
| Forgets | evidence decays, and the user can reset |

The entries are invented. If an item is "not applicable", say so.

## Claims about people need people

| Evidence | You may write | Avoid |
|---|---|---|
| offline log replay | predicts held-out choices better | users prefer it |
| simulated users | behaves this way under the simulator's assumptions | improves experience |
| short lab study | participants rated it higher in the session | changes behaviour |
| field deployment | usage changed over the period | the effect is permanent |

## Two reviewer dialects

An AI reviewer looks for a task definition, baselines and metrics. An HCI reviewer looks for a research question, a study design and what the numbers meant to participants. Give both: a formal statement of the inference task and one or two research questions about people.

## Page plan for a long paper

| Part | Content pages (a suggestion) |
|---|---|
| Introduction | 1 |
| Related work | 1.25 |
| Model and adaptation | 1.75 |
| Study or evaluation design | 1.25 |
| Results | 1.75 |
| Discussion, ethics, limits | 1 |

Remember that appendices and acknowledgments sit inside the 8, so there is no overflow area in the PDF. The call recommends linking supplementary material externally with an anonymised link.

## The ethics discussion

UMAP expects discussion of ethical considerations and impact where appropriate, and for human-subjects or personally identifiable data work, a statement naming the regulatory review and the form of approval, or explaining why none was required. Write it about your system: what could the inferred attribute be used for against the person, who is served worse, what can they switch off. A generic paragraph on privacy does not do that job. The program committee may reject work that perpetuates harmful stereotypes, uses unethical practice or uncritically presents outcomes that disadvantage minoritized communities.

## Accessibility as writing

Authors are strongly encouraged to add alt text to figures and tables and to follow ACM guidance on colour. Write alt text that states the finding, not "a bar chart".

## Output

```text
[Opening person] <one line>
[User model table] complete yes / no
[Claims beyond evidence] <sentence -> fix>
[Ethics statement] approval named yes / no, specific harms <list>
```

## Reverify each cycle

- Ethics and accessibility expectations.

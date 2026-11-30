---
name: cidr-artifact
description: Use when releasing a CIDR prototype, study data, or demo. The call has no artifact evaluation, so this keeps release honest about maturity. Does not harden software.
---

# CIDR artifact

Use this if others should be able to touch the idea. The CIDR 2027 call describes no artifact evaluation and no badges. Names are visible, so a public repository may be linked at submission.

Call: https://www.cidrdb.org/cidr2027/cfp.html

## Release the idea, not a product

For a vision the useful artifact is the piece which makes the point in five minutes. Candidates:

- a notebook that shows the query no system can express
- a 500-line prototype of the one unusual component
- the cost model as a spreadsheet with live inputs
- the dataset of judged issues, queries, or prices, with codebook
- the trace that has the crack in it
- the demo's recorded session

A complete system with build problems hides the idea.

## A label of maturity

First lines of the README:

```text
STATUS: research prototype, built in <n> weeks to support <paper>.
WORKS:  <three things, with the command that shows each>
HARD-CODED: <list>
NOT IMPLEMENTED: <list, including anything the paper describes as a proposal>
NOT SAFE FOR: your data
```

The gap between proposal and prototype is normal in this venue, and the label keeps it honest. Without it, a year later someone will benchmark the hard-coded part.

## Invite disagreement

Add a file `WRONG.md`: what result would refute the paper, and how to run it. Accept contributions to it. It is an unusual file, and it starts exactly the conversations the conference exists for.

## Data from companies

Incidents, query logs, costs: released by permission only, with customers removed, and relative values if absolute ones are restricted. Say who to ask.

## Keep it alive through January

The talk will send people to the repository the same hour. Check it from the hotel network the day before: links, containers, notebook versions. Freeze a tag for the conference, and deposit the tag in an archive with an identifier, so that the paper's link is still good when the lab's server is not.

## Licence

Permissive, unless the employer says otherwise. If it cannot be open, publish the cost model and the trace. They are usually freer than the code.

## Demo material

Video of the demo in an open format, its script, and the data used. With permission of everyone seen or heard.

## Output

```text
[CIDR artifact] piece <x>, minutes to the point <n>
[Maturity label] status, works, hard-coded, not implemented, not safe for
[WRONG.md] refutation test: <x>
[Permissions] company data <ok/relative/none>
[Tag] conference-<year>, identifier <x>
[Checked from outside] <date>
```

## Reverify each cycle

- Whether an artifact process appears. None was in the call.

---
name: fast-camera-ready
description: Use after FAST acceptance. Works with the shepherd, the USENIX final paper rules, consent forms, badges, and registration per paper. Does not extend results.
---

# FAST camera-ready

Use this from the decision. Final papers were due 28 July 2026 (spring) and 26 January 2027 (fall).

Presenter and author instructions: https://www.usenix.org/conference/fast27/instructions-presenters

## With the shepherd

Find the name in HotCRP and write the same day. Propose a list: requests from reviews, promises from the response, dates. Give a full draft at least ten days before the final date, with changes marked. Shepherds are busy in July and January too.

## USENIX final rules

- Up to 12 pages, or 6 for short papers, references excluded.
- Two columns, 10-point type on 12-point leading, 7 by 9 inch block, 0.33 inch between columns, US letter.
- **Page numbers suppressed.**
- Searchable text in the PDF.
- Title, authors with order and affiliations, and abstract in the PDF **equal** to HotCRP. Then tick the certification box, and again after any change.
- Every author signs the consent to publish form.
- Permission for all third-party material. USENIX warns that it will bill authors for infringement costs.
- Prefixes "Short Paper:" and "Deployed System:" are removed. They are not published.

```bash
F=final.pdf
pdfinfo "$F" | grep 'Page size' | grep -q '612 x 792' && echo letter || echo "NOT LETTER"
pdftotext -l 1 "$F" - | head -4 | grep -nE 'Short Paper:|Deployed System:' && echo "REMOVE PREFIX"
pdftotext "$F" - | grep -nEi 'anonymous|submission #|for review|reviewed under' || echo "no review text"
n=$(pdfinfo "$F" | awk '/^Pages/{print $2}'); for p in 1 2 "$n"; do pdftotext -f $p -l $p "$F" - | tail -3 | grep -nE '^ *[0-9]{1,3} *$' && echo "PAGE NUMBER on $p?"; done
```

The last line may catch a number that ends a table. Look.

## Badges and appendix

If artifact evaluation succeeded, add badges to page one and an Artifact Appendix of up to two pages. Decisions came on 28 July 2026, the day of the final paper, in spring, and 21 January 2027, five days before, in fall. Prepare a version with and one without.

## Embargo

Accepted papers become available to registered attendees before the event, and to all on the first day. Spring papers may be posted as pre-publication. If it must not appear earlier (patent, product), tell production by the final paper deadline.

## Registration

At least one author registers at full price and presents. **One full-price registration per paper**, also for an author with two. Student rate does not count. Hardship: ask the conference department. Visa letters: USENIX notes that applications take more than three months. A December acceptance and a February conference leave no slack. Start at submission if you can.

## Output

```text
[FAST final] due <date> · shepherd <name> approved <date>
[Requests] <n of n> · [Promises] <n of n>
[Format] letter, 10/12, no page numbers, searchable, prefix gone
[HotCRP] title, authors, abstract equal, certified
[Consent] <n of n authors> · [Permissions] <n of n>
[Badges] <list>, appendix <pages of 2>
[Registration] full price for this paper: <name> · visa <state>
[Embargo] none / until <date>, production told
```

## Reverify each cycle

- Dates, page rules, badge process, and registration policy.

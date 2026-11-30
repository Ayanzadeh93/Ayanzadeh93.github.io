---
name: conext-reproducibility
description: Use when recording CoNEXT runs so that a revision two months later can extend them. Covers captures, time, topology, and privacy. Does not assemble the badge artifact.
---

# CoNEXT reproducibility

Use this from the first packet. A one-shot revision asks for specific additions by a date, and you can only add to an experiment you can repeat.

Call: https://conferences.sigcomm.org/co-next/2027/#!/cfp

## Freeze the network, not only the code

Save with each experiment:

```bash
D=runs/$(date -u +%Y%m%dT%H%M%SZ); mkdir -p "$D"
git rev-parse HEAD > "$D/commit"; git diff > "$D/dirty.patch"
uname -a > "$D/kernel"; sysctl -a 2>/dev/null | grep -E '^net\.(ipv4|ipv6|core)' > "$D/sysctl"
for i in $(ls /sys/class/net); do
  { echo "== $i"; ethtool -i "$i"; ethtool -k "$i"; ethtool -c "$i"; ethtool -g "$i"; } >> "$D/nic" 2>/dev/null
done
tc -s qdisc show > "$D/qdisc"; ip -s link > "$D/links"
cp topo.* scenario.* "$D/" 2>/dev/null || true
```

This is for Linux hosts. For switches save the program, the compiler version, the table entries, and the port configuration. For simulators the release, every patch, and the seed.

## Time

Say how clocks were synchronized and the error you measured. One-way delay without that is decoration. Store times in UTC, with the zone of the users recorded apart if the hour of day matters.

## Captures

- Where: host, switch port, or tap. A host capture sees packets before segmentation offload and may see sizes that were never on the wire.
- Drops by the capture tool itself, logged.
- Snap length. Payload is a privacy decision, not a default.
- Filters written down.

Remove or transform addresses with a stated method, and remember that timing and size can identify people too. Keep the raw version only as long and as guarded as your ethics statement says.

## The figure file

One command per figure, reading raw results. Keep `figures.tsv`:

```text
figure | command | runs used | excluded runs and rule | commit | machine | minutes
```

Write exclusion rules before looking. "Runs with emulator CPU above 90%" is a rule. "Outliers" is not.

## A reference run

Choose one scenario and repeat it every week and before every deadline. Plot the result over time. If the line moves, find out why before adding any point next to an older one. In a revision show the reviewers that the reference did not move.

## What cannot be shared

Operator traces and user data often cannot. Offer a synthetic generator fitted to them, the fitted parameters, the analysis code, and what differs between real and synthetic in your main figure.

## Output

```text
[CoNEXT record] runs <n>, complete <n>
[Clock error] <value, method>
[Capture point] <place>, tool drops <n>
[Reference run] <dates>, drift <x>
[Figures regenerable] <n of n>
[Private] <data> -> <substitute>, deletion date <date>
```

## Reverify each cycle

- The reproducibility section, and the data policy of your institution.

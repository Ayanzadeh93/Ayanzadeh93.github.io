---
name: fpga-writing-style
description: Use when writing or revising FPGA prose. Gets the device, flow stage, and bottleneck on page 1 and makes every number say where it came from. Does not count pages.
---

# FPGA writing style

Use this on text and captions.

Call: https://www.isfpga.org/call-for-papers/

## Page 1 for hardware readers

They look for four facts before reading: which device, which flow, which stage the numbers come from, what limits the design. Give all four in the abstract or the first figure.

> On a mid-range Versal part, post-route with five seeds, our packer fits 11% more soft multipliers in the same area. The limit is carry-chain entry, not LUT count.

Invent nothing like it. Fill it from your reports. If you cannot fill it, the result is not ready.

The first figure should show the bottleneck: a floorplan with the congested region, a pipeline with the stall, a histogram of slack. A block diagram of your accelerator belongs on page 3.

## Numbers with provenance

| Word | Say also |
|---|---|
| Frequency | Post-route, worst corner, or achieved on the board |
| LUTs | Packed or mapped; with or without the shell |
| Power | Estimated by tool, rail measured, or wall |
| Throughput | Peak of the datapath, or measured with memory and host |
| Latency | One item, batch, from host call to result |
| Speedup | Against which device, process node, year, precision, and who tuned it |
| Utilization | Of the whole device or of the region |

Mixed stages are the most frequent problem. Post-synthesis area with post-route timing is not one design.

## Describing architecture

Name signals by what they mean. Give widths. Show a timing diagram for anything with handshakes. Say what happens on backpressure and on reset. For CAD, give pseudocode with complexity and the cost function in full. For a language, give a small program, its hardware, and the report.

## AI in the research

The call follows ACM's updated policy: AI used in the research (data, experiment design, code, analysis) is described in the methods section. Writing help no longer needs disclosure. RTL that a model generated is research code. Say which modules, which model, and how they were verified. Authors answer for all of it.

## Blind prose

Third person for earlier work. "Removed for blind review" is allowed when necessary, and the call warns that it may impede review, so use it last. Widely available open-source tools are cited without claiming ownership. Your board's nickname, cluster, and grant number are identity.

## Output

```text
[FPGA prose] <section>
[Page 1 facts] device, flow, stage, bottleneck: <have / missing>
[First figure shows the limit] yes/no
[Numbers without provenance] <list -> fix>
[AI in methods] described / none used
[Blind phrases] <list>
```

## Reverify each cycle

- AI paragraph and blind policy.

---
title: "An AI agent wrote its own chip-design tools from scratch and beat a leading commercial EDA flow"
date: 2026-12-23T00:00:00Z
author: Singularity Review
category: Research
section: news
summary: "In a December 2026 preprint from Nanjing University, an LLM agent called GPT-6.3-Astra wrote standalone C++ chip-placement and routing tools from scratch for seven RISC-V processors at 45 nm and 7 nm. Guided only by power, performance, area and verification feedback, its tools beat both OpenROAD and a leading commercial EDA flow on all five metrics with zero design-rule violations, and an eight-hour optimizer beat the ISPD 2026 human winner across all 12 benchmarks."
description: "A December 2026 study (arXiv:2612.35488) shows an LLM agent writing C++ physical-design tools from scratch that beat OpenROAD and a leading commercial EDA flow across 14 RISC-V chip pairs, plus a companion MetaEDA-Bench preprint."
seoDescription: "An LLM agent wrote C++ chip-design tools from scratch and beat OpenROAD and a leading commercial EDA flow on all five PPA metrics across 14 RISC-V designs."
hero: /images/articles/llm-agent-writes-chip-design-tools-from-scratch-beats-commercial-eda.jpg
heroAlt: "Infrared macro photograph of an exposed 7-nanometer silicon processor die showing dense rectangular logic blocks and symmetric routing channels"
heroCaption: "An infrared macro view of a 7-nanometer silicon processor die (CC0 via Wikimedia Commons). New research shows an AI agent can write its own placement and routing software from scratch rather than merely tuning legacy chip-design tools."
tags: ["AI agents", "Chip design", "EDA", "Recursive self-improvement", "Research", "Semiconductors"]
takeaways:
  - "Researchers at Nanjing University (arXiv:2612.35488, 21 December 2026) tested whether an LLM agent using GPT-6.3-Astra could write standalone C++ physical-design tools from scratch rather than tuning existing electronic design automation (EDA) software."
  - "Across seven RISC-V processors evaluated on both 45 nm (Nangate45) and 7 nm (ASAP7) nodes, the agent's from-scratch tools beat OpenROAD and a leading commercial EDA flow on all five power, performance and area (PPA) metrics with zero physical or electrical design-rule violations."
  - "The agent met setup timing on 12 of 14 chip-node pairs compared with 10 for the commercial flow and one for OpenROAD, and in eight hours built a timing optimizer that outperformed the ISPD 2026 human winner on all 12 contest benchmarks."
  - "When the agent refined a shared codebase and skill playbook across five public chips, it beat the commercial flow on unseen held-out designs with a 1.81x speedup on ariane136, and five open-weight models that failed from scratch were able to reuse that scaffold to produce clean layouts."
  - "A companion preprint released the same day (MetaEDA-Bench, arXiv:2612.35130) confirmed the broader shift: agents can jointly optimize circuits and their own design tools, though industrial sign-off on billion-transistor commercial chips remains untested."
sources:
  - title: "LLM Agents Can Beat Commercial EDA Tool from Scratch"
    publisher: "arXiv, Ming Chen, Chengrui Gao, Rong-Xi Tan, Peng Xie, Ke Xue, Chao Qian and colleagues, Nanjing University"
    url: https://arxiv.org/abs/2612.35488
    date: "Submitted 21 December 2026, checked 2026-12-23"
  - title: "LLM Agents Can Beat Commercial EDA Tool from Scratch (full HTML text)"
    publisher: "arXiv"
    url: https://arxiv.org/html/2612.35488
    date: "21 December 2026, checked 2026-12-23"
  - title: "MetaEDA-Bench: Can AI Agents Build the Tools That Design Chips?"
    publisher: "arXiv, Yi Ren, Zhihang Yuan, Chenhao Xue, Shenglu Hua, Yibo Lin, Guangyu Sun and colleagues"
    url: https://arxiv.org/abs/2612.35130
    date: "Submitted 21 December 2026, revised 22 December 2026, checked 2026-12-23"
  - title: "Chip Placement with Deep Reinforcement Learning"
    publisher: "arXiv, Azalia Mirhoseini, Anna Goldie, Mustafa Yazgan and colleagues, Google Brain"
    url: https://arxiv.org/abs/2004.10746
    date: "2020 (published in Nature 2021), checked 2026-12-23"
  - title: "The OpenROAD Project"
    publisher: "OpenROAD"
    url: https://openroad.org/
    date: "Checked 2026-12-23"
  - title: "Understanding the 'Recursive' in Recursive Self-Improvement: Lessons from Automated Kernel Optimization"
    publisher: "arXiv, Chenxu Zhang, Jianchao Tan, Jiayu Qin and colleagues"
    url: https://arxiv.org/abs/2612.33075
    date: "Submitted 20 December 2026, checked 2026-12-23"
faq:
  - q: "What did the AI agent actually build in the December 2026 EDA study?"
    a: "Instead of adjusting settings inside existing chip-design software, the agent (GPT-6.3-Astra inside a Codex harness) wrote standalone C++ placement and routing programs from scratch, guided only by independent power, performance, area and design-rule verification reports."
  - q: "How did the agent's tools compare against commercial EDA software?"
    a: "Across 14 RISC-V design-technology pairs (seven processors at 45 nm and 7 nm), the agent's tools outperformed both OpenROAD and an unnamed leading commercial flow on all five measured PPA metrics with zero physical DRC or electrical DRV violations, meeting setup timing on 12 of 14 pairs versus 10 for the commercial tool."
  - q: "Why did writing a tool from scratch beat wrapping OpenROAD with an AI agent?"
    a: "In a controlled ablation on the ariane136 chip, an agent controlling OpenROAD only edited Tcl scripts, took more than 30 minutes per full-chip routing run, and managed 11 evaluations. The compact from-scratch C++ tool ran incremental rip-up and reroute in seconds, completed 42 evaluations, and co-optimized placement and routing together."
  - q: "Can open-weight models repeat this result?"
    a: "Not from scratch yet. All five open-weight models tested in the study failed to produce legal routed layouts when starting from an empty workspace, but when given the C++ codebase and skill playbook accumulated by GPT-6.3-Astra, all five produced DRC-clean layouts on ariane136 and four beat the commercial flow on setup slack."
  - q: "Does this mean commercial EDA suites are obsolete today?"
    a: "No. The tested chips ranged from 24,002 to 162,607 standard cells (and up to 1.545 million cells in the ISPD 2026 contest), which is far smaller than flagship multi-billion-transistor commercial processors, and only one of eight 3D-stacked layouts met full timing constraints."
---

For decades, one of the most heavily defended moats in computing has been electronic design automation (EDA), the specialized industrial software that turns a digital circuit description into a manufacturable silicon chip. Physical design, the stage that decides where hundreds of thousands of logic cells sit and how copper wires connect them without violating manufacturing physics, has historically required decades of C++ engineering from companies like Synopsys and Cadence.

A preprint posted to arXiv on 21 December 2026 by Ming Chen, Chengrui Gao, Ke Xue, Chao Qian and colleagues at Nanjing University challenges that assumption directly. Instead of using AI to tune parameters inside an existing EDA suite, the researchers gave an LLM agent a blank sandbox and asked it to write its own C++ placement and routing engines from scratch.

Running GPT-6.3-Astra inside a Codex agent harness with no external EDA engines and only independent power, performance, area (PPA) and verification reports as feedback, the agent built standalone physical-design tools for seven RISC-V processors at both 45 nm and 7 nm nodes. Across all 14 design-technology pairs, its from-scratch tools beat both the open-source [OpenROAD](https://openroad.org/) suite and a leading commercial EDA flow on every measured PPA metric with zero physical or electrical violations.

This result matters well beyond semiconductor engineering. In our main guide to [what AGI is and how competing definitions measure it](/articles/what-is-agi-competing-definitions/), one recurring benchmark is whether an AI system can do real, end-to-end engineering work rather than pass isolated tests. Watching an agent write competitive industrial chip-design software from first principles is a concrete step in that direction, and it lands alongside a wider wave of December 2026 papers on self-improving software agents.

## What the researchers tested and what the numbers show

Earlier milestones in AI for chip design focused on narrow pieces of the pipeline. In 2020, Google Brain's [Chip Placement with Deep Reinforcement Learning](https://arxiv.org/abs/2004.10746) (later published in *Nature* in 2021) used reinforcement learning to place macro blocks while relying on commercial tools for the rest of the flow. More recent LLM workflows have mostly written scripts to steer OpenROAD or commercial suites.

Chen and colleagues took the harder route in [LLM Agents Can Beat Commercial EDA Tool from Scratch](https://arxiv.org/abs/2612.35488). They evaluated seven open-source RISC-V processors from OpenROAD-flow-scripts (`bp_fe`, `bp_be`, `swerv_wrapper`, `bp_multi`, `black_parrot`, `ariane133` and `ariane136`), ranging from 24,002 to 162,607 standard cells and 10 to 136 macros. Each processor was tested on a 45 nm planar process (Nangate45, 24-hour budget) and a predictive 7 nm FinFET process (ASAP7, 8-hour budget), inside a network-isolated container with 4 CPUs and 16 GiB of memory.

All flows started from identical initial floorplans and Yosys-synthesized gate-level netlists. After the synthesis budget expired, the researchers ran a separate design-rule violation (DRV) closure stage without external EDA tools to clean up any remaining capacitance or transition violations. Every layout was graded by the same independent verification and PPA referee.

| Benchmark or evaluation | OpenROAD baseline | Leading commercial EDA flow | GPT-6.3-Astra from-scratch C++ tools |
| --- | --- | --- | --- |
| 14 RISC-V pairs (45 nm and 7 nm): setup timing met | 1 of 14 pairs | 10 of 14 pairs | 12 of 14 pairs |
| 14 RISC-V pairs: all 5 PPA metrics beaten | Baseline | Baseline | Outperformed both baselines on all 14 pairs |
| Physical DRC and electrical DRV violations | Varied by run | Clean on passing runs | 0 DRC and 0 DRV across all 14 final layouts (Double CEC passed) |
| Worst setup violation on hardest chip (`bp_multi`) | Worse than commercial | 690 ps (45 nm), 172 ps (7 nm) | 254 ps (45 nm), 17 ps (7 nm) |
| ISPD 2026 post-placement timing contest (12 benchmarks, up to 1.545M cells) | OpenROAD RSZ baseline | Human winner published scores | Beat ISPD 2026 human winner on all 12 benchmarks in 8 hours |
| Face-to-face 3D IC stacking (8 layouts, 17-layer ASAP7) | Not applicable | 2D commercial baseline | All 8 verified, roughly 40% smaller per-die footprint; 5 beat 2D baseline on setup, power and wirelength |

*Source: Ming Chen et al., arXiv:2612.35488 (submitted 21 December 2026, checked 2026-12-23). Commercial vendor name is not disclosed in the preprint due to standard EDA licensing terms.*

Two details stand out in the full [HTML preprint](https://arxiv.org/html/2612.35488). First, at 45 nm, only the agent's tools met setup timing on the two largest processors, `black_parrot` and `ariane136`. Second, on the ISPD 2026 post-placement buffering and sizing contest, the agent was given 8 hours on 16 CPUs and access only to the eight public designs, then its single optimizer (`run.sh`) was evaluated unchanged across all 12 benchmarks, including four hidden designs with up to 1.545 million cells. It beat the human contest winner on all 12.

## Why starting from scratch beat wrapping an existing engine

At first glance, the result looks backwards. Why would a fresh C++ codebase written in hours beat an agent allowed to steer OpenROAD, a mature open-source EDA platform built over years?

The authors ran a direct ablation on `ariane136` comparing their from-scratch tool against `Agent+OpenROAD`. The from-scratch tool achieved 1.95x the setup-power hypervolume of `Agent+OpenROAD`, improving worst negative setup slack by 678 picoseconds and cutting total power by 4.7 milliwatts. Inspecting the logs revealed three structural bottlenecks in the legacy-wrapper approach:

1. **Reluctance to rewrite legacy C++**: Although the agent read OpenROAD's C++ placement and routing source code, it never modified or recompiled the core engine. It stayed at the surface, editing Tcl configuration scripts.
2. **Slow feedback loops**: Calling a heavyweight external binary took more than 30 minutes per full-chip detailed routing run, leaving time for only 11 PPA evaluations. The agent's compact C++ tool performed incremental rip-up and reroute of timing-critical nets in seconds, completing 42 full PPA evaluations in the same window.
3. **Cross-stage co-optimization**: Because placement and routing lived inside one small codebase the agent understood completely, it could pass fine-grained via-density maps from detailed routing back into a second global placement pass to relieve congestion, and orient 16 groups of data-cache SRAMs facing shared routing channels.

Traditional EDA tools split physical design into rigid stages partly because large human engineering teams need modular boundaries. An agent that owns the whole solver can break those boundaries on a per-chip basis.

## Continual refinement and transfer to open-weight models

A fair objection to from-scratch tool generation is cost and generality: building a bespoke solver for every single chip sounds slow if nothing carries over. Section 4.3 of the paper tests whether the agent can accumulate reusable engineering knowledge across chips, a setup the authors explicitly describe as recursive self-improvement in continual EDA tool development.

The agent processed five public 45 nm chips in sequence (`bp_fe`, `bp_be`, `black_parrot`, `ariane133`, `bp_multi`), spending 4 hours on each to evolve a shared C++ codebase and a written playbook of engineering skills. When tested on two unseen held-out processors (`swerv_wrapper` and `ariane136`), the accumulated scaffold beat the commercial flow on every PPA metric and delivered a 1.81x speedup on `ariane136`.

Even more striking was the transfer test to five open-weight models (including DeepSeek-V4.1-Flash-1214, MiniMax-M4, MiMo-V2.6-Pro, Hy4 and Kimi-K3.1-Pro), which matters because semiconductor companies often refuse to send proprietary chip netlists to external cloud APIs. Starting from scratch, all five open-weight models failed to produce a single legal routed layout across 10 runs. Once handed the evolved C++ codebase and skill playbook built by GPT-6.3-Astra, all five produced DRC-clean layouts on `ariane136`, and four outperformed the commercial flow on setup slack.

## A second paper the same day confirms the broader pattern

The Nanjing University paper did not arrive in isolation. On the exact same day, 21 December 2026 (revised 22 December), a separate team led by Yi Ren, Yibo Lin, Guangyu Sun and colleagues posted [MetaEDA-Bench: Can AI Agents Build the Tools That Design Chips?](https://arxiv.org/abs/2612.35130).

MetaEDA-Bench tests agents across 15 open-source circuits in 90 standalone tasks and 15 end-to-end tasks running from specification to layout. In their evaluation, tools written by GPT-6.3-Astra delivered accepted layouts for all 15 circuits, while DeepSeek-V4.1-Flash-1214 delivered accepted layouts for seven. Both agents even produced valid RV32IM layouts after failing to route a fixed implementation of the same specification, because writing their own tools let them co-optimize the circuit representation alongside the physical-design tool.

Together with a third December 2026 preprint on [automated AI accelerator kernel optimization (RSI-Kernel)](https://arxiv.org/abs/2612.33075), which also separates a target artifact from a learned search policy, these papers point to a consistent empirical trend. Frontier agents are beginning to build and refine the low-level engineering tools that produce faster hardware and software. We examine what this means for the broader debate over automated progress in our articles on [whether an AI can improve itself](/articles/can-an-ai-improve-itself-what-two-new-papers-show-about-recursive-self-improvement/) and our full explainer on [the intelligence explosion argument and new evidence](/articles/intelligence-explosion-explained-argument-objections-new-evidence/).

## What this study does and does not prove

As impressive as these numbers are, several caveats keep this firmly in the category of a major research milestone rather than an overnight replacement for commercial EDA:

- **Preprint status and unnamed commercial baseline**: Both arXiv:2612.35488 and arXiv:2612.35130 are unreviewed December 2026 preprints. Standard EDA vendor licenses prohibit publishing benchmark comparisons by name, so outside readers cannot independently verify the exact commercial tool version or tuning scripts used.
- **Chip scale and industrial sign-off**: The core 14-pair benchmark covers 24,000 to 163,000 standard cells (and up to 1.545 million cells in ISPD 2026). Modern flagship GPUs and smartphone SoCs contain orders of magnitude more gates, stricter multi-corner multi-mode sign-off rules, clock-domain crossings and foundry-specific lithography checks.
- **3D timing gap**: In the 3D stacking experiments, all eight layouts passed physical verification with a roughly 40 percent smaller per-die footprint, yet the authors note in their Future Work section that only one of the eight met its full timing constraints.
- **Cross-family transfer limits**: When open-weight models adapted the evolved scaffold to a chip from a different processor family (`swerv_wrapper`), results were mixed: MiniMax-M4 achieved a clean layout meeting timing, while Kimi-K3.1-Pro saw DRC violations and power rise.

Even with those boundaries clearly marked, the direction of travel is hard to miss. For years, skeptics argued that LLM agents could only remix boilerplate web code while deep systems software remained out of reach. When an agent writes a compact C++ chip-placement and routing engine from a blank directory, outscores a human contest winner in eight hours, and hands its playbook to smaller open-weight models, the boundary of what software agents can engineer has moved.

*Information in this article was checked on 23 December 2026 against the primary arXiv preprints cited above. Results are from unreviewed preprints and may be updated in subsequent revisions.*

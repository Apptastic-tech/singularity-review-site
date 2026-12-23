---
title: "Intelligence explosion explained: the argument, the objections and the new evidence"
date: 2026-12-23T00:00:00Z
author: Singularity Review
category: Research
section: featured
summary: "In 1965, mathematician I. J. Good argued that a machine clever enough to design better machines would trigger an 'intelligence explosion' that leaves human intellect far behind. Sixty years later, the debate between fast-takeoff theorists like Nick Bostrom and Eliezer Yudkowsky and skeptics like Francois Chollet is no longer pure philosophy. Four 2025-2026 papers on self-improving agents, accelerator kernels, scientific harnesses and chip-design tools show where the loop is starting to turn and where physical bottlenecks remain."
description: "Intelligence explosion explained: I. J. Good's 1965 thesis, Nick Bostrom's takeoff equation, Francois Chollet's objections, Eliezer Yudkowsky's reply and 2025-2026 empirical papers on recursive self-improvement."
seoDescription: "Intelligence explosion explained: understand I. J. Good's argument, Bostrom and Yudkowsky's takeoff models, Chollet's objections, and 2025-2026 recursive self-improvement papers."
hero: /images/articles/intelligence-explosion-explained-argument-objections-new-evidence.jpg
heroAlt: "An industrial white articulated robotic arm behind a glass partition tracing concentric curved grooves across a floor of fine sand"
heroCaption: "An articulated industrial robotic arm tracing iterative patterns in sand (Wikimedia Commons, CC BY-SA 4.0). The intelligence explosion debate asks whether an AI system refining its own tools and methods can turn steady iteration into runaway progress."
tags: ["Intelligence explosion", "Recursive self-improvement", "Superintelligence", "AGI", "AI philosophy", "Explainers"]
takeaways:
  - "The intelligence explosion thesis, introduced by I. J. Good in 1965, holds that once a machine can design better machines better than humans can, a recursive feedback loop could rapidly produce superintelligence."
  - "Nick Bostrom (2014) formalized takeoff speed as a ratio between optimization power applied to AI development and 'recalcitrance', or how hard the next unit of capability is to unlock."
  - "Skeptics like Francois Chollet (2017) argue that intelligence is tightly coupled to its environment and that real-world bottlenecks (data, compute, experiments and diminishing returns) make a sudden runaway explosion implausible."
  - "Eliezer Yudkowsky (2017) countered that software, algorithms and human-designed hardware are nowhere near physical limits, and that removing human research speed as the bottleneck could compress decades of progress."
  - "New 2025-2026 empirical papers (Darwin Godel Machine, RSI-Kernel, Recursive Autonomous Science and agent-written EDA chip tools) show genuine closed-loop self-improvement in code, kernels and harnesses, though full weight-and-hardware closure has not yet occurred."
sources:
  - title: "Quote Origin: The First Ultraintelligent Machine Is the Last Invention That Humanity Need Ever Make (citing I. J. Good, Advances in Computers, 1965)"
    publisher: "Quote Investigator (primary excerpt of I. J. Good, 1965)"
    url: https://quoteinvestigator.com/2022/01/04/ultraintelligent/
    date: "1965 original / checked 2026-12-23"
  - title: "Superintelligence: Paths, Dangers, Strategies"
    publisher: "Oxford University Press, Nick Bostrom"
    url: https://global.oup.com/academic/product/superintelligence-9780199678112
    date: "September 2014, checked 2026-12-23"
  - title: "The implausibility of intelligence explosion"
    publisher: "Medium, Francois Chollet"
    url: https://medium.com/@francois.chollet/the-impossibility-of-intelligence-explosion-5be4a9eda6ec
    date: "27 November 2017, checked 2026-12-23"
  - title: "A reply to Francois Chollet on intelligence explosion"
    publisher: "Machine Intelligence Research Institute (MIRI), Eliezer Yudkowsky"
    url: https://intelligence.org/2017/12/06/chollet/
    date: "6 December 2017, checked 2026-12-23"
  - title: "Darwin Godel Machine: Open-Ended Evolution of Self-Improving Agents"
    publisher: "arXiv, Jenny Zhang, Shengran Hu, Cong Lu, Robert Lange, Jeff Clune"
    url: https://arxiv.org/abs/2505.22954
    date: "Submitted 29 May 2025, revised 12 March 2026 (v3), checked 2026-12-23"
  - title: "Understanding the 'Recursive' in Recursive Self-Improvement: Lessons from Automated Kernel Optimization"
    publisher: "arXiv, Chenxu Zhang, Jianchao Tan, Jiayu Qin and colleagues"
    url: https://arxiv.org/abs/2612.33075
    date: "Submitted 20 December 2026, checked 2026-12-23"
  - title: "Recursive Autonomous Science through Self-Improving Agent Harnessing"
    publisher: "arXiv, Yibo Wen, Maojiang Su, Jiale Chen, Mohit Bansal, Han Liu and colleagues"
    url: https://arxiv.org/abs/2612.33746
    date: "Submitted 20 December 2026, checked 2026-12-23"
  - title: "LLM Agents Can Beat Commercial EDA Tool from Scratch"
    publisher: "arXiv, Ming Chen, Chengrui Gao, Ke Xue, Chao Qian and colleagues, Nanjing University"
    url: https://arxiv.org/abs/2612.35488
    date: "Submitted 21 December 2026, checked 2026-12-23"
faq:
  - q: "What is an intelligence explosion in AI?"
    a: "An intelligence explosion is a hypothesized positive feedback loop in which an AI system becomes capable of improving its own algorithms, code or hardware design faster and better than humans can, causing each stronger generation to produce an even stronger successor in a short span of time."
  - q: "Who coined the term intelligence explosion?"
    a: "British mathematician and statistician I. J. Good introduced the phrase in his 1965 paper 'Speculations Concerning the First Ultraintelligent Machine', published in Advances in Computers."
  - q: "What is the strongest objection to an intelligence explosion?"
    a: "Skeptics like Francois Chollet argue that intelligence cannot bootstrap infinitely in a vacuum: every gain runs into external bottlenecks including compute budgets, experimental feedback loops, energy limits and diminishing returns in hard optimization problems."
  - q: "Have researchers actually built a recursively self-improving AI?"
    a: "Partial, bounded loops now exist in research. Papers from 2025 and December 2026 (including Darwin Godel Machine, RSI-Kernel, Recursive Autonomous Science and agent-built chip-design tools) show agents improving their own codebases, search policies and experimental harnesses, though no system yet autonomously redesigns its own frontier foundation weights and hardware end to end."
  - q: "Does an intelligence explosion require a sudden overnight jump?"
    a: "No. Nick Bostrom and later forecasters distinguish fast takeoff (days or weeks), moderate takeoff (months or a few years) and slow takeoff (decades). Even a multi-year acceleration driven by automated AI research would transform science and the economy without resembling a sci-fi overnight singularity."
---

Few ideas in technology have caused more argument on thinner empirical ground than the intelligence explosion. For sixty years, the debate lived mostly inside thought experiments: one side sketching a sudden runaway feedback loop from human-level AI to godlike capability, the other dismissing it as science fiction detached from how engineering actually works.

In late 2026, that debate is finally colliding with real experiments. We still do not have a runaway machine, yet we now have published benchmarks measuring what happens when an AI agent edits its own code, distills its own search rules, rewrites its own scientific harness or builds its own chip-design software.

This explainer lays out the original 1965 argument, the formal case for and against rapid takeoff, and what the 2025-2026 research record actually shows. It pairs with our pillar guide to [what AGI is and how labs define it](/articles/what-is-agi-competing-definitions/), our explainer on [what superintelligence means across Bostrom and Legg](/articles/what-is-superintelligence-bostrom-legg-and-the-definitions-in-use/), and our earlier report on [whether an AI can improve itself](/articles/can-an-ai-improve-itself-what-two-new-papers-show-about-recursive-self-improvement/).

## I. J. Good's 1965 argument: the last invention

The phrase "intelligence explosion" was coined by the British mathematician and former Bletchley Park cryptographer Irving John Good in his 1965 essay "Speculations Concerning the First Ultraintelligent Machine", published in *Advances in Computers*. His central paragraph, preserved verbatim in [historical citation records](https://quoteinvestigator.com/2022/01/04/ultraintelligent/), states the entire chain of logic in three sentences:

> "Let an ultraintelligent machine be defined as a machine that can far surpass all the intellectual activities of any man however clever. Since the design of machines is one of these intellectual activities, an ultraintelligent machine could design even better machines; there would then unquestionably be an 'intelligence explosion,' and the intelligence of man would be left far behind. Thus the first ultraintelligent machine is the last invention that man need ever make, provided that the machine is docile enough to tell us how to keep it under control."

Good's syllogism is disarmingly simple. Human beings built airplanes, antibiotics and silicon chips, yet our biological brain hardware has barely changed in tens of thousands of years. Software is different. If an AI system becomes at least as good as human researchers at improving AI architectures, training recipes and software stacks, then every improvement in the system increases the quality of the researcher building the next version.

In control theory terms, Good was describing a positive feedback loop with gain greater than one. If generation 1 makes generation 2 twenty percent better at AI research, and generation 2 makes generation 3 thirty percent better in half the time, capability stops climbing linearly and curves sharply upward.

## Bostrom's takeoff equation: optimization power versus recalcitrance

In his 2014 Oxford University Press book [Superintelligence: Paths, Dangers, Strategies](https://global.oup.com/academic/product/superintelligence-9780199678112), Nick Bostrom turned Good's intuition into a simple conceptual relationship:

`Rate of capability gain = Optimization power / Recalcitrance`

Here, **optimization power** is the total research effort being pushed into improving the system (human scientists, plus eventually the AI system itself, plus compute). **Recalcitrance** is how stubbornly difficult it is to squeeze out the next unit of intelligence.

That simple fraction clarifies the entire takeoff debate. Everyone agrees that once AI systems help with AI research, optimization power rises. The disagreement is over what happens to recalcitrance:

- **Fast takeoff (days to months)**: If recalcitrance drops or stays flat once a system clears human-level research skill, because the remaining software inefficiencies are low-hanging fruit for a fast digital mind, then optimization power outruns recalcitrance and capability spikes sharply.
- **Moderate takeoff (months to a few years)**: Optimization power rises substantially, yet real-world delays such as training runs, chip manufacturing and verification tests pace the loop into a rapid but legible multi-year acceleration.
- **Slow takeoff (decades)**: Recalcitrance climbs just as fast as optimization power. Every extra step of intelligence costs exponentially more compute, data and physical experimentation, turning the curve into an S-curve rather than a vertical wall.

## The objections: Chollet and the case against runaway takeoff

The most widely cited technical critique from inside modern machine learning came from Keras creator Francois Chollet in his November 2017 essay [The implausibility of intelligence explosion](https://medium.com/@francois.chollet/the-impossibility-of-intelligence-explosion-5be4a9eda6ec). Chollet raised four linked objections that still anchor skepticism today:

1. **No intelligence in a vacuum**: Intelligence is not a single scalar fluid that can be pumped upward without reference to an environment. Even a brilliant mind cannot deduce the laws of molecular biology or semiconductor lithography purely by sitting in a dark room thinking; it must run experiments, wait for physical feedback and interact with a noisy world.
2. **External bottlenecks dominate**: Human civilization is already a massive self-improving intelligence system. We have millions of researchers, computers, libraries and automated tools, yet scientific progress has not gone vertical overnight. Real-world bottlenecks such as power, chip fabrication, wet-lab verification and data collection cap how fast any mind can learn.
3. **Diminishing returns and No Free Lunch**: Optimization problems get harder, not easier, near the frontier. Cutting an error rate from 50 percent to 10 percent is far easier than cutting it from 1 percent to 0.1 percent.
4. **System-level intelligence, not lone seed AIs**: Chollet argued that future AI progress will look like civilization upgrading its collective toolset gradually, not a solitary "seed AI" rewriting itself over a weekend.

Nine days later, Machine Intelligence Research Institute co-founder Eliezer Yudkowsky published [A reply to Francois Chollet on intelligence explosion](https://intelligence.org/2017/12/06/chollet/). Yudkowsky countered that comparing a software mind to slow human civilization misses the point: human scientists are bottlenecked by biological clock speed, decades of childhood education, low-bandwidth speech and the inability to inspect or edit their own neural weights. He also argued that even if physical reality sets ultimate limits, today's machine learning algorithms are nowhere near the thermodynamic or information-theoretic ceiling.

## What the 2025-2026 empirical evidence actually shows

For nearly a decade after the Chollet-Yudkowsky exchange, both sides had to argue mostly from analogy. Between May 2025 and December 2026, four concrete research papers moved the discussion onto measurable engineering benchmarks:

1. **Darwin Godel Machine (arXiv:2505.22954, May 2025, revised March 2026)**: Jenny Zhang, Shengran Hu, Cong Lu, Robert Lange and Jeff Clune built a self-improving coding agent that iteratively modifies its own Python codebase and keeps an open-ended archive of working variants verified on coding benchmarks. Unlike the purely theoretical Godel machine, which requires mathematical proofs that an edit is beneficial, Darwin Godel Machine uses empirical validation. Its self-modifications lifted performance on software-engineering tasks and transferred across underlying models.
2. **RSI-Kernel (arXiv:2612.33075, 20 December 2026)**: Chenxu Zhang, Jianchao Tan and colleagues tackled a classic objection to coding agents: they plateau in local optima when optimizing GPU and AI accelerator kernels. Their two-loop framework separates the target kernel from a learned conditional search policy. An inner loop refines the kernel using hardware mechanism evidence, while an outer loop distills reusable rules and initializes successor optimizers from parent policies. After an upfront policy-learning budget of roughly 16 million tokens, RSI-Kernel beat strong coding agents on QuantMatmul (+3.01 points over persistent Codex CLI), scaled to 500 versions on blockwise 4-bit matrix multiplication for a 2.42x to 2.60x geometric-mean speedup, cut plateau-escape cost by 6x, and accelerated real serving workloads on Kimi Delta Attention kernels by 1.41x to 1.53x.
3. **Recursive Autonomous Science (arXiv:2612.33746, 20 December 2026)**: Yibo Wen, Maojiang Su, Mohit Bansal, Han Liu and colleagues tested whether agents can improve their own scientific harnesses (prompts, skills and modeling code) under noisy, costly experimental feedback. On Autonomous Science Bench, closed-loop harness evolution raised GPT-5.6 Luna's resolution rate from 19 percent to 67 percent and Sonnet 5.5's from 19 percent to 86 percent, outperforming flat controls and matching or beating frontier agents at roughly one-thirtieth of the cost per run. Evolved procedures also lifted performance on an unseen biology campaign from zero to two of six passing runs without further recursion.
4. **From-scratch chip-design EDA tools (arXiv:2612.35488, 21 December 2026)**: As we detail in our news report on [an AI agent writing its own chip-design tools from scratch](/articles/llm-agent-writes-chip-design-tools-from-scratch-beats-commercial-eda/), Nanjing University researchers showed GPT-6.3-Astra continually refining a shared C++ physical-design codebase and skill playbook across five RISC-V chips, beating a leading commercial EDA flow on held-out designs with a 1.81x speedup and transferring that scaffold so five open-weight models could produce clean layouts.

## Four views of the intelligence explosion, side by side

| Perspective | Core claim | Primary engine of progress | Main bottleneck identified | Status against 2025-2026 evidence |
| --- | --- | --- | --- | --- |
| Classical fast takeoff (Good 1965, Yudkowsky 2017) | Self-improving AI rapidly surpasses human intelligence once research skill crosses threshold | Software and algorithmic self-rewriting faster than biological cognition | Initial architecture design; alignment before takeoff | Unproven at frontier weight/architecture level; no runaway event yet |
| Ratio model (Bostrom 2014) | Takeoff speed depends on optimization power divided by recalcitrance | Compute + automated AI research across speed, collective and quality forms | Recalcitrance of next capability step; hardware and verification latency | Best fits current landscape as a framework for measuring slope |
| Environmental skepticism (Chollet 2017) | Sudden lone-agent explosion is implausible; progress stays civilization-scale | Broad human-tool ecosystems, real-world experiments and data | Physical feedback loops, compute, energy and diminishing returns | Partially validated (compute/verification costs matter), yet challenged by rapid harness and kernel gains |
| Empirical RSI research (2025-2026 papers) | Bounded recursive loops already work in codebases, kernels, harnesses and EDA tools | Decoupling target artifact from learned search policies and skill playbooks | Underlying foundation model weights remain frozen; industrial scale still untested | Demonstrated on coding, GPU kernels, science benches and RISC-V chip layouts |

*Table compiled by Singularity Review on 23 December 2026 from the primary papers listed above.*

## Where the loop is open, and where it is still closed

Reading the 2025-2026 papers carefully reveals a crucial distinction that hype on both sides misses.

In every one of these new studies, the **outer loop is real**: an agent inspects its own failures, rewrites its own code or search policy, and becomes demonstrably better at solving the *next* optimization problem faster and cheaper. That directly refutes the claim that AI systems can never improve their own problem-solving procedures.

At the same time, the **deepest loop is still mostly open**. None of these systems is autonomously designing a brand-new frontier foundation model architecture, securing gigawatts of power, running a multi-month pretraining cluster and fabricating the next generation of silicon wafers end to end without human engineers. In RSI-Kernel, policy learning still costs roughly 16 million tokens upfront. In the EDA study, the chips are 24,000 to 163,000 standard cells, not billion-transistor frontier accelerators. The feedback loop has started turning in software scaffolds, kernels and engineering tools, while hardware fabrication and frontier pretraining remain paced by physical reality.

## Editor's view

This section states the editor's opinion, not an established scientific consensus.

Looking across the theoretical arguments and the December 2026 experimental record, I do not see a scaling bottleneck or a hard wall stopping AI capabilities from rising. Every time skeptics draw a line around what agents supposedly cannot do, whether optimizing low-level GPU kernels, evolving scientific harnesses or writing C++ chip-design engines from scratch, a fresh preprint steps across that line within months.

That does not mean we should expect a Hollywood-style overnight intelligence explosion next Tuesday. What the evidence actually points to is something quieter and arguably more consequential: a steady tightening of the research loop. As agents get better at writing faster kernels, designing tighter chip layouts and refining their own experimental workflows, the time and cost between successive AI generations shrink. Whether you call a multi-year compounding speedup a moderate intelligence explosion or simply automated R&D at scale, the practical outcome is the same: capabilities keep rising, and the tools doing the research are increasingly the AI systems themselves.

*Information in this explainer was checked on 23 December 2026 against the primary papers and publications cited above.*

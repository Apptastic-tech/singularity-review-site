---
title: "Scientists created 22 virtual universes to test AI's scientific abilities"
date: 2026-12-27T00:00:00Z
author: Singularity Review
category: Research
section: news
summary: "Researchers built DiscoverPhysics, a benchmark of 22 simulated worlds whose physics deliberately differs from our own, and asked AI agents to discover the hidden laws by designing experiments. The strongest agent passed 72.7 percent of the worlds across five attempts, but the models consistently struggled where hidden structure, such as unseen particles or extra dimensions, had to be uncovered."
description: "DiscoverPhysics puts AI agents inside 22 simulated worlds with unfamiliar physics and asks them to find the laws by experimenting. What the benchmark measures, how the leading models scored, and where even the strongest agents failed."
seoDescription: "DiscoverPhysics: 22 virtual universes test whether AI agents can discover unfamiliar laws of physics by experiment. Results, failure modes and limits, explained."
hero: /images/articles/scientists-created-22-virtual-universes-to-test-ais-scientific-abilities.jpg
heroAlt: "Aerial view of the large circular ring of the Fermi National Accelerator Laboratory in Illinois, surrounded by fields, roads and small buildings"
heroCaption: "The ring of the Fermi National Accelerator Laboratory near Chicago, a machine built to probe the laws of physics through experiments (Marek Slusarczyk, CC BY 3.0 via Wikimedia Commons). DiscoverPhysics asks AI agents to act like experimentalists, but inside simulated worlds with unfamiliar laws."
tags: ["DiscoverPhysics", "AI for science", "Benchmarks", "Physics", "AI agents", "Scientific discovery"]
takeaways:
  - "DiscoverPhysics is an interactive benchmark in which an AI agent explores a simulated world whose physics deliberately deviates from our own, proposes experiments, observes trajectory data, and submits both a written explanation and a Python implementation of the law it inferred."
  - "The benchmark has 22 worlds, including screened and fractional-power gravity, hidden dark-matter-like particles, non-coordinate-free physics and time-varying interactions."
  - "A world counts as passed only if the agent's predicted trajectories are accurate, with normalised error below 0.1, and its explanation scores at least 0.9 from a language-model judge using an expert-written rubric."
  - "In the paper's results table, Claude Fable 5 had the highest pass rates, at 57.5 percent on a single attempt and 72.7 percent across five attempts. Claude Opus 4.7 reached 50.0 percent, GPT-5.5 36.4 percent and GLM-5.2 27.3 percent across five attempts."
  - "The authors say the strongest agent consistently fails on worlds where latent structure must be uncovered, that good predictive accuracy does not guarantee a good explanation, and that failures are caused primarily by insufficient experimentation."
sources:
  - title: "DiscoverPhysics: Benchmarking LLMs for Out-of-the-Box Scientific Thinking"
    publisher: "arXiv, Matt L. Wiemann, Lindsay M. Smith, Peter Melchior, Siddharth Mishra-Sharma, Andrew Gordon Wilson, Pavel Izmailov and Carolina Cuesta-Lazaro"
    url: https://arxiv.org/abs/2605.26087
    date: "Version 3, 10 December 2026, Checked 27 December 2026"
  - title: "Scientists Created 22 Virtual Universes To Test AI's Scientific Abilities"
    publisher: "SciTechDaily, by the Simons Foundation"
    url: https://scitechdaily.com/scientists-created-22-virtual-universes-to-test-ais-scientific-abilities/
    date: "26 December 2026, Checked 27 December 2026"
faq:
  - q: "What is DiscoverPhysics?"
    a: "DiscoverPhysics is an interactive benchmark that asks an AI agent to discover the laws of motion of a simulated world whose physics deliberately deviates from our own. The agent proposes experiments, observes raw trajectory data, and submits a natural-language explanation of the world's physics together with a Python implementation of the inferred law."
  - q: "How many virtual worlds does DiscoverPhysics use?"
    a: "The paper describes 22 worlds, governed by features such as screened and fractional-power gravity, multi-species couplings, hidden dark-matter-like particles, non-coordinate-free physics and time-varying interactions."
  - q: "Which AI model did best on DiscoverPhysics?"
    a: "In the results table of version 3 of the paper, Claude Fable 5 performed best, with a pass rate of 57.5 percent on one attempt and 72.7 percent across five attempts. Claude Opus 4.7 reached 50.0 percent and GPT-5.5 reached 36.4 percent across five attempts."
  - q: "Where do AI agents fail on DiscoverPhysics?"
    a: "The authors say the strongest agents consistently fail on worlds that require uncovering latent structure, such as hidden particle species or extra dimensions, and that failure is caused primarily by insufficient experimentation."
  - q: "Does predicting the data well mean an AI understands the physics?"
    a: "Not necessarily. The authors show that predictive accuracy and conceptual understanding can come apart: the model achieving the lowest trajectory error is not the one with the highest explanation score."
---

Can an AI system work out the laws of a universe it has never seen, the way a scientist would? A team of researchers has built a test designed to find out. Instead of asking AI models questions about the physics we already know, they created 22 simulated worlds with unfamiliar laws and asked AI agents to discover those laws by running experiments.

The benchmark, called DiscoverPhysics, is described in a paper titled "DiscoverPhysics: Benchmarking LLMs for Out-of-the-Box Scientific Thinking", posted on arXiv. On 26 December 2026, SciTechDaily published an account of the work by the Simons Foundation under the headline "Scientists Created 22 Virtual Universes To Test AI's Scientific Abilities".

## Why the researchers built new universes

The paper starts from a problem with existing tests. It says frontier large language models, the AI systems behind today's chatbots, now perform strongly across a wide range of physics evaluations, but that it is hard to disentangle genuine reasoning from recall of established science. A model that has read countless textbooks may answer a physics question from memory rather than by working it out.

Scientific discovery needs more than knowledge. The authors list generating hypotheses, designing experiments, updating beliefs based on noisy observations, and sometimes giving up preconceived notions entirely. They argue that recent interactive physics benchmarks typically present canonical laws with shifted parameters and a known set of relevant variables, leaving the conceptual part of discovery largely unprobed.

Carolina Cuesta-Lazaro of the Simons Foundation's Flatiron Institute, who co-led the project with Pavel Izmailov of New York University, told SciTechDaily: "In physics, we don't know the underlying truth; it's one of the problems in natural sciences. We wanted to reproduce something like the full scientific process."

## How the test works

In DiscoverPhysics, an agent is placed in a world generated on demand by a simulator that calculates how particles move. The agent is given an initial set of particle trajectories. It can then propose experiments by placing test particles and choosing when to measure them, observe the resulting data, and refine its hypothesis.

Each experiment works in a simple loop. The agent submits a list of test particles, each with a starting position, starting velocity, charge and a list of measurement times. The simulator moves these particles under the world's hidden law and returns their positions and velocities at each requested time. The agent has a fixed budget of rounds, and at the end it must commit to a final answer.

The worlds are deliberately strange. The paper lists examples such as short-range exponentially screened forces, fractional Laplacians, hidden particle species, physics that depends on position in a way that ordinary laws do not, time-varying couplings and extra dimensions.

At the end, the agent submits two things: a written explanation of the world's physics, and a Python implementation of the law it inferred.

## How answers are scored

The researchers score submissions along two axes:

- Predictive accuracy, measured by the error between the agent's predicted trajectories and the true trajectories of held-out particles.
- Explanation quality, measured by a language-model judge that follows an expert-written rubric assessing conceptual understanding of each world.

A world counts as passed only if both are good enough. The paper says a world is considered a pass if the normalised trajectory error is below 0.1, meaning 10 percent error, and the explanation score is at least 0.9.

This dual scoring matters because a formula can fit data without capturing the idea behind it. The authors point to the history of science, where empirical models sometimes fitted observations long before the underlying principle was identified.

## What the results show

The abstract of the paper says that across thirteen frontier models, the strongest agent passes 73 percent of the worlds but consistently fails on those where latent structure must be uncovered. It also says open-source models lag substantially behind commercial models, both in designing informative experiments and in extracting conclusions from the data.

The results table in version 3 of the paper gives more detail. The figures below are the expected percentage of worlds passed on a single attempt and across five attempts.

### Leading commercial models

- Claude Fable 5: 57.5 percent on one attempt, 72.7 percent across five attempts.
- Claude Opus 4.7: 26.4 percent on one attempt, 50.0 percent across five attempts.
- GPT-5.5: 21.7 percent on one attempt, 36.4 percent across five attempts.

### Leading open model

- GLM-5.2: 16.5 percent on one attempt, 27.3 percent across five attempts.

### Other models

Several other models scored much lower. Claude Sonnet 4.6 reached 9.1 percent across five attempts, and Claude Haiku 4.5, gpt-oss-120b, gpt-oss-20b and Llama-3.3-70B recorded 0.0 percent across five attempts in the table.

The paper's list of contributions says the strongest agents pass only about half of the worlds. Read alongside the table, the higher figure of about 73 percent in the abstract corresponds to the best result across five attempts, while a single attempt by the best model passed 57.5 percent.

## Where the agents struggled

The hardest worlds share a feature: something important is hidden. The authors say the strongest agents consistently fail on worlds that require uncovering latent structure, such as hidden particle species or extra dimensions. SciTechDaily reports that performance declined considerably when models were confronted with an expanding universe, invisible matter or additional dimensions, despite extensive scientific literature describing these concepts.

The authors also found that failure is caused primarily by insufficient experimentation. In one example they describe, an agent did not probe enough measurement times to find a force law that changes over time.

### Different habits among strong models

The paper describes differences between strong commercial models. It says GPT-5.5 achieves one of the lowest trajectory errors, usually without achieving the highest explanation scores, and improves its explanation score less through multiple experiment rounds than Claude Opus 4.7. The authors interpret this as a tendency to lock in a candidate law early and refine its parameters rather than revise its conceptual picture, fitting the data well without necessarily understanding it.

They also compared guided experiments, chosen by the model, with random experiments. Claude Opus 4.7 and GPT-5.5 outperformed their own randomised baselines, and the authors say this widening gap indicates that the benchmark rewards genuine long-horizon reasoning over an experimental history. Open-source models showed little difference between guided and random experiments.

SciTechDaily quotes Izmailov, described there as an assistant professor at NYU and a researcher at Anthropic, saying that lower-performing systems "tended to have confirmation bias" and that "even if the evidence contradicts it, they stick with it." Matt Wiemann, one of the lead authors, said more successful models "would determine what data they needed to try and refute their hypotheses", and would adjust if the data did refute them.

## Limits of the benchmark

The authors are clear about the limits of their test. They say the worlds, while non-canonical, are deliberately curated rather than genuinely novel: the physics is unusual but designed by the researchers. The systems are small in scale, with few particles, no instrumental systematics, and no observational realism beyond a small amount of Gaussian noise. The set of worlds is also modest in size.

They also note that the pass thresholds, 10 percent normalised error and an explanation score of 0.9, are somewhat arbitrary, and say they mitigate this by also reporting average scores.

There is also a difference in how the work is counted. The paper says it benchmarks 13 frontier and open-source models, while the SciTechDaily account says the researchers developed a game to evaluate 16 large language models. The SciTechDaily account also describes updated findings presented at NeurIPS 2026 in Sydney on 10 December, including results from more recently developed systems.

## Why it matters for AI and science

The researchers hope to learn whether AI can help astrophysicists investigate questions such as the origins of the universe and the nature of dark energy. SciTechDaily quotes Izmailov: "In astrophysics, you cannot set up experiments in the same way. You cannot place stars and observe what happens. You have to figure out how to do observations."

For readers following how AI is changing research, DiscoverPhysics offers a useful distinction. A model can be very good at answering questions about known science, and still struggle to design the experiment that would reveal something new. The benchmark suggests that choosing informative experiments, and being willing to revise an idea when the data contradict it, remain difficult even for the strongest systems. Our report on [GPT-Ada helping physicists make progress on two decades-old problems](/articles/gpt-ada-helped-physicists-make-progress-on-two-decades-old-problems-in-theoretical-physics/) looks at a different kind of AI contribution to physics, and our guide to [what AGI means across competing definitions](/articles/what-is-agi-competing-definitions/) explains why broad claims about AI ability depend on how the ability is measured.

## Editor's view

This is the editor's opinion, not a statement of fact.

I think the most interesting result is not the top score but the gap between fitting and understanding. If a model can predict trajectories well while offering a weaker explanation, then accuracy alone is a poor guide to whether an AI has discovered anything. DiscoverPhysics tries to measure both, and that seems like the right direction for judging AI in science. The limits are real, though: 22 designed worlds with a few particles are a long way from the messy observations of real astronomy.

*Information in this article was checked on 27 December 2026 against the sources linked above. Benchmark results and leaderboards can change as new models are released.*

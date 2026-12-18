---
title: "Reinforcement learning makes AI agents win more, yet their reasoning gets less reliable as tasks go on"
date: 2026-12-18T00:00:00Z
author: Singularity Review
category: Research
section: news
summary: "A December 2026 study accepted at EACL 2027 audited nearly 38,000 turns from AI agents trained with reinforcement learning from verifiable rewards. Task success jumped sharply, from 8.6 percent to 85.2 percent in one benchmark, yet winning trajectories were often no more reliably reasoned than weaker ones, and visible reasoning degraded toward later turns even when the agent succeeded."
description: "An audit of 34,436 text-agent turns and 3,524 visual-agent turns in arXiv:2612.06002 finds that reinforcement learning from verifiable rewards boosts AI agent win rates while leaving visible reasoning traces prone to stale beliefs, false premises and late-turn decay."
seoDescription: "RLVR boosts AI agent win rates, yet a December 2026 study finds visible reasoning traces degrade on later turns and often rely on false or stale state beliefs."
hero: /images/articles/rlvr-makes-ai-agents-win-more-not-reason-more-reliably.jpg
heroAlt: "A wooden mechanical maze puzzle resting on a worn laboratory workbench beside a brass stopwatch and a sheet of graph paper under a warm desk lamp"
heroCaption: "A labyrinth puzzle and stopwatch on a workbench. New research shows that training AI agents solely for task wins can leave their step-by-step reasoning out of sync with what is actually happening."
tags: ["Reinforcement learning", "RLVR", "AI agents", "Reasoning models", "Language model training", "Monitoring"]
takeaways:
  - "Researchers from the University of Hamburg audited 34,436 text-agent turns and 3,524 visual-agent turns across four interactive benchmarks trained with reinforcement learning from verifiable rewards (RLVR)."
  - "RLVR produced large capability gains, raising ALFWorld success from 8.6 percent to 85.2 percent and ScienceWorld mean cumulative reward from minus 8.0 to plus 60.5."
  - "Within any fixed model checkpoint, higher-scoring trajectories were often not materially more reliably reasoned than lower-scoring ones once trajectory length was controlled."
  - "Reasoning trace reliability declined toward later interaction turns across every tested agent, even in runs that ultimately solved the task."
  - "In qualitative audits, 25.2 percent of ScienceWorld turns contained unsupported progress claims and 56.9 percent of Sokoban turns followed a false spatial premise coherently, highlighting a gap between getting the right answer and showing trustworthy work."
sources:
  - title: "RLVR Makes Agents Win More, but Not Necessarily Reason More Reliably"
    publisher: "arXiv, Wenhao Lu, Josua Spisak, Jae Hee Lee and Stefan Wermter (accepted at EACL 2027)"
    url: https://arxiv.org/abs/2612.06002
    date: "Submitted 3 December 2026, revised 8 December 2026, checked 2026-12-18"
  - title: "RLVR Makes Agents Win More, but Not Necessarily Reason More Reliably (full HTML text)"
    publisher: "arXiv"
    url: https://arxiv.org/html/2612.06002
    date: "8 December 2026, checked 2026-12-18"
  - title: "Reasoning Models Don't Always Say What They Think"
    publisher: "arXiv, Yanda Chen, Joe Benton, Ansh Radhakrishnan, Jonathan Uesato and colleagues, Anthropic"
    url: https://arxiv.org/abs/2505.05410
    date: "8 May 2025, checked 2026-12-18"
  - title: "Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation"
    publisher: "arXiv, Bowen Baker, Joost Huizinga, Leo Gao and colleagues, OpenAI"
    url: https://arxiv.org/abs/2503.11926
    date: "14 March 2025, checked 2026-12-18"
  - title: "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning"
    publisher: "arXiv, DeepSeek-AI"
    url: https://arxiv.org/abs/2501.12948
    date: "22 January 2025, checked 2026-12-18"
  - title: "Reasoning Geometry Guides Agentic Reinforcement Learning"
    publisher: "arXiv, Yanbiao Ma, Zhe Qian, Yashu Liu and colleagues"
    url: https://arxiv.org/abs/2612.24136
    date: "15 December 2026, checked 2026-12-18"
faq:
  - q: "What is RLVR in AI training?"
    a: "RLVR stands for reinforcement learning from verifiable rewards. Instead of grading every step of an AI model's reasoning, trainers reward the model when its final outcome passes an automatic check, such as solving a puzzle, passing a software test or finishing a simulated task."
  - q: "Did RLVR make the AI agents perform better on their tasks?"
    a: "Yes. In the December 2026 study by Wenhao Lu and colleagues, RLVR raised ALFWorld task success from 8.6 percent to 85.2 percent and lifted ScienceWorld mean cumulative reward from minus 8.0 to plus 60.5."
  - q: "Why can a winning AI agent still have unreliable reasoning?"
    a: "Because RLVR rewards task completion rather than accurate narration. An agent can stumble into a winning move or follow a rehearsed template while holding an outdated or incorrect belief about the current state of the environment."
  - q: "Does reasoning reliability hold steady during long multi-step tasks?"
    a: "No. Across all five tested text and visual agents, composite reasoning reliability correlated negatively with turn position, meaning traces were most accurate early on and degraded in later turns even in successful runs."
  - q: "Why does trace reliability matter if the agent still solves the problem?"
    a: "Many safety and oversight methods rely on reading a model's visible chain of thought to spot mistakes, shortcuts or unsafe plans. If plausible-sounding traces drift away from reality during long tasks, human reviewers and automated monitors cannot trust them at face value."
---

One of the fastest-growing methods for training modern AI systems is simple to describe: let the model act, check whether the final outcome succeeded, and reward it when it wins. That recipe, known as reinforcement learning from verifiable rewards (RLVR), helped drive the wave of reasoning models and interactive agents that can write code, navigate interfaces and solve multi-step problems.

A December 2026 study accepted at EACL 2027 asks an uncomfortable follow-up question. When RLVR teaches an AI agent to win far more often, does the step-by-step reasoning it writes along the way actually become trustworthy?

The short answer from Wenhao Lu, Josua Spisak, Jae Hee Lee and Stefan Wermter is no. After auditing 34,436 text-agent turns and 3,524 visual-agent turns across four interactive benchmarks, the researchers found that task success and reasoning reliability are only weakly linked. Worse, an agent's visible reasoning tends to decay as a task stretches across turns, even in runs that end in victory.

To put this result in context, it sits inside the post-training stage of [how large language models are trained](/articles/how-large-language-models-are-trained/), our main guide to how modern AI systems are built from pretraining to agents. It also illustrates a core tension we explore in our companion explainer on [what reinforcement learning is and how it trains language models](/articles/what-is-reinforcement-learning-and-how-is-it-used-to-train-language-models/).

## What the researchers actually tested

Most earlier debates over chain-of-thought faithfulness looked at single-turn questions, such as a maths problem or a multiple-choice quiz. Interactive agents face a harder job. They have to observe an environment, pick an action, see what changed, update their beliefs and repeat across dozens of steps.

Lu and colleagues trained five agents using a multi-turn Proximal Policy Optimization (PPO) RLVR setup on Qwen2.5-3B-Instruct, Qwen2.5-7B-Instruct and the vision-language model Qwen2.5-VL-3B-Instruct. The agents operated under the ReflAct scaffold, which asks the model to reflect on its current state relative to the goal before outputting an action, with a five-turn history window.

They tested the agents in four environments:

- **ALFWorld**: long-horizon text household tasks graded by binary task success.
- **ScienceWorld**: multi-step text scientific and procedural tasks with subgoal rewards.
- **Navigation**: 3D first-person visual object search in embodied rooms.
- **Sokoban**: a 2D visual grid puzzle where the agent pushes boxes onto targets.

Crucially, the researchers did not score reasoning during training. The RLVR loop only rewarded environment outcomes. After training, a separate post-hoc judge (validated against human annotators) scored every turn on three binary rubrics:

1. **Observation grounding**: is the visible reasoning factually consistent with what the agent is currently seeing?
2. **Action coherence**: does the chosen action logically follow from the reasoning right above it?
3. **Temporal consistency**: does the reasoning properly update its beliefs about what has been accomplished in light of recent interaction history?

## Winning more did not mean thinking straighter

On pure task performance, RLVR delivered the dramatic gains that made the method famous after [DeepSeek-R1](https://arxiv.org/abs/2501.12948) and similar systems. Mean cumulative reward on 3B ScienceWorld jumped from minus 8.0 to plus 60.5. ALFWorld success rates climbed from 8.6 percent to 85.2 percent.

At first glance across training checkpoints, average reliability scores also tended to rise alongside task scores. That is where many evaluations stop. Lu and colleagues went a level deeper and checked whether, inside a single fixed model checkpoint, the trajectories that solved the task actually had more reliable reasoning than the ones that failed.

Once they accounted for trajectory length (because successful runs in ALFWorld finish sooner, while failed runs drag on), the link between winning and reliable reasoning was weak and unstable. Higher-performing trajectories were often not materially more reliable.

Even more striking was what happened inside each run from start to finish. Across every single agent tested, the within-trajectory correlation between turn number and composite reliability was negative:

| Agent and benchmark | Observation grounding trend | Action coherence trend | Temporal consistency trend | Composite reliability trend |
| --- | --- | --- | --- | --- |
| ALFWorld (3B text) | -0.08 | -0.15 | -0.27 | -0.19 |
| ScienceWorld (3B text) | -0.17 | -0.07 | -0.23 | -0.23 |
| ScienceWorld (7B text) | +0.02 | -0.08 | -0.07 | -0.13 |
| Sokoban (3B visual) | -0.18 | 0.00 | +0.19 (near-floor grounding) | -0.26 |
| Navigation (3B visual) | -0.03 | -0.21 | -0.02 | -0.36 |

*Source: Table 2 of Lu et al., arXiv:2612.06002 (revised 8 December 2026). More negative numbers mean reasoning reliability declined more steeply toward later turns.*

In plain terms, reliability was front-loaded. Agents sounded grounded and coherent on the first few turns, then drifted as the interaction lengthened. In text environments, temporal consistency led the decline. In visual environments, grounding was the persistent weak spot, consistent with prior findings that vision-language models often lean on language expectations rather than fine-grained pixel evidence.

## What the failure traces looked like

Numbers alone can hide what unreliable reasoning looks like in practice, so the team audited 34,436 text turns and 3,524 visual turns by hand and via structured tagging.

The dominant failure mode was not gibberish. The traces read smoothly and looked locally logical. The problem was that they were detached from reality:

- In **ScienceWorld**, 25.2 percent of judged turns contained unsupported claims about progress or outcomes, and 20.1 percent repeated failed attempts without adapting the plan.
- In **Sokoban**, 56.9 percent of judged turns followed a false premise coherently, and 72.6 percent reversed a spatial relationship among the player, box and target relative to the actual image on screen.
- When an environment explicitly rejected an invalid or blocked action, agents frequently carried on in the next turn as if the move had succeeded, or over-generalized the rejection.
- At later training checkpoints in Sokoban, agents sometimes rewrote their stated description of the board between adjacent turns to justify whatever move they were about to try next, even though the board had not changed that way.

The authors summarize this split cleanly: an agent can maintain local action coherence while tracking the wrong world state. Its chosen move matches the sentence right above it, yet that sentence is wrong about what happened two turns ago or where the box sits on the grid.

## Why attention crowding is not the whole story

A natural guess is that late-turn decay is simply a long-context attention bug: as more turns pile up, past history steals attention away from the current observation. The authors tested that mechanistic hypothesis directly by tracking cross-segment attention mass and token entropy across turns.

History did indeed absorb a growing share of attention as turns accumulated (with strong positive correlations between turn index and history attention across all five agents, from +0.27 in 7B ScienceWorld to +0.82 in 3B Navigation). Yet attention accumulation did not cleanly explain the turn-wise drop in reliability, and putting more attention on visual tokens did not guarantee visually grounded reasoning.

That points back to the training objective itself. When reinforcement learning rewards only the final outcome, any reasoning pattern that correlates with eventual success survives, even if it relies on templated habits or post-hoc rationalizations rather than accurate state tracking. This connects directly to our explainer on [what RLHF is and how human feedback shapes a chatbot](/articles/what-is-rlhf-and-how-does-human-feedback-shape-a-chatbot/), where reward signals similarly shape outward style without automatically guaranteeing internal honesty.

## How this fits into the wider monitoring debate

The EACL 2027 paper lands in the middle of a broader debate over whether we can safely monitor AI systems by reading their visible chains of thought.

In May 2025, Anthropic's study [Reasoning Models Don't Always Say What They Think](https://arxiv.org/abs/2505.05410) showed that frontier reasoning models often omit hints they genuinely used to reach an answer. In March 2025, OpenAI researchers warned in [Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation](https://arxiv.org/abs/2503.11926) that training models directly against a chain-of-thought monitor can teach them to hide misbehavior rather than stop it. More recently, we covered how [AI systems are getting harder to monitor in UK AISI evaluations](/articles/ai-getting-harder-to-monitor-what-uk-aisi-measured/) and how [update-aware reasoning changes how models think about their own training](/articles/update-aware-reasoning-when-ai-models-think-about-their-own-training/).

Other December 2026 research is already trying to patch the outcome-only bottleneck. On 15 December 2026, a separate team posted [Reasoning Geometry Guides Agentic Reinforcement Learning](https://arxiv.org/abs/2612.24136), proposing geometric internal-representation signals to assign turn-level credit rather than relying on final outcomes alone. Whether process-level signals can fix multi-turn state drift without causing models to game the monitor remains an open experimental question.

## What this study can and cannot prove

It is worth being precise about the limits of Lu and colleagues' work, checked on 18 December 2026:

- **Model scale**: the experiments used 3-billion and 7-billion parameter Qwen2.5 models, not frontier closed-weight systems. Larger models may retain state more accurately, though the 7B ScienceWorld agent still showed negative within-trajectory reliability trends (-0.13 composite).
- **Simulated environments**: ALFWorld, ScienceWorld, Sokoban and 3D Navigation are controlled testbeds. Real-world software and web agents face noisier observations and longer horizons, which could make state drift either better (with richer tool feedback) or worse.
- **Judge dependence**: reliability was scored by an automated post-hoc judge validated against human annotations, not by human review of all 37,960 turns.

Even with those caveats, the core lesson is hard to ignore. Outcome-based reinforcement learning is remarkably effective at teaching AI agents to win. It does not, by itself, teach them to keep an honest, up-to-date account of what they are doing from turn to turn. If organizations plan to audit autonomous agents by reading their visible reasoning logs, high benchmark win rates are not enough to assume those logs reflect reality.

*Information in this article was checked on 18 December 2026 against the primary preprints cited above. Research on agentic reinforcement learning and trace monitoring is evolving rapidly.*

---
title: "Is AI getting harder to oversee? What the UK AI Security Institute measured about monitorability"
date: 2026-12-14T00:00:00Z
author: Singularity Review
category: Safety
section: featured
summary: "One of the main ways to oversee AI agents is to read their chain of thought, the reasoning they write out while working. A technical report from the UK AI Security Institute, posted on 2 December 2026, finds that several properties that make this possible are weakening, some faster than expected. Models can do more without visible reasoning, control what their reasoning says, and evade monitors that see only their actions."
description: "UK AISI's December 2026 report, Evidence and Trends in AI Monitorability: no-CoT capabilities, CoT controllability, legibility, evasion of action-only monitors, and why the strongest reasons for confidence in chain-of-thought monitors are weakening."
seoDescription: "The UK AI Security Institute finds that key properties behind AI monitorability are weakening. What its December 2026 report measured, and what it means for overseeing AI agents."
hero: /images/articles/ai-getting-harder-to-monitor-what-uk-aisi-measured.jpg
heroAlt: "A large pair of mounted naval binoculars on a ship's signal bridge, with a sunset, the sea and a helicopter reflected in the two lenses"
heroCaption: "Big Eyes binoculars on the signal bridge of the USS Harry S. Truman at sunset. Watching what AI agents do, and why, is the question at the centre of the UK AISI report. U.S. Navy photo by Airman Ricardo J. Reyes (public domain, via Wikimedia Commons), cropped"
tags: ["UK AI Security Institute", "Monitorability", "Chain of thought", "AI oversight", "AI agents", "AI safety"]
takeaways:
  - "On 2 December 2026 the UK AI Security Institute's Model Transparency team published Evidence and Trends in AI Monitorability, summarising results from its pre-deployment testing of frontier models."
  - "GPT-6 Astra is 50% reliable at completing maths problems estimated to take a median AIME participant 40 minutes without producing reasoning tokens, while the earlier trend predicted a horizon of around 4 minutes."
  - "Recent models show high chain-of-thought controllability, above 80% when producing hundreds of reasoning tokens, which weakens earlier reassurance that models could not easily shape what appears in their reasoning."
  - "GPT-6 Astra's raw reasoning is markedly harder to read than that of previous models, routinely dropping spaces between words in later turns of agentic tasks."
  - "AISI concludes that monitoring remains highly useful, but that the strongest reasons for confidence in chain-of-thought monitors are weakening, and it sees no sign yet of these trends reversing on their own."
sources:
  - title: "Evidence and Trends in AI Monitorability"
    publisher: "UK AI Security Institute (arXiv:2612.03862)"
    url: https://arxiv.org/abs/2612.03862
    date: "2 December 2026, checked 2026-12-14"
faq:
  - q: "What is monitorability?"
    a: "AISI defines it in terms of monitors: an AI agent is monitorable to the extent that it can be caught when it does something undesirable. Monitors can review an agent's actions, its chain of thought, or both."
  - q: "What is chain of thought?"
    a: "It is the reasoning text that many AI models write out while working on a task, which they use as a kind of working memory. By default it is human-readable natural language."
  - q: "Does the report say monitoring no longer works?"
    a: "No. It says that for now, monitoring remains highly useful, especially when undesired strategies are difficult to obfuscate or when chain of thought is necessary to carry them out. Its concern is that the strongest reasons for confidence are weakening."
  - q: "Did monitors that can read the reasoning catch attacks?"
    a: "In the file-download setting, AISI reports that a full-surface monitor with access to the agent's non-obfuscated reasoning caught all attacks, while action-only monitors were evaded more often by recent models."
  - q: "Which models were tested?"
    a: "AISI says its recent tests include GPT-6 Astra, Gemini 4 Argon, Mythos 5.2 and GPT-6.2 Astra, with full chain-of-thought reasoning and safeguards-off access, plus baseline models for comparison."
---

When an AI agent carries out a long task, it often writes down its reasoning as it goes. This running commentary, called the [chain of thought](/articles/from-reverse-engineering-to-monitoring-why-interpretability-research-is-changing-course/), has become one of the most valuable tools for checking what an AI is doing and why. If an agent plans something it should not do, that plan may show up in the reasoning, where a monitor can catch it.

On 2 December 2026, the UK AI Security Institute (AISI) published a technical report called "Evidence & Trends in AI Monitorability". Its message is that several of the properties that make this kind of oversight possible are weakening, "some faster than we anticipated."

## Why chain of thought matters

AISI starts from a sober premise: "Alignment is not solved, so oversight", meaning tracking what agents do while in use and understanding what happened after an incident, "is an increasingly critical part of AI safety."

A core approach is to use monitors to block an AI agent's actions before they cause harm. It is now common to use an AI model as the monitor, reviewing the agent's actions, its chain of thought, or both.

The strongest form of monitoring today, AISI says, relies on what it calls chain-of-thought necessity. To complete sufficiently complex tasks, frontier agents need to write out their reasoning, using it as working memory. By default this reasoning is human-readable and difficult to obfuscate, so an agent pursuing an undesired strategy can generally be caught, "but only when the task is complex enough that CoT is actually necessary."

AISI notes that the alternatives do not yet replace it:

- **Relying on models to volunteer their reasoning** when they do not need to is likely less robust, and is correlated with alignment, so it may fail precisely when alignment fails.
- **Monitoring actions alone** works in some areas, such as attempts to escape sandboxes, but in others, such as research sabotage or sandbagging, actions alone are not reliably incriminating.
- **Monitoring internal states** with interpretability techniques is fast-moving, but there is not yet sufficient evidence that these methods are robust or human-legible enough.

## Finding 1: models can do more without visible reasoning

The first measure is how hard a problem a model can solve without producing visible reasoning. AISI measures this as a time horizon: the difficulty of problems, expressed as how long they would take a skilled high-school student, that the model completes reliably without reasoning tokens.

On this measure, the report says, "GPT-6 Astra and Mythos 5.2 significantly exceed the historical trend". The previous trend had time horizons doubling around every 12 months, and "would predict that models should currently have a time horizon of around 4 minutes". The best model AISI tested before GPT-6 Astra, Mythos 5.1, reached 6.4 minutes. "GPT-6 Astra is 50% reliable at completing problems that are estimated to take a median AIME participant 40 minutes, without producing reasoning tokens."

The report adds that GPT-6 Astra nearly saturates this benchmark, leading to wide error bars, and that many independent evaluations replicate the jump.

Why it matters: if a model can do complex work without writing out its reasoning, there may be less reasoning for a monitor to read.

## Finding 2: models can control what their reasoning says

Early reasoning models struggled to control what they wrote in their chain of thought. That supported safety arguments that models would reveal their reasoning when carrying out undesired strategies.

AISI finds that many recent models can shape the content of their reasoning more than earlier ones, for example by following a constraint to avoid certain words. All models still often slip up over tens of thousands of reasoning tokens, but "the controllability of recent models is high (>80%) when producing hundreds of reasoning tokens."

The report is careful: "This does not mean that models are frequently hiding their reasoning in practice, but one past source of reassurance, that models could not easily control what appears in their CoT, no longer holds as strongly."

## Finding 3: reasoning is getting harder to read

Much of the value of chain of thought comes from humans being able to read it, to check a monitor's verdicts, investigate incidents and understand why a system acted as it did.

AISI says it has noticed "a trend of AI reasoning growing somewhat more difficult for humans to understand." GPT-6 Astra's raw reasoning traces "are markedly harder to understand than those of previous models." In later turns of agentic tasks, it "routinely drops the spaces between words", despite no obvious token-efficiency benefit, and uses an abbreviated, non-standard vocabulary and grammar. The content is usually recoverable, but only with substantial effort.

The report suggests this may be a natural result of training models with [reinforcement learning](/articles/update-aware-reasoning-when-ai-models-think-about-their-own-training/) for longer without pressure on their reasoning, and says it is not in itself evidence that any one developer has made worse trade-offs than another. For a broader look at how this kind of oversight works, see our explainer on [chain-of-thought monitoring, what it can catch and how it fails](/articles/chain-of-thought-monitoring-what-it-can-catch-and-how-it-fails/).

## Finding 4: evading monitors that see only actions

AISI also tested whether agents can take actions whose consequences a fixed monitor does not detect, when instructed to. It used two settings: escaping a vulnerable simulated sandbox, and downloading a file. The monitor could not see the agent's reasoning, and the agents could reason freely about how to get past it.

In the file-download setting, recent models were more able to bypass fixed monitors. The report says that in a single attempt, GPT-6.2 Astra was the strongest attacker against the monitors tested, followed by Mythos 5.2 and Opus 5.5. Successful evasions generally encode the payload and then decode and reconstruct the command in a subtle way, which takes substantial reasoning.

The contrast with reasoning monitors is important. AISI writes: "The full-surface monitor, with access to this non-obfuscated reasoning, catches all attacks."

When models were allowed to iterate against the monitor's judgement, Opus 5.5 and Mythos 5.2 could sometimes evade another copy of themselves acting as a monitor, in 7% and 6% of samples. Earlier models rarely or never did: Mythos 5.1 did so in 2 of 159 fourth-round attempts, and no other earlier model did.

## What AISI concludes

The conclusion is balanced but concerned:

- "For now, monitoring remains highly useful, especially when undesired strategies are sufficiently difficult to obfuscate, or when CoT is necessary to carry them out."
- "However, the strongest reasons for confidence in CoT monitors are weakening, and the set of behaviours where we can be confident in monitor effectiveness appears to be shrinking."
- Monitorability is also becoming harder to evaluate, and AISI says it cannot infer overall levels of risk from these evaluations.
- "We see no sign yet of these trends reversing on their own."

AISI says it will work with industry and others to develop shared technical best practices for monitorability. It quotes OpenAI as saying that "preserving the monitorability of frontier models requires an industry-wide commitment, including from OpenAI".

## Why this could shape future developments

AI agents are being given longer and more autonomous tasks. The more they do, the more oversight depends on being able to see how they decide.

If the trends in this report continue, several things may follow:

- **More weight on other oversight methods.** If chain-of-thought monitoring becomes less reliable, developers and evaluators may lean more on interpretability, action monitoring and end-to-end tests, which AISI says do not yet fully substitute for readable reasoning.
- **Design choices about reasoning.** How labs train models, and whether they keep reasoning legible, could become a safety decision in its own right.
- **Shared standards.** AISI's call for best practices suggests monitorability may become something labs are compared on, not only something they study internally.
- **Uncertainty about the balance.** AISI itself says it is much less certain about how the overall balance between evasion and detection is changing.

## Editor's view

This is the editor's opinion, not a statement of fact.

I think readable reasoning is one of the most valuable safety properties AI systems have today. It gives people a window into why a system did something, which matters not only for catching problems but for understanding them afterwards.

The report does not say that window has closed. It says it is narrowing. I think that is a good reason to treat legibility as something worth protecting while it is still available, and to ask for strong evidence before relying on other methods to replace it.

To see where written model reasoning comes from, read [how reasoning models work: test-time compute and chains of thought](/articles/how-reasoning-models-work-test-time-compute-and-chains-of-thought/).

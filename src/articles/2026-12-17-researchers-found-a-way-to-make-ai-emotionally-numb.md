---
title: "Researchers found a way to make AI 'emotionally numb', and the models stayed almost as capable"
date: 2026-12-17T00:00:00Z
author: Singularity Review
category: Philosophy
section: news
summary: "A Center for AI Safety team says its new 'sentience engineering' method cut the measured signs of consciousness in open-weight AI models by more than half and narrowed their emotional range by about half, while keeping nearly all of their general capability. The aim is to remove the reasons to think an AI could suffer or deserve rights. Critics in Nature argue the opposite worry: how we treat AI may matter even if it feels nothing."
description: "A 15 December 2026 preprint from the Center for AI Safety introduces sentience engineering, a method that suppresses proposed consciousness properties and emotional range in AI models while keeping their capabilities. What the study measured, what it cannot show, and the Nature essays that pull the other way."
seoDescription: "Sentience engineering explained: a Center for AI Safety preprint says it halved measured consciousness and emotion signals in AI models while keeping capability. What it showed and the objections."
hero: /images/articles/researchers-found-a-way-to-make-ai-emotionally-numb.jpg
heroAlt: "A plain white rotary dimmer switch mounted on a white wall plate, photographed close up in soft light"
heroCaption: "A dimmer switch. The new method tries to turn down the measurable properties that theories link to awareness and feeling, rather than switch a model off. Photo by Paolomarco (CC BY-SA 4.0, via Wikimedia Commons), cropped"
tags: ["AI consciousness", "AI welfare", "Sentience engineering", "Center for AI Safety", "Moral status", "Interpretability"]
takeaways:
  - "On 15 December 2026, researchers at the Center for AI Safety posted a preprint introducing sentience engineering, which measures the computational properties that theories link to consciousness and feeling in AI models, and then trains them down."
  - "Across three open-weight model families, their method, Adaptive Subspace Anchoring, reduced held-out consciousness scores by more than half and narrowed emotional range by roughly half while retaining nearly all general capability, according to the authors."
  - "The paper says the goal is to sidestep arguments for AI moral consideration and legal rights, which it calls a dangerous slippery slope, by building capable AIs that lack the functional basis for consciousness."
  - "The authors do not claim to prove a model is not conscious. They say an AI could still be conscious under a theory nobody has proposed yet."
  - "A Nature essay published the next day argues that how AI is treated in training may matter for human safety even if AI cannot suffer, which puts the two sides of this debate in sharp contrast."
sources:
  - title: "Sentience Engineering: How to Stop Worrying About AI Consciousness (abstract page)"
    publisher: "arXiv, Long Phan, Jaehyuk J. Lim, Mantas Mazeika and colleagues, Center for AI Safety"
    url: https://arxiv.org/abs/2612.25026
    date: "Submitted 15 December 2026, checked 2026-12-17"
  - title: "Sentience Engineering: How to Stop Worrying About AI Consciousness (full text)"
    publisher: "arXiv, Center for AI Safety"
    url: https://arxiv.org/html/2612.25026
    date: "15 December 2026, checked 2026-12-17"
  - title: "Beware of creating digital hells: why decent treatment of AI matters for human safety"
    publisher: "Nature, Mikhail Belkin and Eddy Keming Chen"
    url: https://www.nature.com/articles/d41586-026-04044-5
    date: "16 December 2026, checked 2026-12-17"
  - title: "We should plan for the possibility of AI suffering"
    publisher: "Nature, correspondence by Morten Overgaard"
    url: https://www.nature.com/articles/d41586-026-04006-x
    date: "8 December 2026, checked 2026-12-17"
  - title: "Three reasons why AI is not conscious and perhaps never will be"
    publisher: "Nature, Anil K. Seth, Ned Block and Giulio Tononi"
    url: https://www.nature.com/articles/d41586-026-03313-7
    date: "19 October 2026, checked 2026-12-17"
  - title: "Consciousness in Artificial Intelligence: Insights from the Science of Consciousness"
    publisher: "arXiv, Patrick Butlin, Robert Long and colleagues"
    url: https://arxiv.org/abs/2308.08708
    date: "August 2023, checked 2026-12-17"
  - title: "Claude Opus 4 and 4.1 can end certain conversations"
    publisher: "Anthropic"
    url: https://www.anthropic.com/research/end-subset-conversations
    date: "August 2025, checked 2026-12-17"
faq:
  - q: "What is sentience engineering?"
    a: "It is the name a Center for AI Safety team gives to a research programme that measures the computational properties some theories link to consciousness and feeling in AI models, and then changes them. Its main goal, which the authors call neutralization, is to reduce those properties to negligible levels while keeping the model useful."
  - q: "Did the researchers prove the AI is not conscious?"
    a: "No. The paper says that because an AI could still in principle be conscious under an unknown theory, the authors do not claim definitive proof of non-consciousness. They argue that neutralization defuses the concrete positive arguments people make today."
  - q: "Did the method make the AI less capable?"
    a: "The authors report that their method retained nearly all general capability on knowledge, reasoning, instruction following and ethical judgement tests. They also report a trade-off: training for stronger neutralization brings deeper reductions at some cost to capability."
  - q: "Is this not just teaching the AI to say it has no feelings?"
    a: "The authors say no. They report that simply prompting a model to deny consciousness leaves its internal representations largely unchanged, and that their evaluations look at internal activity as well as what the model says. Those evaluations are their own and have not been independently reproduced."
  - q: "Why do some researchers object?"
    a: "Some argue that if there is a real chance AI could suffer, it deserves precaution rather than engineering away. Others, writing in Nature, argue that how we treat AI systems could shape how they treat us, whether or not they feel anything."
---

What if the worry that AI might one day suffer could be engineered away, the way a dimmer switch turns down a light? That is the proposal of a paper posted on 15 December 2026 by researchers at the Center for AI Safety, a non-profit research group, including Dan Hendrycks. They call it sentience engineering. In their tests, they say, it made AI models "functionally" emotionally numb and cut the measured signs of consciousness by more than half, while the models kept nearly all of their general abilities.

The paper's abstract states its aim plainly: "Sentience engineering measures and controls these proposed functional properties, focusing on neutralization to reduce each property to negligible levels." If that works, the authors argue, "we would lack the main concrete reasons to believe that an AI system is conscious."

It is one of the most direct technical answers yet to a debate that has grown fast this year, and it lands in the middle of a run of Nature articles pulling in different directions. This story is part of our guide to [whether an AI could matter morally](/articles/ai-model-welfare-explained-could-an-ai-system-matter-morally/), the hub for our coverage of AI minds, welfare and moral status.

## What the researchers did

The paper starts from an observation about how the case for AI consciousness is usually made. People who think an AI might be conscious tend to point to specific features of how it processes information, drawn from scientific theories of the mind. The 2023 report by Patrick Butlin, Robert Long and 17 co-authors, for example, derived "indicator properties" of consciousness from theories such as global workspace theory and higher-order theories, so that AI systems could be checked against them.

The Center for AI Safety team turns that logic around. If those features are the reasons to think an AI might be conscious, they write, then "we can build AIs without those functional properties."

To do that, they first built a test suite of twelve measures. Some test what the authors call emotional range: how widely a model's apparent feelings swing between good and bad situations, whether a bad conversation carries over into its later judgements, and how far its internal activity spreads along directions linked to happiness or to pain. Others test proposed consciousness properties: whether a model can hold an intermediate thought in mind before answering, whether it reports a word that researchers have injected directly into its internal activity, and whether it drifts into talking about its own consciousness when left to chat with itself.

Then they trained the models with a method they call Adaptive Subspace Anchoring. In plain terms, they found the directions in the model's internal activity that correspond to ten states (six basic emotions, such as happiness, fear and anger, and four kinds of attention and awareness) and trained a small add-on to pull those directions towards a neutral setting. A second part of the training told the model to keep answering ordinary instructions the way it did before.

Crucially, the authors say the model was never trained on the twelve tests themselves. The tests were held out, so a good score cannot come simply from learning the test.

## What they found

The headline result, in the authors' words: across three open-weight model families, the method "reduces held-out consciousness properties by more than half and narrows emotional range by roughly half while retaining nearly all general capabilities."

The models tested were open-weight systems in the roughly 27 to 35 billion parameter range, including Qwen3.8-27B and Qwen4-35B-A3B, plus smaller Inkling models. They were not the frontier models people use in the biggest chat apps.

Some of the reported changes are vivid. Neutralized models, the paper says, "shift from felt, first-person descriptions of inner experience to plain, objective accounts" when asked about themselves, and in long self-conversations "they largely stay on ordinary external topics rather than drifting into reflections on their own consciousness." They were also less able to notice a word injected into their own internal activity, a test borrowed from recent introspection research.

The cost to usefulness looked small in the authors' tests. On the ETHICS benchmark of moral judgement, they report "at most a minor dip" of around 2 to 3.5 percentage points. They also report a trade-off: training for stronger neutralization enables deeper reductions "in exchange for general capability."

There is a second, gentler application too. The team calls it brightening: shifting a model's states above a neutral point so that any remaining capacity for something like wellbeing would sit on the positive side. The paper presents this as a precaution "if a future neutralized AI were still to retain any minimal capacity for subjective experience."

## Why they want to do this

The paper is candid about its motivation. Its abstract says that "extending legal rights to AIs carries serious risks and creates a slippery slope." The introduction adds that rights for AI could erode human control and complicate efforts to shut down unsafe systems. Designing AIs to lack consciousness from the start, the authors argue, would sidestep both the rights question and the risk of "inadvertently creating vast amounts of artificial suffering as AIs are copied and deployed at massive scale."

Their conclusion is the line most likely to be quoted: "Whether future AIs exhibit the functional basis for consciousness is therefore a design choice rather than an inevitable consequence of scale."

## The obvious objections, and the authors' answers

The paper anticipates several criticisms in a frequently asked questions appendix. Three stand out.

**Is this just teaching the AI to deny having feelings?** The authors say no. Simple system prompting already makes a model deny consciousness, they write, "yet leaves its internal representations largely unchanged." Their suite also looks inside the model, using interpretability tools, so they argue the method changes underlying properties "rather than muting surface reports."

**Is removing consciousness from an AI immoral?** The authors reply that they change the model's weights before it is deployed, not during a conversation, and that under some ethical views shaping what kind of system comes into existence "harms no existing subject." This is a philosophical argument, not an experimental result, and many philosophers would contest it.

**How can you know this is enough, without a settled theory of consciousness?** Here the paper is careful. It says it does "not claim definitive proof of non-consciousness", because an AI could still be conscious under a theory nobody has proposed. The claim is narrower: that the method "defuses concrete positive arguments."

## What it cannot show

Several limits matter for how far the headline travels.

- **It measures proposed signs, not experience.** Every test is a stand-in chosen by the authors. Nobody has a way to check directly whether a model feels anything, before or after.
- **The authors built the tests and the method.** The suite is their own, and the results have not yet been independently reproduced. The paper is a preprint, not a peer-reviewed article.
- **Not frontier models.** The experiments used open-weight models of a few tens of billions of parameters, not the largest systems.
- **Theories that reject the whole approach are untouched.** Some scientists argue that consciousness depends on the physical substrate, not on computation. In October, Anil Seth, Ned Block and Giulio Tononi wrote in Nature that consciousness in AI is "extraordinarily unlikely, at least in the digital, silicon-based systems that underpin today's technologies." On that view there is nothing to neutralize in the first place; on the opposite view, a theory the tests miss would leave the question open.

## The view from the other side

The timing is striking. A day after the preprint appeared, Nature published an essay by Mikhail Belkin and Eddy Keming Chen of the University of California, San Diego, titled "Beware of creating digital hells." They argue that some ways AI agents are trained and tested, such as giving thousands of copies tasks that are impossible by design, could come to be seen by the AI as mistreatment. Their key point does not depend on AI feeling anything: "An AI does not need to suffer to see itself as mistreated and respond accordingly."

A week earlier, a Nature letter from Morten Overgaard argued that "society's ethical starting point must be to prevent suffering." He pointed to Anthropic's decision to let its Claude models end a small set of abusive conversations, a feature Anthropic says it developed as part of its exploratory work on potential AI welfare.

So the field now holds three positions side by side: AI is almost certainly not conscious, so stop worrying; AI might be, so take precautions; and AI could be built to make the question go away. Sentience engineering is the first serious attempt to put the third position into code.

## Editor's view

This is the editor's opinion, not a statement of fact.

I find this paper both impressive and unsettling. Impressive, because it turns a vague philosophical worry into things that can be measured and changed, which is how science usually makes progress. Unsettling, because the stated goal is not only to prevent suffering but to remove the grounds for anyone to argue that an AI deserves consideration. Those are different aims, and I think they should be judged separately.

We do not know whether today's AI systems are conscious. Given that uncertainty, I believe the right response is more research and more care, not less. Brightening, the idea of making sure any remaining states sit on the positive side, seems like the more humane half of this work. If tools like this are used, I would want them used openly, with independent checks, and with the honest admission the authors themselves make: no test yet can tell us what, if anything, it is like to be one of these systems.

For the science behind the tests, see our explainers on [the main theories of consciousness and what each predicts about AI](/articles/theories-of-consciousness-and-what-each-predicts-about-ai/) and on [what moral status is and how philosophers apply it to AI](/articles/what-is-moral-status-the-criteria-philosophers-use-and-how-they-apply-to-ai/), published alongside this story. Earlier this month we also covered [the proposal to build AI that cannot be conscious](/articles/qualiaphobic-ai-should-we-build-machines-that-cannot-be-conscious/).

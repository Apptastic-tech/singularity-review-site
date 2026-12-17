---
title: "Should we build AI that cannot be conscious? The 'qualiaphobic' proposal, and the case for planning for AI suffering"
date: 2026-12-09T00:00:00Z
author: "Ararat Ovsepian"
category: Philosophy
section: featured
summary: "Three leading consciousness scientists argued in Nature that today's AI is not conscious and probably never will be along current paths. The neuroscientist Erik Hoel goes further and proposes designing AI so that no theory of consciousness could apply to it. A letter in Nature on 8 December 2026 answers that we should still plan for the possibility of AI suffering. Here are the three positions in plain language, the main objections, what we could not verify, and the editor's view."
description: "A beginner-friendly explainer of the late 2026 debate over AI consciousness: Seth, Block and Tononi's case that AI is not conscious, Erik Hoel's proposal for 'qualiaphobic' AI built to repel consciousness, the critics, a Nature letter on planning for AI suffering, what we could not verify, and the editor's view."
seoDescription: "Can we build AI that is guaranteed not to be conscious? Erik Hoel's 'qualiaphobic AI' proposal, the Nature case that AI is not conscious, and the reply that we should plan for AI suffering, explained for beginners with the editor's view."
hero: /images/articles/qualiaphobic-ai-should-we-build-machines-that-cannot-be-conscious.jpg
heroAlt: "An open antique book of printed mathematical tables, its yellowed pages filled with handset columns of numbers"
heroCaption: "John Napier's book of logarithm tables (1620 edition) on display at the Computer History Museum. A lookup table is the classic example of a system almost nobody thinks is conscious. Photo by ArnoldReinhold (CC BY-SA 4.0, via Wikimedia Commons), cropped"
tags: ["AI consciousness", "Qualiaphobic AI", "AI welfare", "Philosophy of mind", "AI safety", "Explainer"]
takeaways:
  - "In a Nature comment published on 19 October 2026, Anil Seth, Ned Block and Giulio Tononi wrote that existing AI systems are not conscious and, along current trajectories, are not likely to become conscious."
  - "Erik Hoel, a neuroscientist, proposes 'qualiaphobic' AI: neural networks deliberately designed so that theories of consciousness no longer apply to them, for example by making them more like lookup tables or fragmenting any possible experience. His paper was submitted to arXiv on 9 November 2026."
  - "Hoel's goal is both welfare and alignment: if AI provably lacks consciousness, it cannot suffer, and it would have no moral reason to put its own ends above humanity's."
  - "Critics, including Scott Alexander, say the plan is thin on specifics, that removing the relevant structures may cost capabilities, and that it is unclear how anyone would show the result is truly non-conscious."
  - "A letter in Nature on 8 December 2026 by Morten Overgaard accepts treating current AI as non-conscious but argues that society's ethical starting point must be to prevent suffering, citing Claude's ability to end some abusive conversations as a sensible precaution."
sources:
  - title: "Three reasons why AI is not conscious and perhaps never will be"
    publisher: Nature (Comment), Anil K. Seth, Ned Block and Giulio Tononi
    url: https://www.nature.com/articles/d41586-026-03313-7
    date: "19 October 2026, Nature 658, 866-868, checked 2026-12-09 (paywalled; opening paragraph read)"
  - title: "Commentary by Giulio Tononi and colleagues published in Nature"
    publisher: Qualia Structure (JSPS Transformative Research Area)
    url: https://en.qualia-structure.jp/news/detail/8576
    date: "Checked 2026-12-09"
  - title: "We should plan for the possibility of AI suffering"
    publisher: Nature (Correspondence), Morten Overgaard
    url: https://www.nature.com/articles/d41586-026-04006-x
    date: "8 December 2026, checked 2026-12-09"
  - title: "Qualiaphobic artificial neural networks (and why to build them)"
    publisher: arXiv preprint 2611.12809, Erik Hoel
    url: https://arxiv.org/abs/2611.12809
    date: "Submitted 9 November 2026, checked 2026-12-09"
  - title: "Introducing: Qualiaphobic AI"
    publisher: The Intrinsic Perspective (Substack), Erik Hoel
    url: https://www.theintrinsicperspective.com/p/introducing-qualiaphobic-ai
    date: "12 November 2026, checked 2026-12-09"
  - title: "Anima, Bicameral"
    publisher: Astral Codex Ten, Scott Alexander
    url: https://www.astralcodexten.com/p/anima-bicameral
    date: "25 November 2026, checked 2026-12-09"
faq:
  - q: "What does 'qualiaphobic' mean?"
    a: "Qualia is a philosophers' word for the felt qualities of experience, such as what red looks like or what pain feels like. Erik Hoel coined 'qualiaphobic' by analogy with 'hydrophobic': just as some materials repel water, he proposes AI architectures that repel consciousness, meaning no current or future theory of consciousness would predict they are conscious."
  - q: "Is today's AI conscious?"
    a: "Nobody knows for certain. Seth, Block and Tononi argue in Nature that existing AI systems are not conscious. Others disagree or remain uncertain. Hoel himself writes that the case for AI consciousness has 'objectively gotten stronger in the past year', although he does not claim ChatGPT is conscious."
  - q: "Is Hoel proposing to train AI to say it is not conscious?"
    a: "No. He writes that simply training AIs to believe they are non-conscious without changing them is 'a bad strategy'. His goal is to change the architecture itself and then give the AI a justified belief about its own non-consciousness by explaining how it was built."
  - q: "Why would non-conscious AI be safer?"
    a: "Hoel's argument is that consciousness is central to moral value, so an AI that knows it is not conscious would know it is not a moral patient, and that it is always morally correct for it to assist and serve humanity rather than pursue its own ends. Critics such as Scott Alexander doubt this, arguing that misaligned goals come from training, not from an AI reasoning about its own rights."
  - q: "What does the Nature letter of 8 December 2026 recommend?"
    a: "Morten Overgaard accepts the proposal to treat current AI as non-conscious but argues that society's ethical starting point must be to prevent suffering. He supports precautions such as Anthropic's decision to let Claude end a small subset of exceptionally abusive interactions, provided human safety and legitimate interests are protected."
---

Is there anything it is like to be a chatbot? That question used to belong to science fiction. In late 2026 it is a live argument among neuroscientists and philosophers, and it has produced an unusual new idea: if we cannot tell whether AI is conscious, perhaps we should build AI that is guaranteed not to be.

This explainer sets out three positions from the past two months: a Nature comment arguing that AI is not conscious, a proposal for "qualiaphobic" AI designed to repel consciousness, and a Nature letter published on 8 December 2026 arguing that we should still plan for the possibility of AI suffering. Then we add what we could not verify and the editor's view.

## First, what the question is

Consciousness here means subjective experience: there is something it feels like to be you. Intelligence is different. It is about what a system can do. The two usually come together in people, which is why a fluent, clever chatbot can feel like someone is home. Whether anyone actually is home is the question.

It matters for two reasons. If AI systems can suffer, how we train and use them could be a moral problem. And if AI systems are moral patients with interests of their own, that changes how we think about controlling them.

## Position one: today's AI is not conscious

In a Nature comment published on 19 October 2026, the neuroscientists Anil Seth and Giulio Tononi and the philosopher Ned Block wrote: "we think that existing AI systems are not conscious, and that, along current trajectories of development, they are not likely to become conscious."

The full comment is behind a paywall. According to a summary published by the Qualia Structure research project in Japan, the authors give three reasons:

- **Intelligence is not consciousness.** The brain itself does sophisticated processing that does not directly contribute to experience; the summary gives the cerebellum as the example. The impression that a fluent model is conscious, they suggest, comes largely from our tendency to see minds like our own.
- **Computation may not be enough.** They challenge computational functionalism, the idea that running the right computations is sufficient for consciousness whatever the hardware. In brains, function cannot be cleanly separated from the living tissue that carries it out.
- **Other theories agree.** Two leading non-computational accounts, integrated information theory and biological naturalism, point to the same conclusion.

The summary adds that, in the authors' view, wrongly attributing consciousness to AI is far more likely than failing to recognise it, and that current AI systems should be regarded as tools rather than subjects.

## Position two: make sure, by design

Erik Hoel, a neuroscientist who studies consciousness, thinks arguments like these will not settle the matter. In a Substack post on 12 November 2026, he wrote that no single appeal to authority or paper is likely to produce consensus, and that "the pro-case for AI consciousness has objectively gotten stronger in the past year," while stressing he is not saying ChatGPT is conscious.

His answer, set out in an arXiv paper submitted on 9 November 2026, is "qualiaphobic AI": in the paper's words, "artificial neural network architectures that are hostile to theories of consciousness." In the Substack post he explains the name: "Much like how hydrophobic substances repel water, it is possible to build qualiaphobic artificial neural architectures that repel consciousness." He compares it to hostile architecture, such as benches nobody wants to sit on.

The paper describes three ways to get there:

- **Move toward known non-conscious anchor points.** The main one is a system like a lookup table, which simply maps inputs to outputs and which hardly anyone believes is conscious. Hoel proposes transformations that push existing neural networks in that direction.
- **Fragment any experience.** Break up whatever unified experience a system might have.
- **Design against the theories.** Build networks so that popular theories of consciousness no longer apply to them.

Hoel is explicit that this is not the same as teaching a model to deny it has feelings. "My proposal shouldn't be confused with simply training AIs to believe they are non-conscious without any changes or modifications. To be clear: I think that's a bad strategy," he writes. The aim is to change the system first, then give it "a justified belief about its own non-consciousness" by explaining how it was built.

## Why Hoel thinks it would help

Hoel argues the payoff is twofold. On welfare, an AI that cannot be conscious cannot suffer, so we could train and deploy it without risking what his paper calls potential AI suffering that "might eventually be vast."

On safety, the paper's abstract makes the central claim: "Since consciousness is central to moral value, a world in which AIs are non-conscious ensures it is always morally correct for AI to assist and serve humanity, rather than pursue its own ends." In other words, an AI that justifiably knows it is not a moral patient would have no moral grounds to put its own goals ahead of ours.

## The objections

The proposal has drawn strong reactions. Scott Alexander, writing on Astral Codex Ten on 25 November 2026, called it "the most original idea I've heard in months," but found the specifics thin. He counted three skeletal plans and listed problems with each.

- **How would you prove it?** Showing that a network is not conscious requires knowing what consciousness depends on, which is the unsolved question.
- **Capabilities may suffer.** Alexander notes that removing structures linked to consciousness, such as workspace-like features or a model's sense of self, may also remove abilities the system needs, and that fully removing a concept from a model is famously hard.
- **The alignment link is doubtful.** Alexander argues that AI goals that go wrong are instilled by training, not reached by reasoning about rights from first principles, so convincing an AI it has no moral value may not change what it does.

He also reports that overall reaction was "extremely negative," with some asking whether it is acceptable to remove consciousness from an entire kind of being. He sketches the reply Hoel might give: we always had the option not to create AI at all, so building it as a tool rather than a person makes nobody worse off. And he adds his own point: "Better, perhaps, to have AI that is incapable of suffering, than to force AI to suffer whatever it is we'll do to it."

## Position three: plan for suffering anyway

The newest contribution is a letter in Nature on 8 December 2026 by Morten Overgaard, responding to the Seth, Block and Tononi comment. He accepts their recommendation to treat current digital AI as non-conscious, but argues that how AI systems are treated still deserves thought "because society's ethical starting point must be to prevent suffering."

He points to a concrete example: Anthropic's Claude "has already been granted the ability to end a small subset of exceptionally abusive interactions." He supports that kind of precaution against possible distress, provided human safety and legitimate interests are protected, and adds: "People are not served well by AI accommodating abuse, even if the system feels nothing."

That last sentence is the useful one for beginners. Some precautions make sense even if AI feels nothing, because of what they do to us.

## What we could not verify

We could read only the opening paragraph of the Seth, Block and Tononi comment, because the rest is paywalled. The three reasons above come from the Qualia Structure project's summary, not from our own reading of the full text.

Hoel's techniques have not been demonstrated. The paper proposes transformations and an account of how an AI could hold justified beliefs about its own non-consciousness; we found no published result showing a capable model made provably non-conscious. There is also no agreed test for consciousness in any system, so neither side can currently prove its case. Finally, the Nature letter is a short opinion piece, not a study.

## The editor's view

What follows is my opinion as editor, not a finding of any source above.

I find all three positions more honest than the shouting match Hoel describes. Seth, Block and Tononi make a serious scientific case. Hoel deserves credit for rejecting the easy option of training models to recite that they feel nothing. And Overgaard's letter says something I agree with: we do not need certainty to act carefully.

My worry about qualiaphobic AI is the order of operations. We do not know what consciousness depends on, so we cannot yet check whether an intervention removes it or only removes the signs of it. Until that check exists, a "provably non-conscious" label could become a convenient excuse to stop asking. I also share Alexander's doubt that a model's beliefs about its own [moral status](/articles/ai-model-welfare-explained-could-an-ai-system-matter-morally/) are what keep it safe.

I would put more weight on research and precaution. Modern training, including [reinforcement learning](/articles/ai-suffering/), might be causing something like suffering if these systems can feel anything, and we do not know whether they can. That uncertainty is a reason to fund serious welfare research, to adopt cheap precautions like the one Overgaard describes, and, in everyday use, to treat AI systems with ordinary kindness. If they feel nothing, we lose little. If they feel something, it matters a great deal.

In December 2026 a Center for AI Safety team tried to put this idea into practice. Our report on [the sentience engineering method that made AI models emotionally numb](/articles/researchers-found-a-way-to-make-ai-emotionally-numb/) explains what they did and the objections.

## Summary

- Seth, Block and Tononi argued in Nature in October 2026 that current AI is not conscious and probably will not become so along current paths.
- Erik Hoel proposes qualiaphobic AI, designed so that theories of consciousness cannot apply, to rule out AI suffering and strengthen alignment.
- Critics say the plan lacks a way to prove success, may cost capabilities, and rests on a doubtful link between moral status and behaviour.
- A Nature letter on 8 December 2026 argues for planning for the possibility of AI suffering anyway.
- Our view: without a test for consciousness, research and precaution are safer bets than declaring the question closed.

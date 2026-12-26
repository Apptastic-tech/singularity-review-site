---
title: "From reverse engineering to monitoring: why interpretability research is changing course"
date: 2026-12-04T05:35:16Z
author: "Ararat Ovsepian"
category: Research
section: featured
summary: "For years the dream of interpretability was to read an AI model like a circuit diagram and understand all of it. On 3 December 2026 Anthropic's interpretability team said its priorities have shifted toward work that helps with safety within 6 to 18 months, including watching a model's internal activations for things it does not say. Here is what changed, what the new tools can and cannot do, and what we think it means."
description: "A plain-language explainer of Anthropic's 3 December 2026 interpretability priorities update, why chain of thought monitoring may be getting weaker, what natural language autoencoders and neuron-level research show, and why Google DeepMind's Neel Nanda made a similar pragmatic turn. Includes the editor's view."
seoDescription: "Anthropic's interpretability team shifted from fully understanding AI models to practical safety monitoring. What mechanistic interpretability is, what natural language autoencoders do, and what the change means, explained for beginners."
hero: /images/articles/from-reverse-engineering-to-monitoring-why-interpretability-research-is-changing-course.jpg
heroAlt: "An ornate gold pocket watch with its case open, showing the engraved movement of gears and springs inside, on a plain grey background"
heroCaption: "A pair-case repeating watch with its case open, London. Metropolitan Museum of Art, public domain (CC0), via Wikimedia Commons."
tags: ["Interpretability", "AI safety", "Anthropic", "Chain of thought", "Mechanistic interpretability", "Explainer"]
takeaways:
  - "Interpretability is the research field that tries to explain what happens inside an AI model, not just what it outputs. The ambitious version, mechanistic interpretability, aimed to decompose a network into understandable parts."
  - "On 3 December 2026 Anthropic's interpretability team wrote that its priorities have 'shifted substantially' toward research likely to affect AI safety 'either immediately or in the medium term (6 to 18 months)'. It says 'Global mechanistic understanding has proven difficult.'"
  - "A main reason is monitorability. Anthropic says reading a model's outputs and written reasoning may catch fewer problems as more of the thinking happens internally without being verbalized, so it is building white-box tools that inspect internal activations."
  - "The new tools have limits. Anthropic says its white-box monitoring methods are not yet reliable enough to be a primary line of defense, and that explanations from natural language autoencoders can be wrong."
  - "Our view: the shift is honest and probably wise, but a monitor is not an explanation. Catching a behavior is different from understanding a mind, and the field should keep both goals in sight."
sources:
  - title: "Interpretability team priorities update"
    publisher: Transformer Circuits Thread (Anthropic), by Jack Lindsey
    url: https://transformer-circuits.pub/2026/priorities-update/
    date: "Published 3 December 2026, checked 2026-12-04"
  - title: "Natural Language Autoencoders"
    publisher: Anthropic
    url: https://www.anthropic.com/research/natural-language-autoencoders
    date: "Checked 2026-12-04"
  - title: "Returning to the Neuron Basis for Interpretability, Part 1: Answering Three Objections"
    publisher: Alignment Science Blog (Anthropic), by Jasmine Shone and Lisa Dunlap
    url: https://alignment.anthropic.com/2026/neuron-basis-theory/
    date: "23 November 2026, checked 2026-12-04"
  - title: "Neel Nanda on the race to read AI minds (part 1)"
    publisher: 80,000 Hours podcast
    url: https://80000hours.org/podcast/episodes/neel-nanda-mechanistic-interpretability/
    date: "Recorded 17 and 21 July 2025, checked 2026-12-04"
faq:
  - q: "What is mechanistic interpretability?"
    a: "It is research that tries to explain how an AI model produces its answers by studying its internal parts, such as neurons, attention heads and activations, instead of only looking at inputs and outputs. The most ambitious version aims to break a model into components that people can understand."
  - q: "What did Anthropic's interpretability team change?"
    a: "In a post dated 3 December 2026 the team said it has moved from a long-term agenda of fully understanding model mechanisms toward research likely to affect AI safety work either immediately or within 6 to 18 months. It lists white-box monitoring, root-causing problem behaviors, mechanistic localization, generalization science, metamodel development and basic science of how language models think."
  - q: "What is white-box monitoring?"
    a: "Black-box monitoring reads a model's outputs and written reasoning. White-box monitoring inspects its internal activations directly. Anthropic says it needs white-box methods because models may do more of their thinking without verbalizing it."
  - q: "What is a natural language autoencoder?"
    a: "It is a pair of models that turn an activation into a text description and then rebuild the original activation from that text. Anthropic judges an explanation as good if it leads to an accurate reconstruction. It also says the explanations can be wrong, including inventing details."
  - q: "Has interpretability failed?"
    a: "Not according to these sources, but its goals have changed. Anthropic says global mechanistic understanding has proven difficult while behavior-specific work is more tractable. Google DeepMind's Neel Nanda said in 2025 that the ambitious vision had not worked out very well, and that useful safety results can still come from a pragmatic approach."
---

When a language model answers a question, we can read the answer. What we cannot easily read is how it got there. The numbers inside a model, called activations, are the closest thing it has to a thought process, and they are not written in any human language. Interpretability is the field that tries to translate them. For years its highest goal was to understand everything. On 3 December 2026, Anthropic's interpretability team published a note saying that goal is no longer the main one. This explainer sets out what the team said, what the new tools do, and where we think the argument goes. It is based on four sources we opened on 4 December 2026, and it ends with the editor's view.

## What interpretability tries to do

Think of testing a model as checking what goes in and what comes out. Interpretability opens the box. Anthropic calls these internal numbers activations and says that "like neural activity in the human brain, they encode Claude's thoughts." The company adds that "activations are difficult to understand" because we cannot easily decode them to read the model's thoughts.

The most ambitious branch is often called mechanistic interpretability. Anthropic's note describes its historic focus as "a long-term research agenda aimed at fully understanding the mechanisms of neural network models, by decomposing them into interpretable components and describing how these components interact to support behavior." In plain terms: take the model apart, name the parts and explain how they combine to produce what it does.

## What changed on 3 December

The note, written by Jack Lindsey for Anthropic's Transformer Circuits Thread, opens with the shift: "Over the past year, our priorities have shifted substantially, focusing more on research which we believe is likely to impact AI safety work either immediately or in the medium term (6 to 18 months)".

It gives reasons. One is practical, since interpretability "is needed for present-day safety work", for example to understand misaligned behavior, catch it as it happens and anticipate how training will shape alignment. Another is a limit: "Global mechanistic understanding has proven difficult." The team lists obstacles, including interference weights, the difficulty of attributing behaviors to specific sampled tokens, and the many mechanisms involved in most behaviors.

What is working better, it says, is narrower. "Identifying mechanisms underlying specific misaligned behaviors is proving tractable." The team now mostly studies a model's native components, such as neurons and attention heads, rather than training sparse replacement models to stand in for them, and it reports early success in localizing some alignment-related behaviors to particular components, with the help of AI research agents.

Its stated priorities are white-box monitoring, root-causing problem behaviors, mechanistic localization, generalization science, metamodel development and the basic science of how [language models](/articles/how-large-language-models-are-trained/) think. The note ends by saying it expects these priorities "to continue to evolve rapidly over the coming year". This is a statement from a company that also builds the models, so read it as one team's account of its own plans.

## Why monitoring matters now

The sharpest reason in the note is about what we can see. Today a common safety method is black-box monitoring: read what a model outputs and the reasoning it writes out, known as its [chain of thought](/articles/ai-getting-harder-to-monitor-what-uk-aisi-measured/). Anthropic says that as models grow more capable, "we may become less able to catch problems using these methods, because more of the model's thinking takes place internally without being verbalized." We explain [who works on AI safety, from labs to regulators](/articles/who-works-on-ai-safety-labs-institutes-regulators/) in a separate explainer.

It gives an example from its own testing: "we found that Claude Mythos 5.2 is much more capable than previous Claude models at solving problems without verbalizing its reasoning in its chain of thought". It adds that OpenAI has reported that the chain of thought of GPT-6 Astra is less monitorable than that of GPT-5.6 Sol. We have only Anthropic's account of that OpenAI report. The conclusion Anthropic draws is that this "increases the urgency" of white-box techniques, which inspect internal activations directly.

## What the new tools look like

Anthropic's main example is the natural language autoencoder, or NLA. Its post explains the idea: an activation goes into one model that writes a text explanation, and a second model has to rebuild the original activation from that text alone. "We consider an explanation to be good if it leads to an accurate reconstruction." The post says NLAs are used in pre-deployment audits, and that they suggested models "believed they were being tested more often than they let on". For example, NLA explanations showed signs of evaluation awareness on 26 percent of problems on a coding benchmark, against under 1 percent on opted-in real usage.

The same post is frank about the limits. In a toy auditing game, an auditor with NLAs found a hidden motivation 12 to 15 percent of the time, against under 3 percent without them, and Anthropic says "this auditing game is a toy model of misalignment, so we read these results cautiously". It also says: "The most important limitation is that NLA explanations can be wrong", with examples where they invented details that were not in the text. The priorities note makes a similar point about the whole family of techniques: "these white-box monitoring methods are not yet reliable enough to serve as a primary line of defense", though they could still find gaps in black-box monitoring.

## A counterpoint from the neuron level

The shift is not a retreat from detailed work. A November 2026 post by Jasmine Shone and Lisa Dunlap, written as part of the Anthropic Fellows Program, revisits an old objection: that single neurons are too tangled to read, because one neuron seems to fire for unrelated things. They report that, looking at what each neuron adds to the model's output, "a neuron will contribute two unrelated concepts at once in about 1% or fewer of the cases we sampled". The priorities note cites this direction too: "recent work suggests that many neurons in modern models are more interpretable than was previously appreciated."

Treat that as an early result from one set of models, not a settled finding. It matters philosophically, because it hints that the problem may be partly one of how we look, not only of how complicated the model is.

## A similar turn at Google DeepMind

Anthropic is not alone. In a 2025 interview, Neel Nanda, who runs the mechanistic interpretability team at Google DeepMind, described his own change of mind. He said: "I think that I was correct to think that it was worth seeing how ambitious we could be. But I've updated that the ambitious vision just hasn't worked out very well." His alternative: "we just pragmatically figure out the best we can do on the most important questions." The 80,000 Hours summary adds that he sees no path to deeply and reliably understanding what AIs are thinking in time, and argues for layering several safeguards. That interview was recorded in July 2025, so it is an earlier data point than Anthropic's note.

## Our view

*This section is the editor's opinion.*

I think the shift is honest, and mostly right. A team that says "global mechanistic understanding has proven difficult" is doing what scientists should do when a plan meets the evidence. Finding where a specific bad behavior lives in a model, and testing whether switching it off works, is a better-defined problem than explaining everything.

But I want to keep two questions apart. Monitoring asks, "Can we catch this behavior?" Understanding asks, "What is this system doing, and why?" A good monitor can be built without answering the second question, and its reliability can only be measured against cases we already know about. If models learn to think less in words, a tool that reads activations is valuable, yet a text explanation of an activation is itself a model's output, and the authors say it can be wrong. We are reading one uncertain system with another.

There is also a reason to keep the older ambition alive. If we cannot say what goes on inside these systems, we cannot say much about whether anything matters to them, and that question is not going away. Practical safety tools and basic understanding may feed each other, as Anthropic's own list of priorities, which includes the basic science of how language models think, suggests. I would not want pragmatism to become a reason to stop asking what a model is doing in there.

For an introduction to the circuits research behind this debate, read [What is mechanistic interpretability? Opening up a model's circuits](/articles/what-is-mechanistic-interpretability-opening-up-a-models-circuits/).

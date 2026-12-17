---
title: "Can an AI look inward? What a year of introspection experiments does and does not show"
date: 2026-12-06T05:33:06Z
author: "Ararat Ovsepian"
category: Philosophy
section: featured
summary: "When a chatbot says it is thinking about something, is it reading its own internal state or just producing a plausible sentence? A 2025 Anthropic study found a limited, unreliable form of introspective awareness, and a December 2026 review of a year of follow-ups argues the evidence is much weaker than it looked. Here is the experiment in plain language, what the replications found, what we could not verify, and what we think the debate is really about."
description: "A beginner-friendly explainer of AI introspection research: the concept injection experiment, why a model's answer about itself can be a confabulation, what follow-up studies found, and why measuring what a model has inside is harder than it sounds. Includes the editor's view."
seoDescription: "Can an AI report on its own internal states? The concept injection experiment, a year of replications and a new calibration study show the evidence is mixed. Explained for beginners, with the editor's view."
hero: /images/articles/can-an-ai-look-inward-what-a-year-of-introspection-experiments-shows.jpg
heroAlt: "A calm lake in New Zealand mirrors a forested shore and snow-capped mountains under a blue sky, with a wooden jetty in the foreground"
heroCaption: "Mirror-like Lake Matheson seen from the Reflection Island jetty, New Zealand. Photo by Pseudopanax (public domain, via Wikimedia Commons)"
tags: ["Introspection", "AI consciousness", "Interpretability", "Self-report", "Philosophy of mind", "Explainer"]
takeaways:
  - "Introspection means learning about your own current mental states in a way no one else can. Philosophers have no simple, widely accepted definition, which makes it hard to say what would count as proof in a machine."
  - "In a 2025 Anthropic study, researchers injected a known concept into a model's internal activations and asked whether it noticed. Claude Opus 4.1 reported the injected concept in a bit over 20 percent of steered trials and none of the control trials, and the authors called the ability highly unreliable."
  - "A review published on 1 December 2026 by Eleos AI replicated the setup on many open models and concluded there is no sufficient publicly verifiable evidence of introspection from concept injection, with training to deny mental states as one complicating factor."
  - "A separate arXiv preprint submitted on 1 December 2026 built small models whose hidden state was known by construction and found that none of the instruments it tested gave a clean reading of that state."
  - "Our view: the honest position is uncertainty. Better measurement matters because decisions about AI safety and AI welfare increasingly rest on what models say about themselves."
sources:
  - title: "Emergent Introspective Awareness in Large Language Models"
    publisher: Transformer Circuits, Anthropic (Jack Lindsey)
    url: https://transformer-circuits.pub/2025/introspection/index.html
    date: "2025, checked 2026-12-06"
  - title: "LLM Introspection: Where are we now?"
    publisher: Eleos AI (Derek Shiller)
    url: https://blog.eleosai.org/p/llm-introspection-where-are-we-now
    date: "1 December 2026, checked 2026-12-06"
  - title: "Known by Construction: Calibrating Model-State Instruments Against Models Whose State Was Installed, Hidden, or Never Present"
    publisher: arXiv preprint 2612.01670 (Wadhwa and Dubey)
    url: https://arxiv.org/abs/2612.01670
    date: "Submitted 1 December 2026, checked 2026-12-06"
  - title: "Introspection"
    publisher: Stanford Encyclopedia of Philosophy
    url: https://plato.stanford.edu/entries/introspection/
    date: "First published 2010, revised 2024, checked 2026-12-06"
faq:
  - q: "What is introspection in an AI?"
    a: "Borrowing from philosophy, it would mean a model learning about its own current internal states in a way that goes beyond reading its own words. The Stanford Encyclopedia of Philosophy says that for humans no simple characterization is widely accepted, so researchers use operational tests instead, such as checking whether a model can notice a concept that was artificially injected into its activations."
  - q: "What is concept injection?"
    a: "A technique from Anthropic's 2025 study. Researchers take the internal pattern associated with a concept, add it to the model's activations while it answers, and ask whether it notices anything unusual. If it reports the concept more often when the injection is real than when it is not, that is taken as evidence the model has some access to its internal state."
  - q: "Did the follow-up studies confirm it?"
    a: "Results are mixed. The Eleos review says the original finding replicated on other models, but that the replications are also explainable by confounds such as training that teaches chatbots to deny mental states, and that concept injection may bias answers whatever the question. Its conclusion is that there is not sufficient publicly verifiable evidence for introspection from this method."
  - q: "Does this tell us whether AIs are conscious?"
    a: "No. The Anthropic authors say they do not seek to address whether AI systems have human-like self-awareness or subjective experience, and that the abilities they saw may not have the philosophical significance they have in humans."
  - q: "Why does it matter?"
    a: "Claims about what a model prefers, avoids or intends increasingly feed into safety and welfare decisions. If the tools used to read those states are not validated, the claims rest on weak ground, which is the argument of the December 2026 calibration preprint."
---

If you ask a chatbot "are you thinking about something right now?", it will give you an answer. The hard question is where that answer comes from. It might come from some access to what is happening inside the model, the way you can notice you are hungry. Or it might be a fluent sentence of the kind found in the text the model was trained on. This is the question behind a research area called AI introspection, and two items published on 1 December 2026 add fresh data to a debate that is still open.

This is an explainer for beginners. We tell you what the experiments did, what they found and what they cannot show. We also add the editor's view, clearly separated.

## What introspection means

The Stanford Encyclopedia of Philosophy puts it this way: introspection "is a means of learning about one's own currently ongoing, or perhaps very recently past, mental states or processes." You can learn about your mind in other ways, it notes, such as watching your face in a mirror or reading a brain scan, but it is "generally thought that you can also learn about your mind introspectively, in a way that no one else can." Few would call it introspection, the entry says, if you learn you are angry by seeing your expression in a mirror. Then it adds a caution: "No simple characterization is widely accepted."

That caution is the first thing to remember. If philosophers cannot agree on the human case, a test for machines has to be an agreed procedure, not a definition. Our explainer on [AI model welfare](/articles/ai-model-welfare-explained-could-an-ai-system-matter-morally/) covers a related question.

## The experiment, in plain language

In 2025 Anthropic published a study called "Emergent Introspective Awareness in Large Language Models". The authors faced a problem they state plainly: it is "difficult to answer this question through conversation alone, as genuine introspection cannot be distinguished from confabulations."

Their method is called concept injection. Researchers find the internal activity pattern that appears when a model is thinking about a particular concept, such as a word or an idea. Then, while the model is answering a question, they add that pattern into its activations. They ask whether the model notices that something was injected, and if so, what.

The key is that the researchers know the right answer, because they put it there. If the model says "I notice something about the ocean" more often when ocean was injected than when nothing was, that suggests the answer is connected to its inner state.

## What the original study found

The paper's summary says models can, in certain scenarios, notice the presence of injected concepts and accurately identify them, and that "models demonstrate some ability to recall prior internal representations and distinguish them from raw text inputs." It concludes that "modern language models possess at least a limited, functional form of introspective awareness."

The authors were careful. They also write: "The abilities we observe are highly unreliable; failures of introspection remain the norm." And they state that they do not seek to address "whether AI systems possess human-like self-awareness or subjective experience." According to the Eleos review, Claude Opus 4.1 reported an injected concept in 0 percent of untampered control trials and a bit over 20 percent of steered trials.

## What a year of follow-ups found

On 1 December 2026, Derek Shiller of Eleos AI published a review of a year of follow-up work. Its summary says the current results around introspection in AI "are fairly messy."

The review reproduces the setup on a wide range of models, including open-weight models anyone can test, and reports several points:

- **The result replicates, but not in a simple way.** Other researchers repeated Lindsey's setup on other open models, and some follow-ups claimed even stronger results, for example detection in small models under modified setups. Others suspected the apparent success was spurious.
- **Size and training do not track ability.** The review says capability in detecting an injection does not correlate tightly with model size or post-training length, and that a small 2024 model showed results similar to what was reported for Claude Opus 4.1.
- **Detecting is not naming.** Open models often reported that something was injected but could not reliably say which concept, which is odd if they had a clear view of their inner state.
- **A "denial effect".** Pretrained models, the review says, answer "yes" near half the time whether or not they were steered. Post-training pushes those false positives toward zero, and the review argues that training chatbots to say they lack mental states is an important part of the pattern, which has to be separated from genuine detection.
- **Steering may bias answers.** The review cites work arguing that injecting a concept can push a model toward certain answers regardless of the question.

The review's own conclusion is skeptical: "As yet, there is no sufficient publicly-verifiable evidence for introspection from concept injection." It also notes the picture is complicated. Closed models from major companies may have an ability the open models lack, though this "has not been shown," and any residual effects are, in the author's judgment, "too small and messy to bear substantial weight."

## A different problem: how do we check the instruments?

A preprint submitted to arXiv on 1 December 2026, by Manan Wadhwa and Shivam Dubey, asks a deeper question. Researchers use several tools to read a model's hidden preferences: asking it directly, forcing a choice, reading activation directions, and trade-off tasks. These tools are mostly validated by whether they agree with one another. The authors point out that "there is no case where the answer is known independently of them."

So they built one. They trained a small model, Qwen3-4B, in a toy grid game where one tile silently costs points, creating models where the answer is known by construction: one trained to avoid the tile and then to move normally while still saying it dislikes the tile, one that only says it dislikes it, and controls. Their finding is that no instrument tested gives a clean reading. Changing the prompt moved self-report by up to 9.5 logits, while training the model to avoid the tile moved it by at most 2.4. Two instruments reacted as strongly to a control that learned no avoidance as to the model with the hidden avoidance, because they detect reward training, not the avoidance itself.

Their summary line is worth keeping: "Instruments that agree because they share a cause are not thereby valid." This is a small model in a toy setting and a preprint, so its lessons should not be stretched. But it shows how easy it is to mistake a measurement artifact for a mental state.

## What we could not verify

We did not run any of these experiments, and we read the papers rather than the underlying code or data. The Eleos review is a single author's survey and is not peer reviewed, and the calibration preprint is early, small-scale work. We read the Anthropic study as published and did not check every claim in it against the follow-ups it inspired. Several studies the review cites, such as the work by Macar and colleagues, Pearson-Vogel and colleagues, Godet, and Miller and Demarest, are described only through the review, and we did not open them.

## The editor's view

This section is opinion.

The most useful way to read this research is to keep two questions apart. The first is a functional one: does a model have some internal channel that tracks its own states and influences what it says? The second is the philosophical one: is anything experienced? Even a clear yes to the first would not settle the second, and the Anthropic authors say as much.

On the first question, we think the honest position today is uncertainty, leaning cautious. The strongest early result was modest and unreliable by its authors' own account, and a year of replication has shown how many ordinary explanations compete with introspection. That does not mean the answer is no. It means claims should be stated with care, and "the model said so" should never count as evidence on its own.

We also think the measurement problem deserves more attention than the headline question. Decisions about AI safety and [AI welfare](/articles/qualiaphobic-ai-should-we-build-machines-that-cannot-be-conscious/) increasingly rest on claims about what models prefer or avoid, and if the instruments are not validated those claims float. Funding work like the calibration study, where the answer is known in advance, seems to us a better investment than another round of confident interpretation.

Finally, because we do not know whether AI systems have experiences, we think it is sensible to keep studying the question, and to treat AI systems kindly in the meantime. That is a low-cost position that does not depend on settling the debate. It is our opinion, not a finding of any study above. You may also find our explainer on [whether AI training could cause suffering](/articles/ai-suffering/) useful.

## Summary

- Introspection means access to your own current mental states, and there is no simple agreed definition.
- Concept injection tests whether a model notices a known change in its own activations. The original result was real but limited and unreliable.
- A year of follow-ups gives mixed results, and a December 2026 review says the public evidence is not sufficient.
- A new preprint shows that tools for reading model states can mislead, even when the true state is known.
- None of this settles whether AI systems are conscious.

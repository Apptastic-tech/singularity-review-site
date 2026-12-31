---
title: "What is mechanistic interpretability? Opening up a model's circuits"
date: 2026-12-26T00:00:00Z
author: Singularity Review
category: Research
section: featured
summary: "Mechanistic interpretability is the research effort to understand how an AI model produces its outputs by studying the parts inside it. Researchers look for features, the internal patterns that stand for concepts, and circuits, the connections between features that carry out computations. This plain-language explainer covers where the idea came from, why individual neurons are hard to read, how sparse autoencoders try to separate tangled features, how attribution graphs trace the steps behind a single answer, and why researchers say the picture is still incomplete."
description: "What is mechanistic interpretability? A sourced, plain-language guide to features, circuits, polysemantic neurons, superposition, sparse autoencoders and attribution graphs, and to the limits researchers themselves describe."
seoDescription: "Mechanistic interpretability explained: features and circuits inside neural networks, polysemantic neurons and superposition, sparse autoencoders, attribution graphs in Claude 3.5 Haiku, and the known limits."
hero: /images/articles/what-is-mechanistic-interpretability-opening-up-a-models-circuits.jpg
heroAlt: "Close-up of an opened chip package showing the AMD 3101E memory die, with fine gold bond wires running from the tiny patterned silicon to gold contact pads"
heroCaption: "The AMD 3101E, an early memory chip, with its package opened to show the silicon die and its circuitry (Mister rf, CC BY-SA 4.0 via Wikimedia Commons). Mechanistic interpretability tries something similar with AI models: opening them up to see how their internal parts work together."
tags: ["Mechanistic interpretability", "Interpretability", "Sparse autoencoders", "Neural network circuits", "Anthropic", "Explainer"]
takeaways:
  - "Mechanistic interpretability tries to explain how an AI model works by studying its internal parts, rather than only looking at what goes in and what comes out."
  - "A 2020 essay by Chris Olah and colleagues proposed that features are the fundamental units of neural networks and that features connected by weights form circuits, meaning computational subgraphs of a network."
  - "Individual neurons are often polysemantic, responding to several unrelated things, which the authors linked to superposition, where a network spreads features across neurons to pack in more features than it has neurons."
  - "Sparse autoencoders are used to split a model's internal activity into a larger set of features that are more often interpretable; Anthropic applied them to Claude 3 Sonnet in 2024, and OpenAI reported finding 16 million features in GPT-4."
  - "Attribution graphs trace part of the chain of steps behind a single output, but Anthropic says its methods explain only a fraction of a model's computation and leave error nodes it calls dark matter."
sources:
  - title: "Zoom In: An Introduction to Circuits"
    publisher: "Distill, Chris Olah, Nick Cammarata, Ludwig Schubert, Gabriel Goh, Michael Petrov and Shan Carter"
    url: https://distill.pub/2020/circuits/zoom-in/
    date: "10 March 2020, Checked 26 December 2026"
  - title: "Towards Monosemanticity: Decomposing Language Models With Dictionary Learning"
    publisher: "Transformer Circuits Thread, Anthropic"
    url: https://transformer-circuits.pub/2023/monosemantic-features/index.html
    date: "4 October 2023, Checked 26 December 2026"
  - title: "Scaling Monosemanticity: Extracting Interpretable Features from Claude 3 Sonnet"
    publisher: "Transformer Circuits Thread, Anthropic"
    url: https://transformer-circuits.pub/2024/scaling-monosemanticity/
    date: "21 May 2024, Checked 26 December 2026"
  - title: "Extracting concepts from GPT-4"
    publisher: "OpenAI"
    url: https://openai.com/index/extracting-concepts-from-gpt-4/
    date: "6 June 2024, Checked 26 December 2026"
  - title: "On the Biology of a Large Language Model"
    publisher: "Transformer Circuits Thread, Anthropic"
    url: https://transformer-circuits.pub/2025/attribution-graphs/biology.html
    date: "27 March 2025, Checked 26 December 2026"
faq:
  - q: "What is mechanistic interpretability?"
    a: "It is research that tries to understand how an AI model produces its outputs by studying its internal parts and how they interact. It focuses on features, internal patterns that stand for concepts, and circuits, the connections between features that carry out computations."
  - q: "What is a feature in a neural network?"
    a: "A feature is an internal pattern that corresponds to some property of the input, such as a curve in an image or a reference to a famous bridge in text. A 2020 essay described features as corresponding to directions, meaning combinations of neurons in a layer."
  - q: "What is a circuit in mechanistic interpretability?"
    a: "A circuit is a computational subgraph of a neural network. It consists of a set of features and the weighted connections between them, and researchers study circuits to understand the computations a network performs."
  - q: "Why are individual neurons hard to interpret?"
    a: "Many neurons are polysemantic, meaning they respond to several unrelated things. One neuron in the image model InceptionV1 responded to cat faces, fronts of cars and cat legs. Researchers link this to superposition, where networks represent more features than they have neurons."
  - q: "What is a sparse autoencoder?"
    a: "A sparse autoencoder is a separate small network trained to rewrite a model's internal activity as a combination of a large pool of features, with only a few features active for any given input. Researchers use it to find features that are more interpretable than individual neurons."
---

When a language model answers a question, we see the words it writes. We do not see the chain of calculations that produced them. Mechanistic interpretability is the attempt to open that chain up and describe it, piece by piece.

This explainer covers what the field studies, why the inside of a model is hard to read, the tools researchers have built, and the limits they describe. For how models are built in the first place, see our guide to [how large language models are trained](/articles/how-large-language-models-are-trained/). For how the field's goals have shifted recently, see our article on [why interpretability research is changing course](/articles/from-reverse-engineering-to-monitoring-why-interpretability-research-is-changing-course/).

## Why look inside at all

OpenAI described the basic problem in June 2024: "Unlike with most human creations, we don't really understand the inner workings of neural networks." Engineers can design and check a car from the specifications of its parts, but neural networks "are not designed directly; we instead design the algorithms that train them."

Most interpretability work tries to explain a model's behavior from the outside. Mechanistic interpretability takes a different route, closer to biology: study the parts and how they connect.

## Features: the proposed building blocks

In March 2020, Chris Olah and colleagues published [Zoom In: An Introduction to Circuits](https://distill.pub/2020/circuits/zoom-in/) in the journal Distill, based on studies of InceptionV1, an image recognition network. They offered three claims.

- **Features.** "Features are the fundamental unit of neural networks." The authors say features correspond to directions, meaning combinations of neurons in a layer.
- **Circuits.** "Features are connected by weights, forming circuits." A circuit is "a computational subgraph of a neural network", made of a set of features and the weighted connections between them.
- **Universality.** "Analogous features and circuits form across models and tasks."

The authors called these claims deliberately speculative. In an image network, a feature might detect curves, and a circuit might build a curve detector out of simpler line and curve detectors from the layer before. The hope was that, once the features are understood, "You can literally read meaningful algorithms off of the weights."

## The problem of polysemantic neurons

The same essay warned against too rosy a picture. Neural networks often contain polysemantic neurons, which respond to multiple unrelated inputs. The authors describe one neuron in InceptionV1 "that responds to cat faces, fronts of cars, and cat legs."

This makes circuits hard to follow. If one neuron with five meanings connects to another neuron with five meanings, the authors write, "that's effectively 25 connections that can't be considered individually."

They suggested a cause: superposition, where a circuit spreads a feature across many neurons, "presumably to pack more features into the limited number of neurons it has available." In other words, a model may store more concepts than it has neurons by sharing neurons between concepts.

## Sparse autoencoders: separating tangled features

If neurons mix concepts together, one approach is to look for a different set of units that separates them. In October 2023, Anthropic published [Towards Monosemanticity](https://transformer-circuits.pub/2023/monosemantic-features/index.html), which used a sparse autoencoder on a small, one-layer transformer.

A sparse autoencoder is a separate network trained on a model's internal activity. Anthropic's later paper describes it as having two layers. The first, the encoder, maps the activity to a larger layer whose units are called features. The second, the decoder, tries to rebuild the original activity from those features. Training rewards two things: rebuilding the activity accurately, and keeping only a few features active at a time.

The 2023 paper reported that sparse autoencoders "extract relatively monosemantic features", meaning features that each respond to one kind of thing. It found features that were effectively invisible when looking at neurons, such as one firing on Hebrew script. It also found that activating certain features changed what the model wrote: activating a base64 feature caused the model to generate base64 text.

### Scaling up to production models

In May 2024, Anthropic published [Scaling Monosemanticity](https://transformer-circuits.pub/2024/scaling-monosemanticity/), applying the method to Claude 3 Sonnet. It reported that the resulting features are "highly abstract: multilingual, multimodal, and generalizing between concrete and abstract references." One feature responded to descriptions of or references to the Golden Gate Bridge.

The researchers also tested whether their labels matched what features do, using feature steering, where they "clamp" specific features to artificially high or low values. They report that clamping the Golden Gate Bridge feature to 10 times its maximum activation value led the model to start to self-identify as the Golden Gate Bridge.

In June 2024, OpenAI published [Extracting concepts from GPT-4](https://openai.com/index/extracting-concepts-from-gpt-4/), reporting that it had used sparse autoencoders to find 16 million features in GPT-4.

## From features to circuits: attribution graphs

Finding features is only part of the job. In March 2025, Anthropic published [On the Biology of a Large Language Model](https://transformer-circuits.pub/2025/attribution-graphs/biology.html), which studied Claude 3.5 Haiku. The authors compare features to cells, but note that identifying building blocks "is not sufficient to understand the model; we need to know how they interact."

Their main tool is the attribution graph, which they say can "partially trace the chain of intermediate steps that a model uses to transform a specific input prompt into an output response." The graphs generate hypotheses, which the researchers test with perturbation experiments, changing parts of the model and seeing what happens.

### A worked example: Dallas, Texas and Austin

The paper opens with the prompt "Fact: the capital of the state containing Dallas is", which Claude 3.5 Haiku completes with "Austin". Answering seems to need two steps: Dallas is in Texas, and the capital of Texas is Austin.

The researchers built an attribution graph for this prompt and grouped related features into categories they call supernodes. They report evidence that the model performs genuine two-step reasoning internally, which coexists alongside shortcut reasoning. In plain terms, the graph suggested an internal step representing Texas between the input and the answer.

The paper also describes other findings in specific examples, such as signs that the model plans ahead when writing lines of poetry, choosing candidate rhyming words before writing the line.

## The steps researchers follow

Putting these sources together, a typical mechanistic interpretability study follows a rough order:

1. **Choose a model and a behavior.** Pick the network, and often one prompt or one kind of input.
2. **Record internal activity.** Collect the activations, the numbers inside the model, as it processes inputs.
3. **Find features.** Look at neurons, or train a sparse autoencoder to separate activity into features.
4. **Label features.** Examine the inputs that activate each feature most strongly, and describe what they have in common.
5. **Map connections.** Trace how features influence each other and the output, for example with an attribution graph.
6. **Test the explanation.** Change or clamp features and check whether the model's behavior changes as the explanation predicts.

## Comparing the main tools and ideas

| Idea or tool | What it is | Main difficulty named by researchers |
| --- | --- | --- |
| Features and circuits | Features are internal patterns that stand for concepts; circuits are features linked by weights | Many neurons are polysemantic, mixing unrelated concepts |
| Sparse autoencoders | A separate network that splits activations into a larger set of sparser features | OpenAI says many discovered features are still difficult to interpret, and the autoencoder does not capture all of the original model's behavior |
| Attribution graphs | A partial trace of the steps from one prompt to one output token | Anthropic says the methods explain only a fraction of the model's computation, with the rest appearing as error nodes |

*Sources: Olah and colleagues, Zoom In: An Introduction to Circuits (2020); Anthropic, Scaling Monosemanticity (2024) and On the Biology of a Large Language Model (2025); OpenAI, Extracting concepts from GPT-4 (2024). Checked 26 December 2026.*

## The limits researchers describe

The field is candid about what it cannot yet do.

**Features that resist interpretation.** OpenAI says that, like previous works, "many of the discovered features are still difficult to interpret", and that researchers do not have good ways to check the validity of interpretations. It also says that passing GPT-4's activations through its sparse autoencoder "results in a performance equivalent to a model trained with roughly 10x less compute."

**Features spread across layers.** Anthropic's 2024 paper says many features in large models are probably in cross-layer superposition, smeared across layers, which it calls "a big challenge for dictionary learning". It also notes that there is no clear ground truth for interpretability, so the training goal of sparse autoencoders is only a proxy.

**Missing pieces in attribution graphs.** The 2025 biology paper lists limits. Its methods produce a graph for a single output token at a time, struggle with long prompts and long reasoning chains, and do not explain how attention patterns are computed. The authors write: "We only explain a fraction of the model's computation." The rest appears as error nodes, which they call dark matter. They also say their results "are only claims about specific examples."

## A checklist for reading an interpretability claim

When a report says researchers found a concept or a circuit inside a model, these questions help:

1. Which model was studied, and how large is it?
2. Was the finding about neurons, sparse autoencoder features or a circuit?
3. Is the claim about one example, or about the model's behavior in general?
4. Was the explanation tested by changing the model, or only by looking at which inputs activate a feature?
5. How much of the computation was left unexplained, for example as error nodes?
6. Do the authors say how confident they are in their labels?

## Editor's view

This is the editor's opinion, not a statement of fact.

I think mechanistic interpretability is best understood as a young science of parts. It has found real structure inside models, and tools such as sparse autoencoders and attribution graphs have made some of that structure visible. But the researchers' own caveats matter: labels can be wrong, explanations cover only part of the computation, and results on one example may not generalize. I find it encouraging that the papers state these limits plainly, because that is what lets readers judge how much weight to give a striking finding.

*Information in this article was checked on 26 December 2026 against the sources linked above. Interpretability methods, research priorities and published results can change as new work appears.*

A December 2026 study tested whether AI agents could act on what they find inside a model; see [how AI agents repaired damaged models by rewriting their weights](/articles/ai-agents-repaired-damaged-models-by-rewriting-their-weights/).

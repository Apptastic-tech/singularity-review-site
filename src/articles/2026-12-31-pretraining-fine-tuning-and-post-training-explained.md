---
title: 'Pretraining, fine-tuning and post-training: the stages of making an AI model'
date: 2026-12-31T05:54:04Z
author: Singularity Review
category: Research
section: featured
summary: 'How modern language models are built in stages: learning patterns from large collections of text, adapting to specific tasks, and being shaped by human or AI feedback.'
description: 'How modern language models are built in stages: learning patterns from large collections of text, adapting to specific tasks, and being shaped by human or AI feedback.'
seoDescription: 'How modern language models are built in stages: learning patterns from large collections of text, adapting to specific tasks, and being shaped by human or AI feedback.'
hero: /images/articles/pretraining-fine-tuning-and-post-training-explained.jpg
heroAlt: The circular Main Reading Room of the Library of Congress
heroCaption: Main Reading Room of the Library of Congress. Photo by Carol M. Highsmith (public domain, via Wikimedia Commons).
tags:
- AI training
- Pretraining
- Fine-tuning
- Post-training
- Large language models
- RLHF
takeaways:
- Pretraining teaches a model general patterns from a large amount of unlabeled data.
- Fine-tuning continues training a pretrained model on a smaller, more specific dataset.
- Post-training commonly refers to the steps that turn a base model into an assistant, including instruction tuning and preference training.
- The stages overlap in terminology, and research continues to examine how much each stage contributes.
sources:
- title: 'BERT: Pre-training of deep bidirectional transformers for language understanding'
  url: https://arxiv.org/abs/1810.04805
  publisher: arXiv
  date: 11 October 2018, checked 31 December 2026
- title: Language models are few-shot learners
  url: https://arxiv.org/abs/2005.14165
  publisher: arXiv
  date: 28 May 2020, checked 31 December 2026
- title: Training language models to follow instructions with human feedback
  url: https://arxiv.org/abs/2203.02155
  publisher: arXiv
  date: 4 March 2022, checked 31 December 2026
- title: 'LIMA: Less is more for alignment'
  url: https://arxiv.org/abs/2305.11206
  publisher: arXiv
  date: 18 May 2023, checked 31 December 2026
- title: 'Constitutional AI: Harmlessness from AI feedback'
  url: https://arxiv.org/abs/2212.08073
  publisher: arXiv
  date: 15 December 2022, checked 31 December 2026
- title: 'Direct preference optimization: Your language model is secretly a reward model'
  url: https://arxiv.org/abs/2305.18290
  publisher: arXiv
  date: 29 May 2023, checked 31 December 2026
faq:
- q: Is fine-tuning the same as post-training?
  a: Not exactly. Fine-tuning is a general method of continuing to train an existing model. Post-training usually refers to the collection of steps applied after pretraining, many of which are forms of fine-tuning.
- q: What is a base model?
  a: A base model is a model after pretraining and before later training that adapts it to follow instructions or behave as an assistant.
- q: Does a model learn new knowledge during post-training?
  a: The authors of the LIMA study argued that almost all knowledge in large language models is learned during pretraining, while a small amount of instruction data mainly teaches format and interaction. That is a research hypothesis supported by their experiments, not a universal rule.
- q: Do examples in a prompt change the model's weights?
  a: The GPT-3 paper showed that a model could perform tasks from examples given in its input without any updates to its weights. That differs from fine-tuning, which changes the model itself.
---

Modern language models are usually made in stages. Pretraining gives a model broad abilities by exposing it to a large collection of text. Fine-tuning continues its training on a narrower set of examples. Post-training is the broader name for the steps that follow pretraining, especially those that turn a base model into an assistant that follows instructions. The boundaries are not perfectly sharp, and researchers sometimes use the terms interchangeably.

Understanding the stages explains why two products built on similar models can behave differently, and why changing a model after its initial training is possible but limited. For a single narrative of the whole process, see our guide to [how large language models are trained](/articles/how-large-language-models-are-trained/).

## The stages at a glance

| Stage | Typical training signal |
| --- | --- |
| Pretraining | Patterns in large amounts of raw text, such as predicting missing or next words |
| Task fine-tuning | Labeled examples for a specific task, such as questions paired with answers |
| Instruction tuning | Demonstrations of good responses to a variety of instructions |
| Preference-based post-training | Rankings or critiques indicating which responses are better |

All of these stages change the model's weights, the numerical parameters that determine its outputs. What differs is mainly the data, the training objective and the purpose.

## Pretraining: learning from unlabeled text

Pretraining starts without requiring people to label every example. The training objective is derived from the text itself.

The 2018 BERT paper by Jacob Devlin and colleagues is a well-known example. BERT was pretrained on unlabeled text by learning from context on both sides of a word. The resulting model could then be fine-tuned with just one additional output layer for tasks such as question answering. The authors reported state-of-the-art results on eleven language tasks.

GPT-style models use a different objective: they predict the next piece of text given the preceding text. The 2020 GPT-3 paper described a model with 175 billion parameters trained in this autoregressive way. It showed that, as models grew, they could perform many tasks from instructions or a few examples included in the input, without any change to their weights.

That last point distinguishes prompting from training. When a user includes examples in a conversation, the model can adapt its response within that conversation. Its stored parameters remain the same unless a separate training process changes them.

A base model is capable, but it is not necessarily a helpful assistant. If given the beginning of a question, it may continue with more questions, because that is a plausible continuation in its training data. The InstructGPT researchers put the issue directly in 2022: making language models bigger does not inherently make them better at following a user's intent.

## Fine-tuning: adapting a general model

Fine-tuning takes a pretrained model and continues training it on a smaller dataset. The GPT-3 paper describes the preceding standard approach as pretraining on a large corpus followed by fine-tuning for a specific task, often with thousands or tens of thousands of task-specific examples.

Before large pretrained models became common, building a system for each task typically required much more task-specific work. Pretraining changed that by providing a shared starting point.

Fine-tuning can mean several things:

- **Task-specific fine-tuning**, where the model learns one job, such as classifying documents or answering questions in a particular format.
- **Domain adaptation**, where further training exposes the model to text from a field such as law or medicine.
- **Supervised instruction tuning**, where the model learns from examples of instructions and desirable responses.

The term is therefore broader than any single stage. Some fine-tuning happens as part of a developer's post-training pipeline, and some happens later when another organization adapts a released model.

## Post-training: making an assistant

Post-training generally refers to everything done to shape a base model before it is released as an assistant. The InstructGPT paper describes a sequence that became highly influential.

1. Human labelers wrote demonstrations of desired behavior, and the model was trained on those demonstrations through supervised fine-tuning.
2. Labelers ranked several model outputs for the same prompt. These rankings were used to train a reward model.
3. The language model was further optimized against that reward model using reinforcement learning from human feedback.

The results showed how much this stage could change perceived quality. In the authors' evaluations, outputs from a 1.3 billion parameter InstructGPT model were preferred to those from the 175 billion parameter GPT-3. The authors also reported improvements in truthfulness and reductions in toxic output, while noting that the models still made simple mistakes. Our explainer on [reinforcement learning from human feedback](/articles/what-is-rlhf-and-how-does-human-feedback-shape-a-chatbot/) covers this method in more detail.

## Variations on preference training

Human rankings are not the only source of feedback.

**Constitutional AI**, described by Anthropic researchers in December 2022, uses a written list of principles. In its supervised phase, the model critiques and revises its own responses according to those principles, and is then fine-tuned on the revisions. In its reinforcement learning phase, an AI model judges which of two responses is better. The authors call this reinforcement learning from AI feedback.

**Direct preference optimization**, introduced in 2023, simplifies preference training. Its authors noted that standard reinforcement learning from human feedback is complex and often unstable. They proposed a method that optimizes the language model directly on preference data, avoiding a separate reinforcement learning loop.

| Method | Source of preference information |
| --- | --- |
| Reinforcement learning from human feedback | People rank model responses |
| Constitutional AI | AI critiques and comparisons guided by written principles |
| Direct preference optimization | Preference data used directly to train the model |

These methods share a goal: to shift the model's behavior toward responses that evaluators prefer. They differ in who or what provides the judgment and in how the optimization is carried out.

## How much does each stage contribute?

The 2023 LIMA study tested how far a model could go with very little instruction data. The researchers fine-tuned a 65 billion parameter LLaMA model on only 1,000 carefully curated prompts and responses, without reinforcement learning or human preference modeling.

In a controlled human study, LIMA's responses were equivalent or preferred to GPT-4 in 43 percent of cases. The authors concluded that almost all of a language model's knowledge is learned during pretraining, and that limited instruction data teaches the model which format to use when interacting with users.

That finding is influential but should be read within its scope. LIMA was one experiment with one model, and later post-training methods have pursued more ambitious goals. Our article on [how reasoning models work](/articles/how-reasoning-models-work-test-time-compute-and-chains-of-thought/) discusses training aimed at extended problem solving.

## A hypothetical example through the pipeline

Imagine a model that receives the input: "Explain why leaves change color in autumn."

- After **pretraining**, the model has absorbed language patterns and information about seasons. It might produce a reasonable explanation, or it might continue with a list of similar questions.
- After **instruction tuning**, it is more likely to recognize the input as a request and give a direct explanation.
- After **preference training**, its explanation may be adjusted to be clearer, better organized or more appropriately cautious.

The example is simplified. Real models do not divide their abilities into completely separate compartments, and each stage can affect behavior learned in earlier ones.

## Advantages and limits of each stage

Pretraining learns from enormous quantities of text without manual labels, but it does not by itself make a model follow instructions reliably. Supervised fine-tuning shows the model concrete examples of desired responses, and its quality depends on the examples collected. Preference training uses comparisons between responses, which can be easier to provide than ideal demonstrations, although preferences may be inconsistent or only approximate what people want.

The Constitutional AI and LIMA papers illustrate two different ways researchers have tried to reduce reliance on large amounts of human labeling. LIMA used a small, carefully selected dataset. Constitutional AI replaced human labels for harmfulness with AI-generated critiques based on written principles. Neither removed pretraining from the process.

The order of stages also affects how researchers interpret a model's behavior. If an assistant refuses a request or answers in a particular format, that behavior may result largely from post-training. If it recalls a fact about history or continues a passage in a rare language, that ability is more likely to have originated in pretraining. In practice, attributing a specific output to one stage is difficult, because later training modifies the same weights that earlier training produced.

## What comes after, or instead of, these stages

The usual pipeline is still evolving. In December 2026, a preprint examined AI agents that [repaired other models by directly rewriting their weights](/articles/ai-agents-repaired-damaged-models-by-rewriting-their-weights/), without conventional training. The authors proposed such edits as a possible complement to training, while reporting limited evidence that the edits created new reasoning skills.

For now, pretraining, fine-tuning and post-training remain the main framework for describing how a language model is made. Pretraining establishes most of the model's general capabilities. Fine-tuning adapts those capabilities to particular tasks. Post-training shapes the result into something that responds to users' instructions and preferences. Because each stage depends on the one before it, a change in any of them can alter the final system.

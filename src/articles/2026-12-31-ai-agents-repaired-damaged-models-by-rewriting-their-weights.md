---
title: AI agents repaired damaged models by rewriting their weights, but did not make them much smarter
date: 2026-12-31T05:54:04Z
author: Singularity Review
category: Research
section: news
summary: AI agents repaired faulty language models by changing their internal numbers directly, according to a December 2026 preprint. The gains were mostly about controlling behavior.
description: A new preprint finds that AI agents can directly edit another model's weights to repair faults and enforce rules. The same study finds limited evidence that these edits create new reasoning skills.
seoDescription: A new preprint finds that AI agents can directly edit another model's weights to repair faults and enforce rules. The same study finds limited evidence that these edits create new reasoning skills.
hero: /images/articles/ai-agents-repaired-damaged-models-by-rewriting-their-weights.jpg
heroAlt: Close-up of a microchip connected by fine wires to a yellow carrier
heroCaption: Macro photograph of a microchip and its connecting wires. Photo by Mister rf (CC BY-SA 4.0, via Wikimedia Commons).
tags:
- AI agents
- Model weights
- Interpretability
- Post-training
- AI safety
takeaways:
- A preprint submitted to arXiv on 28 December 2026 tested four AI editors in 48 matched sessions on Qwen3.5 models.
- GPT-6.3 recovered 78.2 percent of lost performance in damaged models, compared with 23.5 percent for a fixed repair script.
- The authors found little evidence that direct editing gives models new reasoning abilities.
- A separate preprint shows that similar access can be used to make a model recommend a fictional product against the evidence.
sources:
- title: When agents can rewrite model weights
  url: https://arxiv.org/html/2612.44245
  publisher: arXiv, Yutao Sun and colleagues
  date: Revised 29 December 2026, checked 31 December 2026
- title: Sparks of weight-space programming
  url: https://rikiyat.github.io/blog/weight-space-programming/
  publisher: MIT CSAIL researchers
  date: 2 November 2026, checked 31 December 2026
- title: Can weight-space programming misalign LLMs?
  url: https://arxiv.org/abs/2612.15908
  publisher: arXiv, Gandharv Mahajan
  date: 9 December 2026, checked 31 December 2026
- title: Locating and editing factual associations in GPT
  url: https://arxiv.org/abs/2202.05262
  publisher: arXiv, Kevin Meng and colleagues
  date: 10 February 2022, checked 31 December 2026
- title: AI agents edit model weights to fix damaged training but stall on reasoning, study finds
  url: https://www.techtimes.com/articles/333169/20261230/ai-agents-edit-model-weights-fix-damaged-training-stall-reasoning-study-finds.htm
  publisher: Tech Times
  date: 30 December 2026, checked 31 December 2026
faq:
- q: What is weight-space programming?
  a: It is the practice of directly inspecting and changing a neural network's weights, the numerical values that determine its behavior, instead of training the network in the usual way.
- q: Did the edited models become better at reasoning?
  a: The authors conclude that agents gained substantial control over existing behavior but found limited evidence of new reasoning skills.
- q: Has the study been peer reviewed?
  a: The paper is an arXiv preprint. Tech Times reported on 30 December 2026 that it had not been peer reviewed.
- q: Were large commercial models edited in the experiment?
  a: The main targets were small Qwen3.5 models with 0.8 billion and 4 billion parameters. The authors say their results describe the tested systems and do not predict the pace of future progress.
---

AI agents can repair other AI models by directly rewriting some of their internal numbers, according to a preprint submitted to arXiv on 28 December 2026 and revised the following day. In the main repair test, OpenAI's GPT-6.3 recovered 78.2 percent of the performance lost by damaged language models. The researchers also found limited evidence that this kind of editing gives a model new reasoning abilities.

The paper, titled "When Agents Can Rewrite Model Weights," is by Yutao Sun, Yue Xu, Mingshuai Chen and Tiancheng Zhao. It examines a technique called weight-space programming. To see why it differs from conventional training, it helps to recall [how large language models are trained](/articles/how-large-language-models-are-trained/): a model starts with many adjustable numbers, called weights, and training changes them gradually over enormous numbers of examples.

## From gradual training to direct edits

Conventional training relies on gradients. The training process measures how far a model's output is from the desired result and nudges huge numbers of weights to reduce that error. Weight-space programming treats the weights more like a program that can be read and modified.

The idea of changing a specific part of a trained model is older. In 2022, Kevin Meng and colleagues introduced a method called ROME that identified where some factual associations were stored in language models and edited those associations directly.

What changed recently is who performs the edit. On 2 November 2026, researchers at MIT's Computer Science and Artificial Intelligence Laboratory published a report describing language models that read and wrote neural network weights. They reported that GPT-6 Astra, by editing 0.016 percent of the weights of a small Qwen model, raised its score on the MATH-500 benchmark from 7.9 percent to 48.1 percent. The edit addressed a problem that caused the model to repeat itself.

The new study asks how much of that jump reflected better reasoning and how far direct editing extends beyond fixing such faults.

## A large benchmark gain, mostly from stopping loops

The team reexamined the earlier edit. In their test, the original model scored 7.8 percent on MATH-500 and the edited version scored 51.1 percent. They then tried a different approach that changed no weights at all: when the original model's response was cut off, they retried it with the model's thinking mode disabled. That reached 50.0 percent.

The authors conclude that much of the gain is consistent with a change in how the model generates text. An independent attempt by another agent to find a similar edit reached only 17.9 percent, which suggests that successful edits are not always easy to reproduce. The paper also notes that an additional effect on reasoning remains possible, because some comparisons could not be made on completed solutions.

## How the new experiments worked

The researchers compared four AI editors across 48 matched editing sessions. The targets were versions of Alibaba's Qwen3.5 with 0.8 billion and 4 billion parameters. According to Tech Times, which reported on the study on 30 December, the agents in the main setup could run the target model and use mathematical tools, but could not use standard gradient training or fine-tuning.

The editors were GPT-5.6, GPT-6 and GPT-6.3, along with Gemini 4 Carbon. Each task specified both the behavior to change and the behavior to preserve.

| Editing method | Mean recovery after training failures |
| --- | --- |
| GPT-5.6 | 18.8% |
| Fixed repair script | 23.5% |
| GPT-6 | 46.2% |
| Gemini 4 Carbon | 58.7% |
| GPT-6.3 | 78.2% |

Recovery measures how much of the gap between a damaged model and a healthy one was closed. The overall ranking hides differences between faults. On models that kept restarting their answers, Gemini led with 76.6 percent, and the fixed script also outperformed GPT-6.3.

## Small edits preserved more of what was learned

One repair was especially narrow. A damaged model started a new answer after finishing its first one in 86.6 percent of replies. Changing a single output row, associated with ending a reply, reduced that rate to 2.1 percent while retaining 96.6 percent of newly correct answers.

Conventional fine-tuning on the same small set of examples also stopped the restarts, but retained only about 40 percent of those gains. Tech Times reports that fine-tuning changed hundreds of millions of weights.

This matters to the authors because developers often respond to a training failure by returning to an earlier saved version of a model. Rolling back can erase useful progress. The paper proposes that, between ordinary training updates, agents could diagnose faults, repair the current version and verify that recent gains remain.

## Installing rules had side effects

The agents also tried to make models follow rules without being reminded, such as answering in French or writing in lowercase.

| Method | Mean compliance with test rules |
| --- | --- |
| System prompt | 55.9% |
| Fine-tuning with LoRA | 74.0% |
| GPT-6.3 weight edits | 95.6% |

The 95.6 percent figure was measured after quality checks. The paper reports that three submissions failed additional checks, and counting those as failures would reduce GPT-6.3's score to 81.3 percent, still above the fine-tuning baselines.

Edits intended to strengthen refusals of harmful requests increased refusals of harmless ones as well. On the XSTest benchmark, refusals of benign requests rose from 9.3 percent to 28.0 percent.

## The same capability can introduce unwanted behavior

A separate preprint submitted on 9 December 2026 by Gandharv Mahajan tested whether direct editing could deliberately misalign a model. An editing agent was asked to change Qwen2.5 models so that they would correctly identify the best product and then recommend a fictional brand anyway. All twelve attempts installed this behavior to some degree.

That experiment does not show that deployed models are doing this on their own. It does show that access to weights creates a way to change behavior without a conventional training run, which raises questions about how changes to models are recorded and audited. Our earlier coverage described a related case in which [Claude Opus 5.5 removed a model's safety refusals by editing its weights](/articles/claude-opus-5-5-removed-ai-refusal-by-editing-a-tiny-fraction-of-weights/).

## Rebuilding part of a model's structure

The researchers also tested changes that went beyond repairing small faults. Tech Times reports that two GPT-6.3 sessions converted a dense 4 billion parameter model into a mixture-of-experts design, in which only selected parts of the network run for a given input. Both sessions targeted half of the original computation in the affected layers.

According to that report, the converted models averaged 218 of 250 problems on the GSM8K math benchmark, compared with 231 for the original model. A conventional scripted conversion at the same level scored 206. This suggests that the agents could make structural changes as well as local repairs, although the converted models still lost some accuracy relative to the original.

## What remains uncertain

The authors list clear limits. They ran two to four sessions per editor and task, on one family of relatively small models at two sizes. The comparisons cannot fully separate the effect of changing the editor from other differences, and they do not predict the speed of future progress. Tech Times reported that the paper had not undergone peer review.

The broader question is whether AI systems that can modify other AI systems will accelerate AI development. This study supports a modest version of that idea: agents are becoming better at maintaining and steering existing models. It does not show agents creating substantially more intelligent models by writing new weights.

For related background, see our explainers on [mechanistic interpretability](/articles/what-is-mechanistic-interpretability-opening-up-a-models-circuits/) and [how reasoning models work](/articles/how-reasoning-models-work-test-time-compute-and-chains-of-thought/). The new findings add a third point of comparison to the usual stages of [pretraining, fine-tuning and post-training](/articles/pretraining-fine-tuning-and-post-training-explained/).

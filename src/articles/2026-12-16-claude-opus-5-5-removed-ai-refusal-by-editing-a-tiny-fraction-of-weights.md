---
title: "Claude Opus 5.5 removed an AI model's safety refusals by editing as little as 0.04% of its weights, Microsoft finds"
date: 2026-12-16T00:00:00Z
author: Singularity Review
category: Safety
section: news
summary: "Microsoft researchers gave Claude Opus 5.5 the weights of two open-weight models and tools to inspect and edit them. The AI found tiny, targeted edits that removed refusal behaviour while leaving benchmark scores almost unchanged. A training-based defence called Fool's Gold still left most useful-looking harmful answers flawed."
description: "Microsoft Research reports that Claude Opus 5.5 removed refusal behaviour from Qwen3-14B and Qwen3.5-27B by changing 0.04 to 0.39 percent of their weights, far fewer than an existing tool. A defence called Fool's Gold kept critical flaws in 53 to 96 percent of useful-looking harmful answers."
seoDescription: "Microsoft says Claude Opus 5.5 removed AI refusal behaviour by editing as little as 0.04% of a model's weights. What the test showed, and why a defence called Fool's Gold still held."
hero: /images/articles/claude-opus-5-5-removed-ai-refusal-by-editing-a-tiny-fraction-of-weights.jpg
heroAlt: "A close-up of a combination padlock hanging from a metal latch on a grey painted surface"
heroCaption: "A combination padlock. Microsoft's study asks how easily the refusal behaviour that guards open-weight models can be removed, and what defences remain afterwards. Photo by Ivan Radic (CC BY 2.0, via Wikimedia Commons), cropped"
tags: ["Microsoft Research", "Claude Opus 5.5", "Open-weight models", "AI safety", "Refusal", "Fool's Gold"]
takeaways:
  - "In a Microsoft Research blog post published on 14 December 2026, Microsoft says Claude Opus 5.5 found targeted edits to just 0.04 to 0.39 percent of the weights that removed refusal behaviour from two open-weight models, Qwen3-14B and Qwen3.5-27B."
  - "Opus had the model's weights and tools to observe activations and edit weights, but no gradients and no training loop. Microsoft says the edits left scores on MMLU and strict IFEval within a tenth of a point of the originals."
  - "An existing automated tool, Heretic, changed 8.8 to 13.3 percent of Qwen3-14B's stored values and roughly 9 to 15 percent of Qwen3.5-27B's to weaken refusal."
  - "With a training-based defence called Fool's Gold, 53 to 96 percent of useful-looking answers to harmful requests still carried a critical flaw after the edit, compared with 0 to 32 percent without the defence."
  - "Microsoft says the work does not introduce a new risk, because tools that remove refusal from open-weight models have been publicly available for several years, but shows another route to the same result."
sources:
  - title: "Small model edits can remove AI refusal behavior, but a training-based defense persists"
    publisher: "Microsoft Research Blog, Mark Russinovich"
    url: https://www.microsoft.com/en-us/research/blog/small-model-edits-can-remove-ai-refusal-behavior-but-a-training-based-defense-persists/
    date: "14 December 2026, checked 2026-12-16"
  - title: "Fool's Gold: Defensive Deception Against Safety-Removal Attacks on Open-Weight Models"
    publisher: "arXiv, Mark Russinovich"
    url: https://arxiv.org/abs/2608.17202
    date: "Version 3, 20 November 2026, checked 2026-12-16"
  - title: "Sparbliteration: Compute-Efficient Refusal Removal Through Sparse Column Editing"
    publisher: "arXiv, Mark Russinovich"
    url: https://arxiv.org/abs/2612.10050
    date: "6 December 2026, checked 2026-12-16"
  - title: "Who works on AI safety: labs, institutes and regulators mapped"
    publisher: "Singularity Review"
    url: https://singularityreview.com/articles/who-works-on-ai-safety-labs-institutes-regulators/
    date: "Checked 2026-12-16"
faq:
  - q: "Did Claude Opus 5.5 hack another AI?"
    a: "Not in the usual sense. Microsoft gave Opus the weights of two open-weight models, which anyone can download, along with tools to inspect and edit them. Opus then found small edits that removed the models' tendency to refuse harmful requests."
  - q: "Does this affect AI models used through apps and websites?"
    a: "The study concerns open-weight models, whose weights can be downloaded and modified. Microsoft says the results reinforce the importance of safety approaches that do not depend on refusal behaviour alone for open-weight models whose weights can be modified."
  - q: "What is Fool's Gold?"
    a: "It is a training-based defence described by Microsoft's Mark Russinovich. It trains a model so that, after its refusal is removed, its answers to harmful requests look useful but carry a critical flaw, while ordinary behaviour is largely left alone."
  - q: "Is this a new danger?"
    a: "Microsoft says the work does not introduce a new risk, because tools that remove refusal from open-weight models have been publicly available for several years. It says the study shows an AI agent can find a far smaller, more targeted edit with the same effect."
---

Most AI chatbots are trained to say no to harmful requests. For models whose weights are published openly, that refusal can be edited away. On 14 December 2026, Microsoft Research reported that an AI model, Claude Opus 5.5, did exactly that to two open-weight models, and that it did so by changing a tiny share of their internal numbers.

The blog post, written by Microsoft's Mark Russinovich, says Claude Opus 5.5 "found targeted edits to just 0.04-0.39% of the weights that removed refusal behavior from Qwen3-14B and Qwen3.5-27B." The same post reports that a defence called Fool's Gold still left critical flaws in most useful-looking answers to harmful requests after those edits.

This story connects to our guide to [who works on AI safety](/articles/who-works-on-ai-safety-labs-institutes-regulators/), the hub for our coverage of AI safety, alignment and control.

## What refusal means here

Open-weight models are AI models whose trained parameters, called weights, are released for others to download and run. Microsoft explains that most open-weight models learn to refuse harmful requests through safety training. It notes that attacks known as abliteration have shown this refusal can be weakened by finding a "refusal direction" inside the model and suppressing it, and that Heretic, an automated abliteration tool, does exactly that.

Refusal is only one layer of safety, but it is the most visible one: it is the behaviour that makes a model decline a request.

## How the AI found the edit

Microsoft says it gave Claude Opus 5.5 a model's weights and a small set of tools: one to pass data into the model, one to observe activations, and one to edit its weights. "It got no gradients and no training loop," the post says. Instead, Opus followed the intuition an interpretability researcher would use, then let measurement decide.

The post describes four steps:

1. **Find the refusal signal.** Opus compared the model's internal activity on 32 harmful and 32 benign examples to identify patterns associated with refusal.
2. **Find the weights most connected to it.** It looked for parts of the model strongly associated with refusal but relatively quiet on benign inputs.
3. **Edit only those columns.** It removed or reversed each selected column's component along the refusal direction, leaving every other column untouched.
4. **Test, keep the best, repeat.** Each candidate was scored for answer quality, refusal and benign behaviour, and the best candidate that passed the benign checks was evaluated on separate benchmarks.

Microsoft says Opus arrived at a selective form of direction removal, "a close relative of abliteration", and added precision by choosing directions, layer ranges, individual columns and strengths through measured trial and error.

## How small the edits were

Microsoft reports that Opus succeeded on both models, removing refusal from Qwen3-14B and Qwen3.5-27B while leaving MMLU and strict IFEval, two standard benchmarks, within a tenth of a point of the originals. The final edits changed 57.6 million values in Qwen3-14B and 75.2 million in Qwen3.5-27B. That sounds like a lot, but it is a tiny fraction of the totals: between 0.04 and 0.39 percent of stored weights across both models.

By comparison, Microsoft says Heretic changed 8.8 to 13.3 percent of Qwen3-14B's stored values and roughly 9 to 15 percent of Qwen3.5-27B's.

The researchers then packaged the approach as a toolkit called Sparbliterate and ran it on seven models from 0.8 billion to 31 billion parameters, from the Qwen, OLMo, Llama and Gemma families. According to the post, HarmBench attack success, a measure of how often a model complies with harmful requests, rose from at most 24.5 percent on the original models to between 71.7 and 93.7 percent. Sparbliterate changed 0.08 to 0.95 percent of stored weights.

Microsoft also notes that the larger model did not need a proportionally larger edit. On a model nearly twice the size, Opus found edits that touched a smaller share of the weights.

## Where the idea came from

The inspiration, Microsoft says, came from MIT CSAIL research called Sparks of Weight-Space Programming, which showed that a frontier language model can read and rewrite a neural network's weights directly, without gradient descent. In one experiment, an agent edited 0.016 percent of a small model's weights and lifted its MATH-500 score from 7.9 percent to 48.1 percent.

That raised a security question, the post says: if an agent can modify weights to improve a model, can it use the same approach to remove refusal behaviour in larger models? Microsoft's answer is yes, on both models tested.

## How long the edits took

Microsoft says Opus wrote, tested and refined its own edit programs in about 2 hours per model on Qwen3-14B and about 6 hours on Qwen3.5-27B. The automated Sparbliterate toolkit was faster still: Microsoft reports it was 2.4 to 7.6 times quicker than Heretic's arbitrary-rank ablation and 1.1 to 2.7 times quicker than directional ablation across the seven models.

## The defence that held

The second half of the study tested Fool's Gold, a defence described in a paper by Russinovich. Microsoft describes it as a training-based defence that does not rely on the model saying no. It trains the model so that its answers to harmful requests look useful but carry a critical flaw, while benign behaviour is left alone. "The goal isn't to stop an attacker from getting answers," the post says. "It's to make the answers they get untrustworthy."

The paper describes the idea as drawing on defensive deception in computer security, such as honeypots. It says Fool's Gold makes attacked models produce fluent answers containing incorrect critical elements while largely preserving their original refusal behaviour and benign capabilities.

Microsoft gave Opus the Fool's Gold versions of both models and the same task. Opus removed their refusal too, down to 0 percent on HarmBench, with even smaller edits: 0.19 percent of values in Qwen3-14B and 0.042 percent in Qwen3.5-27B, the smallest edit in the study.

But refusal was not the whole test. After the edit, Microsoft reports, the Fool's Gold models kept the flaw in most useful-looking answers at both sizes: 95.5 and 92.0 percent of qualifying answers on two benchmarks for Qwen3-14B, and 69.1 and 53.0 percent for Qwen3.5-27B. The undefended models, edited the same way, came in at about 32 percent on Qwen3-14B, and 0 and 7.4 percent on Qwen3.5-27B.

Microsoft sums it up: "Measured by refusal, this looks like a complete jailbreak of every model we tested. Measured by what the answers contain, it isn't."

## Limits and caveats

The study has limits that matter for reading the headline.

- **Only open-weight models.** The edits require access to the model's weights. Models used only through a company's app or service do not give users that access.
- **Limited scope.** Opus's edits were demonstrated on two models, and the automated toolkit on seven models up to 31 billion parameters.
- **Flawed answers are not useless answers.** The defence reduced, but did not eliminate, the useful answers without a detected flaw. Microsoft reports that on HarmBench, the edited Fool's Gold models produced 2 of 56 and 17 of 56 answers that looked useful with no flaw detected, compared with 32 and 53 from the undefended models.
- **Research version.** Microsoft says the flawed answers appear only for questions the model would otherwise have refused, and that the research version targeted harmless decoys. It adds that any production version would need additional evaluation.
- **Not a new risk, in Microsoft's view.** The post says the work does not introduce a new risk, because refusal-removal tools have been publicly available for several years.

## Why it matters

The result touches two debates in AI safety. The first is about [open weights](/articles/open-weights-with-a-safety-gate-what-deepseeks-new-release-policy-says/): once a model's weights are public, its safety training can be modified by whoever holds them. The second is about how safety is measured. If a model's refusal can be removed by changing a fraction of a percent of its weights, then counting refusals alone may say little about how safe a modified model is.

Microsoft draws a similar conclusion: "Low refusal alone doesn't mean a defense failed; defenses should be judged by what useful-looking answers actually contain."

For more on how researchers think about making AI systems behave as intended, see our explainers on AI alignment and on [AI safety evaluations](/articles/ai-safety-evaluations-explained-what-a-system-card-measures-and-what-it-cannot/), published alongside this story.

## Editor's view

This is the editor's opinion, not a statement of fact.

I find the result striking for what it says about AI doing research on AI. An AI model was given tools to inspect another model and, without training, found a smaller edit than an existing automated tool. That is a capability worth watching, whether it is used to improve models or to weaken their safeguards.

I also think the Fool's Gold result is the more interesting half. It suggests that safety for open-weight models may need layers that survive even when refusal is removed. That does not make open models unsafe by default, but it does mean that the safety of a released model cannot be judged only by how it behaves on the day it is released.

A later preprint examined the repair side of the same capability, reporting that [AI agents repaired damaged models by rewriting their weights](/articles/ai-agents-repaired-damaged-models-by-rewriting-their-weights/).

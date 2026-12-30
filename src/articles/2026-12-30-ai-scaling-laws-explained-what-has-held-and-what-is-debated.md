---
title: 'AI scaling laws explained: what has held up and what is still debated'
date: 2026-12-30T06:22:40Z
author: Singularity Review
category: Research
section: featured
summary: Scaling laws are regular relationships between the resources used to train an AI model and how well it performs. This article explains the main studies, the disagreement between two influential results, and the ways researchers are extending scaling, including more computation when a model answers.
description: Scaling laws describe how AI models improve as they grow. Learn what the Kaplan and Chinchilla studies found, why their conclusions differed, and what could influence further progress.
seoDescription: Scaling laws describe how AI models improve as they grow. Learn what the Kaplan and Chinchilla studies found, why their conclusions differed, and what could influence further progress.
hero: /images/articles/ai-scaling-laws-explained-what-has-held-and-what-is-debated.jpg
heroAlt: "Rows of cabinets in the Summit supercomputer at Oak Ridge National Laboratory"
heroCaption: "The Summit supercomputer at Oak Ridge National Laboratory. Photo by OLCF at ORNL (CC BY 2.0, via Wikimedia Commons)."
tags:
- Scaling laws
- AI training
- Compute
- Chinchilla
- Large language models
- AI research
takeaways:
- A 2020 study led by Jared Kaplan found that language model loss improves as a smooth power law with more model parameters, data and computing power.
- The 2022 Chinchilla study concluded that many large models had been trained on too little data and that model size and training data should grow together.
- Later work attributed much of the difference between the two studies to how parameters were counted.
- Data availability and energy are practical constraints, while synthetic data, efficiency gains and computation at answer time offer other ways to improve models.
sources:
- title: Scaling Laws for Neural Language Models
  url: https://arxiv.org/abs/2001.08361
  publisher: arXiv
  date: Published 23 January 2020, checked 30 December 2026
- title: Training Compute-Optimal Large Language Models
  url: https://arxiv.org/abs/2203.15556
  publisher: arXiv
  date: Published 29 March 2022, checked 30 December 2026
- title: Reconciling Kaplan and Chinchilla Scaling Laws
  url: https://arxiv.org/abs/2406.12907
  publisher: arXiv
  date: Published 12 June 2024, revised 21 November 2024, checked 30 December 2026
- title: Will we run out of data? Limits of LLM scaling based on human-generated data
  url: https://arxiv.org/abs/2211.04325
  publisher: arXiv
  date: Published 26 October 2022, revised 4 June 2024, checked 30 December 2026
- title: Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters
  url: https://arxiv.org/abs/2408.03314
  publisher: arXiv
  date: Published 6 August 2024, checked 30 December 2026
- title: Will we run out of data to train large language models?
  url: https://epoch.ai/blog/will-we-run-out-of-data-limits-of-llm-scaling-based-on-human-generated-data
  publisher: Epoch AI
  date: Checked 30 December 2026
faq:
- q: What is a scaling law in AI?
  a: It is an observed mathematical relationship showing how a model's performance tends to change when researchers increase its size, its training data or the computing power used to train it.
- q: What did Chinchilla change?
  a: The Chinchilla researchers found that, for a fixed training budget, model size and the number of training tokens should increase equally. Their 70-billion-parameter model outperformed the much larger Gopher model trained with the same computing budget.
- q: Do scaling laws prove that AI will keep improving forever?
  a: No. They are empirical patterns measured over particular ranges. They can guide forecasts, but future progress also depends on data, hardware, energy and new methods.
- q: What is test-time scaling?
  a: It means allowing a trained model to use more computation while solving a problem, for example by generating and checking several possible solutions.
---

Scaling laws are among the main reasons AI developers invest in ever larger training runs. They describe an observed pattern: as researchers increase the size of a language model, the amount of text it learns from and the computing power used to train it, its errors tend to decrease in a fairly predictable way. These patterns have helped labs plan expensive experiments. They are also the subject of ongoing research, because they are measurements of what happened under certain conditions rather than laws of nature.

To understand them, it helps to know the basics of [how large language models are trained](/articles/how-large-language-models-are-trained/). A model learns by repeatedly predicting the next piece of text, called a token, and adjusting internal numbers called parameters when its predictions are wrong.

## The three ingredients

| Ingredient | Meaning |
| --- | --- |
| Parameters | The adjustable numbers inside a model; more parameters generally mean a larger model |
| Training data | The text or other information the model learns from, often measured in tokens |
| Compute | The amount of calculation performed during training |

Researchers often measure a language model's error using cross-entropy loss. In simple terms, loss is lower when the model assigns higher probability to the text that actually appears next. Lower loss does not translate directly into every useful ability, but it is a consistent measure that can be tracked across many training runs.

## The 2020 finding

In January 2020, Jared Kaplan and colleagues published "Scaling Laws for Neural Language Models". They reported that loss follows a power-law relationship with model size, dataset size and compute. Some of these trends spanned more than seven orders of magnitude, meaning the quantities studied varied by factors greater than ten million.

A power law means that each proportional increase brings a proportional reduction in some part of the error, but the gains become smaller in absolute terms. The improvement continues without disappearing entirely, while each step requires substantially more resources.

The authors also found that, within a wide range, other architectural details such as the network's width or depth had minimal effects. This supported a relatively simple planning approach: estimate how much performance a given budget could buy, then choose how to divide that budget.

Kaplan and his coauthors concluded that larger models learn more efficiently from each example. On their analysis, the most efficient use of a fixed computing budget was to train very large models on a relatively modest amount of data and stop well before the models had learned everything possible from it.

## Chinchilla revises the balance

Two years later, in March 2022, Jordan Hoffmann and colleagues published "Training Compute-Optimal Large Language Models", widely known as the Chinchilla paper. They argued that many existing large language models were significantly undertrained because researchers had increased model size while keeping training data roughly constant.

The team trained more than 400 language models, ranging from 70 million to over 16 billion parameters, on between 5 billion and 500 billion tokens. They concluded that model size and the number of training tokens should grow equally: if the model doubles, the training data should double too.

| Study | Recommendation for sharing a larger computing budget |
| --- | --- |
| Kaplan and colleagues, 2020 | Favour increasing model size; later researchers summarised this as parameters growing with compute to the power of about 0.73 |
| Hoffmann and colleagues, 2022 | Increase model size and training tokens equally, each growing with compute to the power of 0.5 |

The exponents in this table come from a 2024 analysis by Tim Pearce and Jinyeop Song, discussed below.

To test their conclusion, the Chinchilla team trained a model with 70 billion parameters on four times as much data as an earlier model called Gopher, using the same computing budget. Chinchilla outperformed Gopher, which had 280 billion parameters, as well as several other large models including GPT-3. It reached an average accuracy of 67.5 percent on the MMLU benchmark, a collection of questions across many subjects. Because Chinchilla was smaller, it also required less computing power to fine-tune and to run.

## Why the two studies disagreed

For a while, the two papers gave developers different advice. In 2024, Pearce and Song examined the discrepancy. They found that much of it could be attributed to Kaplan and colleagues counting only non-embedding parameters, rather than all parameters, combined with analysing relatively small models. Embedding parameters are the ones that turn tokens into numerical representations the model can process.

When Pearce and Song simulated the Chinchilla analysis under those conditions, they obtained biased results close to Kaplan's. They therefore supported Chinchilla's estimates and recommended that future studies count total parameters and total compute.

This is a useful example of how scaling research works. The broad observation that performance improves with scale remained intact, while the detailed recipe for allocating resources was corrected.

## A simplified illustration

The following numbers are invented to show the difference between two allocation choices. They are not measurements from either paper.

| Hypothetical training plan | Model size | Training tokens |
| --- | --- | --- |
| Starting point | 10 billion | 200 billion |
| Mostly increase model size | 40 billion | 200 billion |
| Increase both equally | 20 billion | 400 billion |

Training cost grows roughly with the combination of model size and data. Both of the larger plans therefore use about four times the starting resources, but they distribute those resources differently. A developer that later serves millions of users may also consider running costs, which favour smaller models, as the Chinchilla authors noted.

## Could data become a constraint?

If models need ever more text, the supply of text matters. In 2022, Pablo Villalobos and colleagues at Epoch AI estimated the stock of publicly available human-generated text. Their revised 2024 abstract forecast that, if trends continued, language models would be trained on datasets roughly equal to that stock sometime between 2026 and 2032, or slightly earlier if models were trained for longer than the compute-optimal amount.

The same authors suggested several ways progress could continue: generating synthetic data, transferring learning from domains with abundant data, and using data more efficiently. Their forecast was conditional on the trends at the time. It describes a possible pressure on one input, not a demonstration that AI progress must stop.

Other constraints involve hardware and electricity, which we discuss in [whether electricity will cap AI](/articles/will-electricity-cap-ai-what-the-latest-power-data-says-about-the-limits-of-scaling/).

## Scaling after training

Training is not the only place where additional computation can help. In 2024, Charlie Snell and colleagues studied test-time compute, meaning computation used when a trained model responds to a question. They examined searching among possible answers with the help of models that score intermediate steps, and allowing a model to revise its responses.

They found that the best approach depended on the difficulty of the question. With an adaptive strategy, they improved the efficiency of test-time computation by more than four times compared with a baseline that simply sampled several answers. In a comparison using equal computing budgets, a smaller model using extra test-time computation outperformed a model 14 times larger on problems where the smaller model already had some chance of success.

Reasoning models build on this idea, as explained in our guide to [how reasoning models work](/articles/how-reasoning-models-work-test-time-compute-and-chains-of-thought/). Extra computation during use adds another dimension to scaling, alongside the original three ingredients.

## What scaling laws do and do not tell us

Scaling laws are valuable because they turn some decisions about AI development into measurable forecasts. A lab can train smaller models, fit a curve and estimate the benefit of a larger run before committing resources.

They have limits as well:

- **They usually predict loss**, which is only indirectly related to specific capabilities or reliability.
- **They depend on the setup**, including the data, architecture and counting methods, as the Kaplan and Chinchilla disagreement shows.
- **They extend existing trends**. A forecast can remain accurate across a large range and still change when methods or conditions change.
- **They do not capture every source of progress**. Better algorithms can make a given amount of computing power more useful.

The computer scientist Richard Sutton argued in his essay on the bitter lesson that general methods using increasing computation have repeatedly outperformed approaches built around hand-designed knowledge. We explore that argument in [Richard Sutton's bitter lesson](/articles/richard-sutton-bitter-lesson-and-succession-to-digital-intelligence/). Scaling laws give that broad idea a more quantitative form.

The evidence so far supports a careful conclusion. Increasing resources has repeatedly improved AI systems, and researchers have found additional ways to use those resources when one approach becomes less efficient. Whether any particular curve continues is an empirical question, but the history of scaling research has been one of adjustment and expansion rather than a single fixed recipe.

We checked the sources for this article on 30 December 2026.

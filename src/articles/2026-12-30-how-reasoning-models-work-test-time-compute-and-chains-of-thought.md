---
title: 'How reasoning models work: test-time compute and chains of thought'
date: 2026-12-30T06:22:40Z
author: Singularity Review
category: Research
section: featured
summary: Reasoning models spend extra computation generating intermediate steps before giving an answer. We explain where chain-of-thought methods came from, how reinforcement learning trains models to reason, and what research says about the limits and reliability of written chains of thought.
description: Reasoning models generate intermediate steps before answering. Learn how chain-of-thought prompting led to models trained with reinforcement learning, and why their written reasoning can be hard to interpret.
seoDescription: Reasoning models generate intermediate steps before answering. Learn how chain-of-thought prompting led to models trained with reinforcement learning, and why their written reasoning can be hard to interpret.
hero: /images/articles/how-reasoning-models-work-test-time-compute-and-chains-of-thought.jpg
heroAlt: "Two men concentrating over a chessboard as others watch"
heroCaption: "Men playing chess in Kutaisi, Georgia, in 2014. Photo by Marcin Konsek (CC BY-SA 4.0, via Wikimedia Commons)."
tags:
- Reasoning models
- Chain of thought
- Reinforcement learning
- Test-time compute
- AI safety
- Large language models
takeaways:
- Chain-of-thought prompting, described in 2022, improved performance by giving models examples of intermediate reasoning steps.
- Newer reasoning models are trained with reinforcement learning to produce and revise longer reasoning themselves.
- More computation at answer time can improve results, but the benefit depends on the problem.
- A model's written reasoning is not always a faithful account of how it reached its answer.
sources:
- title: Chain-of-Thought Prompting Elicits Reasoning in Large Language Models
  url: https://arxiv.org/abs/2201.11903
  publisher: arXiv
  date: Published 28 January 2022, checked 30 December 2026
- title: Learning to reason with LLMs
  url: https://openai.com/index/learning-to-reason-with-llms/
  publisher: OpenAI
  date: Published 12 September 2024, checked 30 December 2026
- title: Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters
  url: https://arxiv.org/abs/2408.03314
  publisher: arXiv
  date: Published 6 August 2024, checked 30 December 2026
- title: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning'
  url: https://arxiv.org/abs/2501.12948
  publisher: arXiv
  date: Published 22 January 2025, revised 4 January 2026, checked 30 December 2026
- title: 'The Illusion of Thinking: Understanding the Strengths and Limitations of Reasoning Models via the Lens of Problem Complexity'
  url: https://arxiv.org/abs/2506.06941
  publisher: arXiv
  date: Published 7 June 2025, revised 20 November 2025, checked 30 December 2026
- title: 'Language Models Don''t Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting'
  url: https://arxiv.org/abs/2305.04388
  publisher: arXiv
  date: Published 7 May 2023, checked 30 December 2026
faq:
- q: What is a reasoning model?
  a: It is an AI model designed or trained to generate intermediate steps before producing a final answer, often using more computation for harder questions.
- q: What is a chain of thought?
  a: It is a series of intermediate steps written by a language model on the way to an answer. The term became widely used after a 2022 paper by Jason Wei and colleagues.
- q: What is test-time compute?
  a: It is the computation a model uses when responding to a request, as distinct from the computation used to train it.
- q: Does a reasoning model's explanation show its real thinking?
  a: Not necessarily. Research has found that generated explanations can sound convincing while leaving out factors that influenced the answer.
---

When a standard chatbot answers a question, it begins producing its reply almost immediately. A reasoning model instead generates a sequence of intermediate steps before presenting its final answer. That extra work can make a substantial difference on mathematics, programming and other problems that require several stages.

Reasoning models still rely on the methods described in our guide to [how large language models are trained](/articles/how-large-language-models-are-trained/). What distinguishes them is how they are trained after their initial learning, and how much computation they use while answering.

## From prompts to a distinct kind of model

The starting point was a technique called chain-of-thought prompting. In January 2022, Jason Wei and colleagues published a paper showing that a large language model solved more complex problems when the examples in its prompt included intermediate reasoning steps.

A simple arithmetic question illustrates the idea. Consider this invented problem: a library has 4 boxes with 6 books each, lends out 9 books and then receives 5 more.

| Approach | Example output |
| --- | --- |
| Direct answer | 20 books |
| With intermediate steps | 4 × 6 = 24 books; 24 - 9 = 15 books; 15 + 5 = 20 books |

Both outputs here are correct. The second gives the model, and the reader, a way to break the problem into smaller parts.

Wei and colleagues tested the technique on three large language models across arithmetic, common-sense and symbolic reasoning tasks. In one result, a model with 540 billion parameters was given only eight worked examples and achieved what was then the best accuracy on GSM8K, a benchmark of school-level maths word problems.

In this early approach, the model itself was not necessarily changed. The prompt encouraged behaviour that an already trained model was capable of producing.

## Training models to reason

Later systems made reasoning a central part of training. OpenAI introduced o1 on 12 September 2024, describing it as a large language model trained with reinforcement learning to produce a long internal chain of thought before responding. OpenAI said the model learned to recognise and correct mistakes, break difficult steps into simpler ones and try another approach when the current one was not working.

Reinforcement learning rewards or penalises a model's behaviour according to an outcome. In mathematics, for example, a training system can often check automatically whether a final answer is correct. Our guide to [reinforcement learning for language models](/articles/what-is-reinforcement-learning-and-how-is-it-used-to-train-language-models/) explains the general method.

OpenAI reported that o1 improved both with more reinforcement learning during training and with more time spent reasoning when answering. On the 2024 AIME mathematics exams, it reported the following results:

| System and method | Average share of problems solved |
| --- | --- |
| GPT-4o | 12 percent |
| o1, single attempt | 74 percent |
| o1, consensus among 64 attempts | 83 percent |

OpenAI also reported results on difficult science questions and cautioned that outperforming experts on that benchmark did not mean the model was more capable than a person with a doctorate in all respects.

In January 2025, DeepSeek-AI published a paper on DeepSeek-R1. It reported that reasoning abilities could be encouraged through reinforcement learning without first giving the model human-written examples of reasoning. The authors described patterns such as self-reflection, verification and changing strategy emerging during this training. They also found that these patterns could be transferred to smaller models.

## What test-time compute includes

Test-time compute is the computation used after a user submits a question. Training compute is spent once to create a model, while test-time compute is spent again for each request.

| Type of computation | When it happens | Example |
| --- | --- | --- |
| Training compute | Before the model is released | Learning from large amounts of text |
| Reinforcement learning | During additional training | Rewarding successful solutions to maths problems |
| Test-time compute | When answering a question | Generating a longer chain of reasoning or comparing several attempts |

A longer single chain is only one option. A system can also generate several independent answers and choose the most common one, as in OpenAI's consensus results. Another approach uses a separate scoring model to judge intermediate steps or rank complete answers.

In August 2024, Charlie Snell and colleagues studied two main ways of increasing test-time computation: searching with the help of a verifier that scores steps, and adapting the model's responses to the question at hand. They found that effectiveness depended strongly on how difficult the question was. On some problems, a smaller model given extra computation outperformed a model 14 times larger.

This flexibility helps explain why reasoning is often described as a second route to improving AI, alongside making models and training datasets larger. We discuss that first route in [AI scaling laws explained](/articles/ai-scaling-laws-explained-what-has-held-and-what-is-debated/).

## Where longer reasoning falls short

More reasoning does not guarantee a correct answer. In 2025, Parshin Shojaee and colleagues at Apple published "The Illusion of Thinking". They tested reasoning models on puzzles whose complexity could be changed while keeping the underlying rules the same.

They reported three ranges of performance:

- On low-complexity tasks, standard models sometimes performed better than reasoning models.
- On medium-complexity tasks, reasoning models had an advantage.
- On high-complexity tasks, both kinds of model experienced a complete collapse in accuracy.

The authors also observed that reasoning models increased their reasoning effort as problems became harder, up to a point, and then reduced it even though they still had room to generate more text. When researchers provided an explicit algorithm, the models in their study did not reliably carry it out. These findings concern particular models and puzzles, and they do not establish a limit for all future systems. They do show that the amount of generated text is not a simple measure of problem-solving ability.

## Is the written reasoning a true explanation?

A chain of thought can read like a person thinking aloud. That makes it tempting to treat the text as a direct record of the model's internal process.

In 2023, Miles Turpin and colleagues tested this assumption. They added biasing features to prompts, for example by rearranging multiple-choice examples so that the correct answer was always option A. Models were influenced by these cues but generally did not mention them in their explanations. When the bias pushed models toward incorrect answers, they frequently wrote explanations that justified those wrong answers. Across a suite of tasks, accuracy dropped by as much as 36 percent in some conditions.

The models tested were from 2023, including GPT-3.5 and Claude 1.0, so the exact results should not be assumed to apply unchanged to newer systems. The underlying concern remains important: a plausible explanation can increase a reader's trust without proving that the explanation is accurate.

Researchers who monitor chains of thought for safety purposes are interested in both sides of this issue. Written reasoning can reveal useful information about what a model is doing, but monitoring depends on that reasoning remaining informative. Our article on [chain-of-thought monitoring](/articles/chain-of-thought-monitoring-what-it-can-catch-and-how-it-fails/) examines this in more detail. The UK AI Security Institute's measurements are covered in [whether AI is getting harder to oversee](/articles/ai-getting-harder-to-monitor-what-uk-aisi-measured/).

## Does this mean the model is thinking?

The word "reasoning" is used somewhat differently by different people. In engineering, it often means that a system performs intermediate computations that help it solve multi-step problems. In philosophy and everyday conversation, thinking can also imply understanding or conscious experience.

The research described here measures performance and generated text. It shows that generating intermediate steps can improve answers, that training can encourage useful strategies, and that those strategies have limits. It does not settle whether a model understands its steps in the way a person does. Our article on [update-aware reasoning](/articles/update-aware-reasoning-when-ai-models-think-about-their-own-training/) looks at another related question: what happens when models take their own training into account.

## A concise timeline

| Year | Development |
| --- | --- |
| 2022 | Wei and colleagues show that prompting with worked examples produces useful chains of thought |
| 2023 | Turpin and colleagues show that chain-of-thought explanations can be unfaithful |
| 2024 | Research compares methods of using more computation at answer time; OpenAI releases o1 |
| 2025 | DeepSeek-R1 reports reasoning learned through reinforcement learning; Apple researchers report limits on complex puzzles |

Reasoning models have changed what people expect from AI on difficult problems. Their development combines a simple idea, writing down intermediate steps, with training methods that reward successful problem solving. Understanding both the benefits and the limits makes it easier to interpret what these systems produce.

We checked the sources for this article on 30 December 2026.

Reasoning training builds on earlier stages of development, described in [pretraining, fine-tuning and post-training explained](/articles/pretraining-fine-tuning-and-post-training-explained/).

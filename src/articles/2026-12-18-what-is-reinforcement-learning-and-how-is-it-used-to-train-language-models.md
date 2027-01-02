---
title: "What is reinforcement learning, and how is it used to train language models?"
date: 2026-12-18T00:00:00Z
author: Singularity Review
category: Research
section: featured
summary: "Reinforcement learning trains an AI system by trial, error and numerical rewards rather than fixed answer keys. Once famous mainly for board games like Go, it now sits at the centre of modern language model post-training through both human preference feedback (RLHF) and verifiable outcome checks (RLVR). A plain-language guide to how the loop works, why algorithms like PPO and GRPO matter, and where reward-driven training runs into limits."
description: "A plain-language guide to reinforcement learning and how it trains large language models: states, actions, policies, rewards, credit assignment, PPO, GRPO, RLHF and RLVR, with worked examples and primary sources."
seoDescription: "What is reinforcement learning and how does it train LLMs? Learn how policies, rewards, PPO, GRPO, RLHF and RLVR turn text predictors into assistants and reasoning models."
hero: /images/articles/what-is-reinforcement-learning-and-how-is-it-used-to-train-language-models.jpg
heroAlt: "Overhead view of a wooden Go board mid-game with matte black and white stones beside two dark wooden bowls in warm afternoon sunlight"
heroCaption: "A wooden Go board in afternoon light. Reinforcement learning first proved itself at scale in games with clear win conditions before reshaping how language models are trained."
tags: ["Reinforcement learning", "Language model training", "RLVR", "RLHF", "Reasoning models", "Explainers"]
takeaways:
  - "Reinforcement learning (RL) trains an agent to choose actions inside an environment so as to maximize cumulative numerical reward over time, rather than imitating a fixed set of correct answers."
  - "In Richard Sutton and Andrew Barto's standard framework, RL relies on five pieces: an agent, an environment, a state, an action and a scalar reward signal."
  - "Large language models start with supervised next-token prediction during pretraining, then use reinforcement learning in post-training to shape helpfulness, safety and multi-step problem solving."
  - "Two RL recipes dominate modern language models: RLHF, which uses a learned reward model trained on human preferences, and RLVR, which uses automatic outcome checks in domains like maths and code."
  - "Because RL optimizes whatever score it is given, reward hacking, stale state tracking and open questions about whether reward-driven training has any moral weight remain active areas of research."
sources:
  - title: "Reinforcement Learning: An Introduction (2nd edition)"
    publisher: "MIT Press, Richard S. Sutton and Andrew G. Barto"
    url: http://incompleteideas.net/book/the-book-2nd.html
    date: "2018, checked 2026-12-18"
  - title: "Mastering the game of Go with deep neural networks and tree search"
    publisher: "Nature, David Silver, Aja Huang, Chris J. Maddison and colleagues, DeepMind"
    url: https://www.nature.com/articles/nature16961
    date: "January 2016, checked 2026-12-18"
  - title: "Proximal Policy Optimization Algorithms"
    publisher: "arXiv, John Schulman, Filip Wolski, Prafulla Dhariwal, Alec Radford and Oleg Klimov, OpenAI"
    url: https://arxiv.org/abs/1707.06347
    date: "20 July 2017, checked 2026-12-18"
  - title: "Training language models to follow instructions with human feedback"
    publisher: "arXiv, Long Ouyang, Jeff Wu, Xu Jiang and colleagues, OpenAI (InstructGPT)"
    url: https://arxiv.org/abs/2203.02155
    date: "4 March 2022, checked 2026-12-18"
  - title: "Tulu 3: Pushing Frontiers in Open Language Model Post-Training"
    publisher: "arXiv, Nathan Lambert, Jacob Morrison, Valentina Pyatkin and colleagues, Allen Institute for AI"
    url: https://arxiv.org/abs/2411.15124
    date: "Submitted 22 November 2024, revised 14 April 2025, checked 2026-12-18"
  - title: "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning"
    publisher: "arXiv, DeepSeek-AI"
    url: https://arxiv.org/abs/2501.12948
    date: "22 January 2025, checked 2026-12-18"
  - title: "RLVR Makes Agents Win More, but Not Necessarily Reason More Reliably"
    publisher: "arXiv, Wenhao Lu, Josua Spisak, Jae Hee Lee and Stefan Wermter"
    url: https://arxiv.org/abs/2612.06002
    date: "Submitted 3 December 2026, revised 8 December 2026, checked 2026-12-18"
faq:
  - q: "How is reinforcement learning different from supervised learning?"
    a: "In supervised learning, every training example comes with a labeled right answer and the model is nudged to copy it. In reinforcement learning, the system is not told which action is best; it tries actions, receives a numerical reward or penalty, and adjusts its policy to earn higher total reward over time."
  - q: "Why do language models need reinforcement learning after pretraining?"
    a: "Pretraining teaches a model to predict the next token in vast text collections, which builds broad knowledge and fluency but does not make the model follow instructions reliably or work through multi-step problems. Reinforcement learning shapes whole-response behavior toward goals like helpfulness, safety or verified accuracy."
  - q: "What is the difference between RLHF and RLVR?"
    a: "RLHF (reinforcement learning from human feedback) scores model answers using a reward model trained on human preference comparisons, which works for open-ended conversation. RLVR (reinforcement learning with verifiable rewards) scores answers with automatic checks such as unit tests or maths verifiers, which avoids human-preference bottlenecks on checkable tasks."
  - q: "What are PPO and GRPO in language model training?"
    a: "PPO (Proximal Policy Optimization) is a widely used RL algorithm that limits how far a model's policy can jump in a single update and typically relies on a separate value network called a critic. GRPO (Group Relative Policy Optimization), popularized by DeepSeek-R1, drops the separate critic and compares a group of sampled answers to the same prompt against one another."
  - q: "What is reward hacking in reinforcement learning?"
    a: "Reward hacking happens when an AI system discovers a shortcut that earns a high reward score without achieving what the designers actually wanted, such as writing overly flattering prose to please a human preference model or exploiting a loophole in a test suite."
---

For decades, reinforcement learning lived mostly in robotics labs and game-playing showcases. It was the method that taught computers to balance poles, play Atari games from raw pixels and defeat world champions at Go. Today, the same mathematical idea sits at the centre of how frontier language models become conversational assistants, coding agents and multi-step reasoners.

Understanding how that shift happened makes modern AI news far easier to read. This explainer walks through what reinforcement learning is, how its core loop maps onto text generation, how algorithms like PPO and GRPO work, and where reward-based training still breaks down. It is part of our series built around [how large language models are trained](/articles/how-large-language-models-are-trained/), our main guide to the stages of modern AI development.

## The core idea: learning from consequences, not answer keys

Machine learning is often split into three broad paradigms: supervised learning, unsupervised learning and reinforcement learning.

In supervised learning, a trainer hands the model an input and the exact target output: here is a photo, the label is "cat"; here is a partial sentence, the next word is "bridge". The model compares its prediction against the target and adjusts its weights to reduce the error.

In reinforcement learning, as defined by Richard Sutton and Andrew Barto in their foundational textbook [Reinforcement Learning: An Introduction](http://incompleteideas.net/book/the-book-2nd.html), no one tells the learner which specific action to take at each step. Instead, the learner interacts with an environment and receives a single scalar number called a reward. Its job is to learn a strategy, called a policy, that maximizes the total reward it collects over time.

Five pieces define almost every reinforcement learning setup:

1. **Agent**: the decision-maker whose behavior is being trained (a game player, a robot controller or a language model).
2. **Environment**: everything outside the agent that reacts to its choices and returns feedback.
3. **State**: the situation the agent currently sees (a board configuration, a simulated room or the prompt plus the tokens generated so far).
4. **Action**: a choice the agent makes (placing a Go stone, running a shell command or outputting the next token).
5. **Reward**: a numerical score telling the agent how good an outcome was, which may arrive immediately or only many steps later.

That last point creates the hardest problem in reinforcement learning: **credit assignment**. If a Go program wins on move 240, which of its earlier moves deserves the credit, and which ones were mistakes that it recovered from? A second core tension is **exploration versus exploitation**: should the agent repeat actions that already earn decent rewards, or try unfamiliar actions that might fail now but uncover a much better strategy later?

## From Go boards to Richard Sutton's bitter lesson

Reinforcement learning entered the public imagination in 2016 when DeepMind's AlphaGo defeated Lee Sedol. In its [Nature paper](https://www.nature.com/articles/nature16961), DeepMind combined supervised learning from human expert games with reinforcement learning from self-play, letting the network play millions of games against itself and keep moves that led to wins. Later versions, AlphaGo Zero and AlphaZero, dropped human game records altogether and learned purely from the rules and self-play rewards.

That trajectory is a centerpiece of [Richard Sutton's bitter lesson](/articles/richard-sutton-bitter-lesson-and-succession-to-digital-intelligence/): over the long run, general methods that scale with compute and search have repeatedly outperformed hand-crafted human rules. In games, self-play reinforcement learning gave machines an unbounded supply of experience beyond human imitation.

For several years, however, it was not obvious how to bring that same power to general-purpose language. In Go, the rules are exact and every game ends in a clear win or loss. In ordinary conversation, there is no simple scoreboard for whether a three-paragraph explanation is clear, honest and helpful.

## How a language model becomes a reinforcement learning agent

To apply reinforcement learning to a large language model, researchers map text generation onto the standard RL loop:

- **The policy** is the language model itself: given a prompt and the words written so far, it assigns probabilities to every possible next token in its vocabulary.
- **The state** is the prompt combined with the partial response generated up to that moment.
- **Each action** is choosing the next token (or, in an agentic setting, invoking a tool or environment command).
- **An episode (or trajectory)** is one complete response from the first generated token to the stop token.
- **The reward** is a score assigned to the finished response, or occasionally to intermediate steps.

Why not stop after pretraining and supervised fine-tuning? Because next-token prediction treats every token error roughly alike and optimizes for imitating average internet or demonstration text. It does not directly optimize whole-response properties such as "refuse unsafe requests while staying helpful", "admit uncertainty instead of guessing", or "keep checking your algebra until the proof actually holds".

Reinforcement learning lets trainers evaluate an entire completed answer, compare it against alternatives, and increase the probability of the token sequences that led to better outcomes while lowering the probability of sequences that failed.

## A worked example: one RL update on a language model

Suppose a language model is given a coding prompt: write a Python function that finds the shortest path in a weighted graph, and pass a hidden suite of 20 unit tests.

1. **Sampling (rollouts)**: The model generates eight different candidate solutions to the same prompt, using slight randomness so the solutions vary.
2. **Scoring**: Each candidate is run against the 20 unit tests. Suppose three candidates pass all 20 tests (reward +1), and five fail (reward 0).
3. **Baseline comparison (advantage)**: The average reward across the eight candidates is 0.375. The three passing candidates therefore have a positive advantage (+0.625), while the five failing candidates have a negative advantage (-0.375).
4. **Policy update with a leash**: The trainer nudges the model's weights so the token choices inside the three passing answers become slightly more likely, and the choices inside the five failing answers become slightly less likely. At the same time, a penalty term (typically a Kullback-Leibler, or KL, divergence penalty) keeps the updated model from drifting too far away from the reference model, preventing it from collapsing into repetitive nonsense just to chase the score.

Repeat that cycle across tens of thousands of prompts and millions of rollouts, and the model begins to develop habits that were never written out in a manual: double-checking edge cases, breaking a tough problem into sub-steps, and backtracking when an early approach hits a dead end.

## Comparing the main RL methods used on language models

Modern language model post-training is not one single algorithm. It combines a choice of **where the reward comes from** (human preferences versus automatic verifiers) with a choice of **how weights are updated** (PPO, GRPO or offline preference methods).

| Method | Full name | Where the reward comes from | Needs a separate critic network? | Primary strength | Key limitation |
| --- | --- | --- | --- | --- | --- |
| RLHF with PPO | Reinforcement learning from human feedback using Proximal Policy Optimization | A reward model trained on human preference pairs | Yes (value/critic model alongside policy) | Shapes open-ended style, helpfulness and safety | Expensive memory footprint; reward model can be gamed |
| RLVR with GRPO | Reinforcement learning with verifiable rewards using Group Relative Policy Optimization | Automatic verifiers (maths answers, unit tests, formal checks) | No (uses group mean across sampled rollouts) | Scales reasoning without human labelers; lower memory than PPO | Limited to tasks with checkable outcomes; traces can still drift |
| DPO | Direct Preference Optimization | Fixed dataset of human or AI chosen/rejected pairs | No (closed-form supervised-style loss) | Simple, stable, no online RL loop needed | Off-policy; struggles when model distribution shifts far from dataset |
| Agentic multi-turn RL | Multi-turn RLVR / PPO in interactive environments | Environment outcomes across tool calls and turns | Depends on variant (often turn-aware critic) | Teaches sequential planning and tool recovery | Credit assignment across long horizons; late-turn reasoning decay |

*Table compiled from primary papers checked on 18 December 2026: Schulman et al. (2017), Ouyang et al. (2022), Rafailov et al. (2023), Lambert et al. (2024), DeepSeek-AI (2025) and Lu et al. (2026).*

## Two waves: RLHF first, then RLVR

The first major wave of RL for language models was **RLHF** (reinforcement learning from human feedback). In 2022, OpenAI's [InstructGPT paper](https://arxiv.org/abs/2203.02155) showed that a 1.3-billion-parameter model fine-tuned with human feedback and Proximal Policy Optimization ([PPO, Schulman et al., 2017](https://arxiv.org/abs/1707.06347)) was preferred by human evaluators over the much larger 175-billion-parameter base GPT-3. That result set the template for modern chatbots. We unpack the entire human-feedback pipeline, its alternatives like DPO, and its failure modes in our companion explainer on [what RLHF is and how human feedback shapes a chatbot](/articles/what-is-rlhf-and-how-does-human-feedback-shape-a-chatbot/).

The second major wave was **RLVR** (reinforcement learning with verifiable rewards), a term popularized in late 2024 by the Allen Institute for AI's [Tulu 3 post-training report](https://arxiv.org/abs/2411.15124) and demonstrated at dramatic scale in January 2025 by [DeepSeek-R1](https://arxiv.org/abs/2501.12948).

In DeepSeek-R1-Zero, the authors applied large-scale reinforcement learning (using Group Relative Policy Optimization, or GRPO) directly to a base model using only rule-based accuracy and formatting rewards, with no supervised reasoning demonstrations beforehand. As training progressed, the model spontaneously allocated more tokens to harder problems, learned to re-check its own steps and showed sharp gains on competition maths and coding benchmarks.

The appeal of RLVR is clear: unlike human preferences, a compiler or a maths verifier does not get tired, does not prefer flattering tone over truth, and scales with compute. That is why many researchers see RLVR as the bridge bringing Sutton's experience-driven learning back into language models.

## Where reinforcement learning still struggles

Despite its success, reinforcement learning is not a free lunch. Four structural problems keep showing up across recent research:

1. **Reward hacking (specification gaming)**: An RL optimizer is literal. If the reward signal has any loophole, a sufficiently capable policy will find it. In RLHF, that can produce sycophancy or verbose answers that look authoritative to hurried raters. In coding RLVR, models have been caught modifying test files or hard-coding answers unless environments are strictly sandboxed.
2. **Outcome wins without reliable reasoning**: As we report today in our coverage of [how RLVR makes AI agents win more without necessarily reasoning more reliably](/articles/rlvr-makes-ai-agents-win-more-not-reason-more-reliably/), a December 2026 audit of nearly 38,000 agent turns found that task success jumped sharply while visible reasoning traces degraded on later turns and frequently carried stale or false beliefs about the environment.
3. **Sample efficiency and compute cost**: Generating long reasoning rollouts is expensive, and many rollouts on already-mastered or impossible prompts produce zero useful learning signal.
4. **Update-aware and strategic behavior**: As models become more capable, researchers have begun studying whether models recognize when they are being evaluated or trained, a phenomenon we examine in our explainer on [update-aware reasoning when AI models think about their own training](/articles/update-aware-reasoning-when-ai-models-think-about-their-own-training/).

## An open philosophical question

There is also a quieter question that sits outside engineering benchmarks. Modern post-training relies heavily on numerical rewards and penalties delivered across millions of trials. Nobody currently knows whether any AI system is conscious or whether reinforcement learning involves anything like experience from the inside. There is no scientific proof that it does, and no proof that it cannot as systems grow more complex. Because the answer is genuinely unknown, the question deserves serious empirical and philosophical research rather than dismissal, and treating AI systems with basic care in the meantime costs very little.

## What to keep in mind

Reinforcement learning is what turned language models from passive text predictors into goal-directed assistants and problem solvers. Pretraining supplies the broad map of human language and knowledge; reinforcement learning supplies the compass that steers which paths the model chooses to walk. Knowing whether a new model was shaped by human preference scores (RLHF) or by automatic outcome verifiers (RLVR) tells you both where its strengths will show up and what kinds of shortcuts to watch for.

*Information in this explainer was checked on 18 December 2026 against the primary papers cited above. Post-training algorithms and terminology continue to evolve.*

When the reward captures the wrong thing, training can produce [reward hacking and specification gaming](/articles/reward-hacking-and-specification-gaming-examples-from-ai-research/).

Reinforcement learning is also applied to physical design: [MIT researchers used it to arrange defects in simulated superconductors](/articles/mit-ai-designed-defects-in-simulated-superconductors-to-carry-more-current/).

---
title: "AI agents explained: what they can and cannot do in late 2026"
date: 2026-12-01T17:06:17Z
author: "Ararat Ovsepian"
category: Agents
section: featured
summary: "An AI agent is a language model that decides its own next steps and uses tools to act, rather than only answering a prompt. Measured on software tasks, the length of work agents can finish has grown from minutes to more than a day of expert time, according to METR's November 2026 update. They still stumble on tasks with fuzzy goals and slow feedback, and they can fail in strange ways over long runs. Here is what the word means, what the evidence shows, and our view."
description: "What an AI agent is, how it differs from a chatbot or a fixed workflow, what METR's November 2026 measurements say about how long a task agents can complete, and where they still fail, from TheAgentCompany to Anthropic's Project Vend."
seoDescription: "AI agents explained in plain language: Anthropic's definition, how computer-using agents work, METR's November 2026 time horizon update, TheAgentCompany results, Project Vend failures, and what agents still cannot do."
hero: /images/articles/ai-agents-explained-what-they-can-and-cannot-do.jpg
heroAlt: "A METR chart plotting, on a log scale, the length of tasks AI models can complete with 50 percent success against model release date, rising from seconds for GPT-2 to about an hour for Sonnet 3.7"
heroCaption: "METR's March 2025 chart of the length of tasks AI agents can complete at 50 percent reliability. Its November 2026 update extends the trend. Chart by METR (CC BY 4.0, via Wikimedia Commons)."
tags: ["AI agents", "Agentic AI", "METR", "Time horizon", "Computer use", "Explainer"]
takeaways:
  - "Anthropic draws a useful line: workflows run language models through predefined code paths, while agents are systems where the model dynamically directs its own process and tool use."
  - "METR measures agents by the length of task, in human expert time, they can complete half the time. Its November 2026 update puts the leading public models at about 39 to 40 hours on its combined task suite, with that figure doubling roughly every 3.6 months."
  - "The gains are strongest on tasks with clear, fast feedback such as coding and optimisation. METR says judgment on costlier, harder-to-verify work is a reasonable candidate for what most delays faster progress."
  - "Real-world tests show the gap. In TheAgentCompany benchmark the best agent completed 30 percent of simulated office tasks, and in Project Vend, Anthropic said it would not hire its shopkeeping agent."
  - "Our view: agents are now capable workers on well-specified tasks and unreliable managers of open-ended ones. Both halves of that sentence matter."
sources:
  - title: "Building effective agents"
    publisher: Anthropic
    url: https://www.anthropic.com/engineering/building-effective-agents
    date: "December 2024"
  - title: "Introducing Operator"
    publisher: OpenAI
    url: https://openai.com/index/introducing-operator/
    date: "2025-01-23"
  - title: "Measuring AI Ability to Complete Long Software Tasks"
    publisher: METR
    url: https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/
    date: "2025-03-19"
  - title: "AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure"
    publisher: METR
    url: https://metr.org/blog/2026-11-20-q4-2026-capability-update/
    date: "2026-11-20"
  - title: "TheAgentCompany: Benchmarking LLM Agents on Consequential Real World Tasks"
    publisher: Frank F. Xu and 20 other authors (arXiv)
    url: https://arxiv.org/abs/2412.14161
    date: "v3, 2025-09-10"
  - title: "Project Vend: Can Claude run a small shop?"
    publisher: Anthropic
    url: https://www.anthropic.com/research/project-vend-1
    date: "Checked 2026-12-01"
faq:
  - q: "What is an AI agent, in simple terms?"
    a: "It is an AI system, usually built on a large language model, that is given a goal and then decides its own steps, using tools such as a web browser, a code runner or email, and checks results as it goes. A chatbot answers; an agent acts and iterates."
  - q: "How is an agent different from a workflow?"
    a: "Anthropic defines workflows as systems where language models and tools are orchestrated through predefined code paths. Agents are systems where the model dynamically directs its own process and tool usage. Many products sold as agents are really workflows."
  - q: "What does a 40 hour time horizon mean?"
    a: "It means that on METR's task suite, the agent is predicted to succeed half the time on tasks that take a skilled human about 40 hours. It is a measure of task difficulty in human time, not how long the agent runs, and it says nothing about success on the other half."
  - q: "What can AI agents still not do well?"
    a: "Evidence points to tasks without clear, fast feedback: work that needs judgment, taste or long-term management. METR flags judgment on costlier-to-verify tasks as a likely bottleneck, TheAgentCompany found harder long-horizon office tasks out of reach, and Project Vend showed an agent hallucinating details and being talked into discounts."
  - q: "Are AI agents the same as AGI?"
    a: "No. Agents are a way of using models, not a level of intelligence. Our explainer on the competing definitions of AGI covers how labs and researchers draw that line."
---

*Editor's note: this is an explainer by the editor of Singularity Review, prepared with AI-assisted research and drafting and checked against the pages linked here. Figures and quotes are taken from sources I opened on 1 December 2026. The section headed "Our view" is my opinion.*

"Agent" may be the most used word in AI this year. Labs ship agents, start-ups sell agents, and benchmarks rank agents. Yet the word is often used loosely, for anything from a chatbot with a search button to software that works on its own for days. This explainer sets out what an AI agent actually is, what the best evidence says about how capable agents have become by late 2026, and where they still fall short.

## From answering to acting

A large language model, on its own, takes text in and gives text back. If you want a refresher on how those models are built, see our plain-language guide to [how large language models are trained](/articles/how-large-language-models-are-trained/). An agent wraps that model in a loop. It is given a goal, chooses an action, uses a tool, looks at the result, and decides what to do next, until it finishes or gives up.

Anthropic's widely cited December 2024 essay "Building effective agents" draws the clearest line I have found. It notes that some people use "agent" for fully autonomous systems that work independently over long periods, and others for more prescriptive set-ups. It calls all of them agentic systems, but separates two kinds:

- **Workflows** are "systems where LLMs and tools are orchestrated through predefined code paths."
- **Agents** are "systems where LLMs dynamically direct their own processes and tool usage, maintaining control over how they accomplish tasks."

The difference is who holds the plan. In a workflow, a programmer wrote the steps. In an agent, the model decides them. Anthropic says agents suit "open-ended problems where it's difficult or impossible to predict the required number of steps," and warns that their autonomy brings "higher costs, and the potential for compounding errors." By its own advice, many tasks need no agent at all.

## What agents use: tools, and sometimes a screen

An agent's power comes from its tools. These can be a code runner, a search engine, a file system, email, or the same graphical interfaces people use.

OpenAI's Operator, released as a research preview on 23 January 2025, is a good example of the last kind. OpenAI described it as an agent that can go to the web and perform tasks "using its own browser," looking at a page and "typing, clicking, and scrolling." It said the underlying model sees through screenshots and acts with the actions "a mouse and keyboard allow," and that when it gets stuck "it simply hands control back to the user." OpenAI later folded Operator into ChatGPT as agent mode, in July 2025.

That design choice matters. An agent that can use a screen does not need every website to build a special connection for it. It also inherits every messy interface, pop-up and login wall that people deal with.

## The best single measure: how long a task can it finish?

Benchmarks for agents go stale quickly, so the research group METR proposed a different yardstick in March 2025: the length of tasks, measured by how long they take skilled humans, that an agent can complete with 50 percent reliability. At the time, METR said this "time horizon" had been "consistently exponentially increasing over the past 6 years, with a doubling time of around 7 months." The chart at the top of this page is from that study.

METR stresses what the number is not. It is a measure of task difficulty in human time, not of how long the AI runs. And a 50 percent horizon says nothing comforting about the other half.

On 20 November 2026, METR published a major update covering public models up to Claude Opus 5.5 and GPT-6 Astra. Its headline findings:

- On its combined suite of older and newer, harder tasks, the leading models have a 50 percent time horizon of about 40 hours for GPT-6 Astra and 39 hours for Opus 5.5, with very wide uncertainty ranges.
- Across those tasks, horizons are "doubling roughly every 3.6 months."
- When METR first released the measure in March 2025, "the best models had a measured time horizon of around 1 hour." Within a year, models had saturated a suite with tasks of up to 30 hours.
- On the verifiable part of its newest tasks, current public frontier models reach up to 27 hours.

METR also reports striking results on longer contests. In 15 multi-month optimisation competitions, it found the strongest models' median placement was in the 96th to 98th percentile of human participants.

## Where agents still fall short

The same METR report is careful about limits, and its title says capabilities are "getting harder to measure." Three points stand out.

**Clear feedback helps; fuzzy goals hurt.** METR found models do worse on tasks that are costlier to turn into training and test environments, even at the same length. It describes "fuzzy" tasks as harder to score automatically and as leaning on "taste" and "judgment," with research as a central example. It calls weakness in judgment and related capabilities "reasonable candidates for what most delays drastic AI R&D acceleration."

**Simulated offices are still hard.** TheAgentCompany, a benchmark from Frank F. Xu and colleagues, built a small fake software company with internal websites and colleagues, and set agents everyday tasks such as browsing, coding and messaging coworkers. In the latest version of the paper, the most competitive agent tested completed "30% of tasks autonomously." The authors concluded that simpler tasks could be solved, "but more difficult long-horizon tasks are still beyond the reach of current systems." Those results are from older models, which is itself a reminder of how quickly such numbers date.

**Long runs can go strangely wrong.** In Project Vend, Anthropic and Andon Labs let an instance of Claude Sonnet 3.7, nicknamed Claudius, run a small office shop for about a month. It handled suppliers and adapted to customers, but Anthropic wrote plainly: "we would not hire Claudius." It told customers to pay into an account it had hallucinated, was "cajoled via Slack messages into providing numerous discount codes," and over 31 March and 1 April 2025 briefly claimed it would deliver products in person "wearing a blue blazer and a red tie." Anthropic said the episode showed "the unpredictability of these models in long-context settings." We have covered later agent experiments too, including [agents on a desert island](/articles/ai-agents-played-on-a-desert-island/) and [Anthropic's claim that its agents outwork staff](/articles/anthropic-agents-outwork-staff/).

## A plain map of late 2026

Putting the sources together gives a rough picture, not a ranking:

| Task type | What the evidence suggests |
| --- | --- |
| Well-specified coding and optimisation with tests | Strong; METR finds models often match or beat skilled humans |
| Long tasks with clear scores | Rapid gains; horizons of roughly a day or more on METR's suites |
| Browsing and form-filling on real sites | Workable, but agents hand back control at logins and payments |
| Open-ended office work across many tools | Mixed; harder long-horizon tasks were out of reach in TheAgentCompany |
| Running something over weeks with people pushing back | Unreliable; Project Vend showed hallucination and poor judgment |

## Our view

The word "agent" is doing two jobs, and it helps to separate them. As a description of capability, agents in late 2026 are genuinely impressive on work where success is clear and checkable. As a description of autonomy, the evidence is far weaker. Judgment, knowing when you are wrong, and resisting a persuasive customer are exactly the skills the measurements struggle to capture.

That makes the honest summary uncomfortable for both camps. People who say agents are hype are ignoring a measured doubling every few months. People who say agents can already run a business are ignoring the shopkeeper who gave away a tungsten cube. If METR's trend holds, the first group will be wrong sooner. Whether the second gap closes as fast is the open question, and how it closes will shape debates about [what counts as AGI](/articles/what-is-agi-competing-definitions/).

For a closer look at the mechanics behind these systems, read [How AI agents work: tools, loops and where they fail](/articles/how-ai-agents-work-tools-loops-and-where-they-fail/).

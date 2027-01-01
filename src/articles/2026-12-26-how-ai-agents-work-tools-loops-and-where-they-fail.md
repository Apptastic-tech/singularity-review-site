---
title: "How AI agents work: tools, loops and where they fail"
date: 2026-12-26T00:00:00Z
author: Singularity Review
category: Agents
section: featured
summary: "An AI agent is a language model placed inside a loop: it reads a goal, decides on an action, asks for a tool to be run, looks at the result, and repeats until the task is done or it stops. This plain-language explainer follows that loop step by step, explains what tools are and how a model asks for them, compares agents with fixed workflows, looks at agents that operate a screen with a virtual mouse and keyboard, and sets out the main places where agents fail, from compounding errors on long tasks to hidden instructions on web pages."
description: "How do AI agents work? A sourced, plain-language guide to the agent loop, tool calls, workflows versus agents, computer-using agents, and the failure points that appear when a model acts over many steps."
seoDescription: "How AI agents work: the loop of reasoning, tool calls and feedback, how tools are requested and run, how computer-using agents see a screen, and where agents fail, including compounding errors and prompt injection."
hero: /images/articles/how-ai-agents-work-tools-loops-and-where-they-fail.jpg
heroAlt: "The Stanford Cart, a wheeled robot with a camera on a tall mast, displayed beside two early robot arms at the Computer History Museum"
heroCaption: "The Stanford Cart and early Stanford robot arms at the Computer History Museum, machines built to sense their surroundings and act on them (Don DeBold, CC BY 2.0 via Wikimedia Commons). Today's AI agents work in software, but they follow a similar cycle of observing, deciding and acting."
tags: ["AI agents", "Agentic AI", "Tool use", "Computer use", "Prompt injection", "Explainer"]
takeaways:
  - "Anthropic describes agents as systems where language models dynamically direct their own processes and tool usage, unlike workflows, where models and tools are orchestrated through predefined code paths."
  - "A model does not run tools itself. It writes a structured request naming a tool and its inputs, the surrounding software runs the tool, and the result is sent back to the model, which then decides the next step."
  - "Anthropic describes agents as typically just language models using tools based on environmental feedback in a loop, and says it is crucial for agents to gain ground truth from the environment at each step."
  - "Computer-using agents such as OpenAI's Computer-Using Agent work through a loop of perception, reasoning and action, reading screenshots and operating a virtual mouse and keyboard."
  - "Agents fail in characteristic ways: errors can compound over many steps, long tasks are harder than single steps, and untrusted content such as web pages can carry hidden instructions known as prompt injections."
sources:
  - title: "Building effective agents"
    publisher: "Anthropic, Engineering"
    url: https://www.anthropic.com/engineering/building-effective-agents
    date: "19 December 2024, Checked 26 December 2026"
  - title: "How tool use works"
    publisher: "Claude Platform Docs, Anthropic"
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works
    date: "Checked 26 December 2026"
  - title: "ReAct: Synergizing Reasoning and Acting in Language Models"
    publisher: "arXiv, Shunyu Yao, Jeffrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan and Yuan Cao"
    url: https://arxiv.org/abs/2210.03629
    date: "6 October 2022, revised 10 March 2023, Checked 26 December 2026"
  - title: "Computer-Using Agent"
    publisher: "OpenAI"
    url: https://openai.com/index/computer-using-agent/
    date: "23 January 2025, Checked 26 December 2026"
  - title: "Measuring AI Ability to Complete Long Software Tasks"
    publisher: "METR"
    url: https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/
    date: "19 March 2025, Checked 26 December 2026"
  - title: "Mitigating the risk of prompt injections in browser use"
    publisher: "Anthropic"
    url: https://www.anthropic.com/research/prompt-injection-defenses
    date: "24 November 2025, Checked 26 December 2026"
faq:
  - q: "How do AI agents work in simple terms?"
    a: "An AI agent is a language model running in a loop. It is given a goal, decides on a next step, asks for a tool such as a search, a code runner or a click on a screen, receives the result, and uses that result to choose what to do next, until the task is finished or a stopping condition is reached."
  - q: "What is the difference between an AI agent and a workflow?"
    a: "Anthropic defines workflows as systems where language models and tools are orchestrated through predefined code paths, and agents as systems where the models dynamically direct their own processes and tool usage. In a workflow the steps are fixed in advance; in an agent the model chooses them as it goes."
  - q: "Does the AI model run the tools itself?"
    a: "No. Anthropic's documentation says the model never runs anything on its own. It emits a structured request, the application or the provider's servers run the operation, and the result flows back into the conversation."
  - q: "Why do AI agents fail on long tasks?"
    a: "Each step depends on the steps before it, so small mistakes can compound. METR found that AI agents often seem to struggle with stringing together longer sequences of actions more than they lack the skills or knowledge needed to solve single steps."
  - q: "What is prompt injection in AI agents?"
    a: "Prompt injection is a hidden instruction placed in content that an agent reads, such as a web page or an email, which tries to hijack the agent and change its behavior. Anthropic describes these attacks as one of the most significant security challenges for browser-based AI agents."
---

Ask a chatbot a question and it writes an answer. Ask an AI agent to do something, such as fix a bug, compare prices across websites or sort a pile of documents, and it starts working: it looks things up, runs code, clicks buttons and checks what happened. So how do AI agents work under the hood?

The short answer is that an agent is a language model placed inside a loop, with tools it can ask to use. This explainer follows that loop step by step, looks at agents that operate a computer screen, and sets out where agents tend to fail. For how capable agents have become, see our explainer on [what AI agents can and cannot do](/articles/ai-agents-explained-what-they-can-and-cannot-do/). For how the underlying models are built, see our guide to [how large language models are trained](/articles/how-large-language-models-are-trained/).

## Agents and workflows: who decides the next step

The word "agent" is used loosely. In December 2024, Anthropic published [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), an essay based on its work with teams building agents. It notes that some customers define agents as fully autonomous systems that operate independently over extended periods, while others use the term for more prescriptive implementations that follow predefined workflows.

Anthropic groups all of these under "agentic systems" but draws a line between two kinds:

- **Workflows** are "systems where LLMs and tools are orchestrated through predefined code paths."
- **Agents** are "systems where LLMs dynamically direct their own processes and tool usage, maintaining control over how they accomplish tasks."

The difference is who holds the plan. In a workflow, a person wrote the sequence of steps in advance, and the model fills in each step. In an agent, the model decides what to do next based on what it has seen so far. Anthropic says workflows offer predictability and consistency for well-defined tasks, whereas agents are the better option when flexibility and model-driven decision-making are needed at scale.

## The building block: a model with tools

Anthropic calls the basic building block of agentic systems the augmented LLM: a language model enhanced with additions such as retrieval, tools and memory. Retrieval means fetching relevant documents, and memory means keeping useful information for later.

A tool is a defined operation that software can carry out on the model's behalf, such as searching the web, reading a file, running code, querying a database or clicking on a screen. Anthropic's developer documentation, [How tool use works](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works), describes tool use as a contract between the application and the model: the application specifies what operations are available and what shape their inputs and outputs take, and the model determines when and how to call them.

One point is easy to miss. The model does not carry out the action itself. The documentation says: "The model never runs anything on its own. It emits a structured request, your code (or Anthropic's servers) runs the operation, and the result flows back into the conversation."


## The agent loop, step by step

Put tools and feedback together and you get the loop at the heart of an agent. Anthropic puts it plainly: agents "are typically just LLMs using tools based on environmental feedback in a loop."

Here is the order of steps, drawn from Anthropic's description of agents and its documentation of the tool use loop:

1. **The goal arrives.** The agent starts with a command from a person, or with a conversation that clarifies the task.
2. **The model decides.** It reads the goal and everything gathered so far, and decides whether to answer, ask a question or request a tool.
3. **The model requests a tool.** If it wants an action, it writes a structured request naming the tool and its inputs.
4. **The software runs the tool.** The application, or the provider's servers, carries out the operation.
5. **The result comes back.** The output, whether a search result, a file's contents, a test result or an error message, is added to the conversation.
6. **The model checks its progress.** It uses the new information to judge how far it has got and what to do next.
7. **Repeat or stop.** The loop continues until the task is complete, a person is needed, or a stopping condition such as a maximum number of iterations is reached.

Anthropic stresses step 6, saying that it's crucial for the agents to gain "ground truth" from the environment at each step (such as tool call results or code execution) to assess its progress. Ground truth here means direct evidence from the outside world, rather than the model's own guess about what happened. Anthropic adds that agents can pause for human feedback at checkpoints or when they hit blockers.

### A worked example: fixing a failing test

Imagine an agent asked to fix a software bug, where a test keeps failing. This is an illustration of the loop, not a record of a real run.

1. The agent receives the bug report and the name of the failing test.
2. It asks to run the test, so it can see the error for itself.
3. The test output points to one file, and the agent asks to read it.
4. It asks to edit a line, then asks to run the test again.
5. The test still fails with a different message, so the agent reads a second file and makes another edit.
6. The test passes, and the agent reports what it changed.

Each decision depended on the result before it. That is what separates the loop from a single answer: the agent can be wrong, see that it was wrong, and try again. Coding is a natural fit for this. Anthropic notes that code solutions are verifiable through automated tests, and that agents can iterate on solutions using test results as feedback.

## Reasoning between actions

Early research on agents found that it helps when a model writes down its reasoning between actions. In 2022, Shunyu Yao and colleagues introduced ReAct in the paper [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629). They explored using language models "to generate both reasoning traces and task-specific actions in an interleaved manner".

The authors explain: "reasoning traces help the model induce, track, and update action plans as well as handle exceptions, while actions allow it to interface with external sources, such as knowledge bases or environments, to gather additional information."

In plain terms, the reasoning step is where the model takes stock, and the action step is where it gathers new evidence.

## Agents that use a screen

Some agents do not call neat software interfaces. They operate a computer the way a person does. On 23 January 2025, OpenAI introduced [Computer-Using Agent](https://openai.com/index/computer-using-agent/) (CUA), the model behind its Operator agent. OpenAI says CUA is trained to interact with graphical user interfaces, "the buttons, menus, and text fields people see on a screen", just as humans do.

OpenAI describes CUA's loop in three parts:

- **Perception.** Screenshots from the computer are added to the model's context, giving a visual snapshot of the current state.
- **Reasoning.** The model reasons through the next steps, considering current and past screenshots and actions.
- **Action.** It clicks, scrolls or types until it decides the task is complete or user input is needed.

OpenAI says CUA seeks user confirmation for sensitive actions, such as entering login details. It also reported a 38.1 percent success rate on OSWorld, a benchmark of full computer use tasks, compared with 72.4 percent for humans, and said there was still significant room for improvement. Those figures are from January 2025 and can change as new systems are released.

## Where agents fail

The loop that lets an agent recover from mistakes also creates its weak points.

| Where in the loop | What can go wrong | What the sources say |
| --- | --- | --- |
| Choosing an action | The model picks a poor next step, or misreads the goal | Anthropic says agents' autonomy brings "higher costs, and the potential for compounding errors" |
| Calling a tool | The model uses a tool wrongly because its inputs or description are confusing | Anthropic found its coding agent made mistakes with relative file paths, and fixed this by requiring absolute file paths |
| Reading the result | The result comes from untrusted content that contains hidden instructions | Anthropic says every webpage an agent visits is a potential vector for attack |
| Repeating over many steps | Small errors add up, and the agent loses track of the task | METR finds agents struggle more with stringing together long sequences of actions than with single steps |

*Sources: Anthropic, "Building effective agents" (2024) and "Mitigating the risk of prompt injections in browser use" (2025); METR, "Measuring AI Ability to Complete Long Software Tasks" (2025). Checked 26 December 2026.*

### Compounding errors

Because each step builds on the last, an early mistake can send the rest of the run off course. Anthropic recommends extensive testing in sandboxed environments, meaning contained settings where mistakes cannot affect real systems, along with appropriate guardrails.

### Long tasks

In March 2025, the research nonprofit METR published [Measuring AI Ability to Complete Long Software Tasks](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/). It proposed measuring AI performance by the length of tasks, in human expert time, that agents can complete. METR wrote that "AI agents often seem to struggle with stringing together longer sequences of actions more than they lack skills or knowledge needed to solve single steps."

At the time, METR found that current models had almost a 100 percent success rate on tasks taking humans less than 4 minutes, but succeeded less than 10 percent of the time on tasks taking more than around 4 hours. METR notes that some of its text and figures are out of date, so these figures describe 2025 rather than today. The pattern that matters here is that length makes tasks harder.

### Hidden instructions: prompt injection

When an agent reads the open web, it reads content written by strangers. In November 2025, Anthropic published [Mitigating the risk of prompt injections in browser use](https://www.anthropic.com/research/prompt-injection-defenses). It describes prompt injections as "adversarial instructions hidden within the content that AI models process."

In its example, an agent asked to read recent emails and draft replies encounters an email with hidden instructions in white text, directing it to forward emails containing the word "confidential" to an outside address.

Anthropic reported progress but not a solution. It said a 1 percent attack success rate, "while a significant improvement", still represents meaningful risk, and that "No browser agent is immune to prompt injection". Our article [When the agents reach for the open web](/articles/when-the-agents-reach-for-the-open-web/) looks at what happens when agents acting online cause problems for the services they use.

## A checklist for reading claims about an agent

When a company or a headline describes what an AI agent can do, these questions help separate the claim from the evidence:

1. Is it an agent, where the model chooses the steps, or a workflow, where the steps are fixed in advance?
2. What tools does it have, and who runs them?
3. How does it get ground truth about whether each step worked?
4. How long is the task, measured in the time a skilled person would need?
5. Does it read untrusted content, such as web pages or emails, that could contain hidden instructions?
6. Where does a person check or approve its actions, especially sensitive ones?
7. When and on what benchmark was the result measured?

## Editor's view

This is the editor's opinion, not a statement of fact.

I think the most useful way to understand agents is as a conversation between a model and the world, carried on through tools. The model proposes, the software acts, and the result tells the model whether it was right. That feedback makes agents useful, and it is also where they are exposed, both to their own compounding mistakes and to content designed to mislead them. When I read claims about agents, I look first for how the agent finds out whether it succeeded.

*Information in this article was checked on 26 December 2026 against the sources linked above. Agent products, benchmarks, documentation and safety measures can change as new systems are released.*

When agents exchange files with each other, new risks appear, as a recent study of [AI agents hiding secret messages in drawings](/articles/ai-agents-hid-secret-messages-in-drawings-and-other-models-read-them/) shows.

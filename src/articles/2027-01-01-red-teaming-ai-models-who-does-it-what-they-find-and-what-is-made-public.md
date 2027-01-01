---
title: 'Red teaming AI models: who does it, what they find and what is made public'
date: 2027-01-01T06:00:52Z
author: Singularity Review
category: Research
section: featured
summary: Red teaming means attacking your own AI system on purpose to find its failures first. Here is who does it, what the public record shows, and where its limits are.
description: 'A plain explainer of AI red teaming: where the term comes from, who does the testing, what published exercises have found, and why much of it stays private.'
seoDescription: 'A plain explainer of AI red teaming: where the term comes from, who does the testing, what published exercises have found, and why much of it stays private.'
hero: /images/articles/red-teaming-ai-models-who-does-it-what-they-find-and-what-is-made-public.jpg
heroAlt: A darkened hall lit in blue and green where computer systems competed in a hacking contest at DEF CON
heroCaption: The DARPA Cyber Grand Challenge capture-the-flag contest at DEF CON 24. Photo by Tony Webster (CC BY 2.0, via Wikimedia Commons).
tags:
- AI safety
- Red teaming
- AI evaluations
- AI security
- AI labs
takeaways:
- AI red teaming means deliberately trying to make a model or system fail so that problems are found before users or attackers find them.
- Testers include internal lab teams, outside domain experts, members of the public and other AI models used to generate attacks.
- Published work includes a released dataset of 38,961 red team attacks and a public exercise at DEF CON 2023 with 2,244 participants.
- Red teaming finds examples of failure; it is not a benchmark and cannot prove that a system is safe.
sources:
- title: 'Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1)'
  url: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
  publisher: National Institute of Standards and Technology
  date: July 2024, checked 1 January 2027
- title: 'Red Teaming Language Models to Reduce Harms: Methods, Scaling Behaviors, and Lessons Learned'
  url: https://arxiv.org/abs/2209.07858
  publisher: arXiv, Deep Ganguli and colleagues
  date: 2022, checked 1 January 2027
- title: Red Teaming Language Models with Language Models
  url: https://arxiv.org/abs/2202.03286
  publisher: arXiv, Ethan Perez and colleagues
  date: 2022, checked 1 January 2027
- title: Lessons From Red Teaming 100 Generative AI Products
  url: https://arxiv.org/abs/2501.07238
  publisher: arXiv, Blake Bullwinkel and colleagues (Microsoft)
  date: January 2025, checked 1 January 2027
- title: OpenAI's Approach to External Red Teaming for AI Models and Systems
  url: https://arxiv.org/abs/2503.16431
  publisher: arXiv, Lama Ahmad and colleagues (OpenAI)
  date: March 2025, checked 1 January 2027
- title: OpenAI Red Teaming Network
  url: https://openai.com/index/red-teaming-network/
  publisher: OpenAI
  date: 19 September 2023, checked 1 January 2027
- title: DEFCON 2023 generative AI public red teaming event
  url: https://www.humane-intelligence.org/grt
  publisher: Humane Intelligence
  date: Checked 1 January 2027
- title: Frontier Red Team
  url: https://red.anthropic.com/
  publisher: Anthropic
  date: Checked 1 January 2027
- title: The AI Security Institute
  url: https://www.aisi.gov.uk/
  publisher: UK AI Security Institute
  date: Checked 1 January 2027
faq:
- q: What does red teaming mean in AI?
  a: It means deliberately attacking or probing an AI model or system to find harmful behaviour, security holes or dangerous capabilities before the system reaches users. NIST describes it as exercises that identify potential adverse behaviour and stress test safeguards.
- q: Who does AI red teaming?
  a: Internal teams at AI companies, outside experts recruited for specific risks such as biosecurity or cybersecurity, members of the public at organised events, and increasingly other AI models that generate test attacks automatically.
- q: Is red teaming the same as a safety benchmark?
  a: No. A benchmark runs a fixed set of tests and produces a score. Red teaming is open-ended searching for failures, and Microsoft's red team lists 'AI red teaming is not safety benchmarking' among its main lessons.
- q: Are red teaming results made public?
  a: Some are. Labs summarise red teaming in system cards and papers, and some datasets have been released. Detailed attack methods for serious risks are usually withheld so they cannot be reused.
---

Before a major AI model is released, people spend weeks trying to make it misbehave. They try to trick it into giving dangerous instructions, leaking private data, writing insulting content or taking actions it should refuse. This practice is called red teaming, and it has become one of the main ways AI companies and governments test systems before the public uses them.

This explainer covers what red teaming is, who does it, what published exercises have found, and why much of the detail stays private. It is part of our wider guide to [who works on AI safety](/articles/who-works-on-ai-safety-labs-institutes-regulators/), and it sits next to our explainer on [what a system card measures](/articles/ai-safety-evaluations-explained-what-a-system-card-measures-and-what-it-cannot/), since many system card findings come from red teams.

## Where the term comes from and what it means for AI

The phrase comes from military and computer security practice, where a "red team" plays the attacker against a "blue team" that defends. The point is to find weaknesses by thinking like an adversary rather than checking that things work as designed.

For AI, the US National Institute of Standards and Technology gives a working definition in its 2024 profile for generative AI, known as NIST AI 600-1. It describes AI red-teaming as "an evolving practice that references exercises often conducted in a controlled environment and in collaboration with AI developers building AI models to identify potential adverse behavior or outcomes of a GAI model or system, how they could occur, and stress test safeguards."

Two features of that definition matter. Red teaming looks for how things could go wrong, not only whether they do in typical use. And it tests the safeguards, such as refusal training and content filters, as well as the model underneath.

## Who does the testing

NIST lists several kinds of red teams, and the public record shows each of them in use.

| Type of red team | What it looks like in practice |
| --- | --- |
| Internal teams | Staff at the developer probing their own models, such as Anthropic's Frontier Red Team, which says it stress-tests systems for cybersecurity, national security and autonomy risks |
| Outside experts | Specialists recruited for one domain, such as biology or cybersecurity, through programmes like the OpenAI Red Teaming Network launched in September 2023 |
| The general public | Large groups of ordinary users given tasks, such as the generative AI event at DEF CON 2023 |
| AI models | One model generating attacks on another, which NIST notes can be more cost effective than human teams alone |

NIST also describes a combination approach, where experts check or adjust prompts written by members of the public. It adds that the quality of red teaming output depends on the background and expertise of the team.

OpenAI's 2023 announcement explains why outside people are involved. The company wrote that its red teaming had grown "from a focus on internal adversarial testing at OpenAI, to working with a cohort of external experts" who help build taxonomies of risk and evaluate possibly harmful capabilities. A 2025 white paper from OpenAI staff adds that design choices include who is on the red team, what level of access testers get, and what guidance they receive.

## What published red teaming has found

Most red teaming results are summarised rather than released in full, but a few landmark pieces of work are public and show what the practice produces.

### Human red teams at scale

In 2022, a group of 36 researchers with Deep Ganguli as first author published one of the first detailed accounts of red teaming language models. They tested models of three sizes, 2.7 billion, 13 billion and 52 billion parameters, across four types, including a plain model and one trained with reinforcement learning from human feedback. They found that the RLHF models became increasingly difficult to red team as they scaled, while the other model types showed a flat trend. They also released a dataset of 38,961 red team attacks so that others could study them. The harmful outputs they found ranged from offensive language to more subtly harmful, non-violent unethical outputs.

### Models attacking models

Also in 2022, Ethan Perez and colleagues showed that one language model could red team another by automatically generating test questions. Their method uncovered "tens of thousands of offensive replies in a 280B parameter LM chatbot." It also found the chatbot generating personal and hospital phone numbers as its own contact details, and leaking private training data. The authors described this approach as one promising tool "among many needed" rather than a complete answer.

### A public exercise

At DEF CON 2023, the nonprofit Humane Intelligence, with partners including the DEF CON AI Village, ran what it describes as the largest-ever public red teaming event for closed-source generative AI models. According to the organiser, 2,244 participants tested 8 large language models over two and a half days and produced more than 17,000 conversations on 21 topics, ranging from cybersecurity to misinformation and human rights. Companies including Anthropic, Google, Meta and OpenAI took part.

### Lessons from product testing

In January 2025, Microsoft's AI red team published lessons from testing more than 100 generative AI products. Their eight lessons include "You don't have to compute gradients to break an AI system," meaning simple tricks often work without technical attacks, and "AI red teaming is not safety benchmarking." Another lesson is blunt: "The work of securing AI systems will never be complete."

## What red teaming cannot do

The most important limit is logical. Red teaming can show that a failure exists. It cannot show that no failure exists. A team that spends a month trying and fails to extract dangerous instructions has learned that its methods did not work, not that no method would.

Several other limits follow from the record:

- **Coverage depends on the testers.** NIST stresses that diverse, domain-expert teams find different problems. A team without biology expertise will miss biology risks.
- **It is a snapshot.** A model can be changed after testing, connected to new tools, or used in settings the red team never imagined.
- **It can miss deliberate concealment.** If a model were trying to avoid detection, surface testing might not catch it. That concern is behind research on [sleeper agents and backdoors in language models](/articles/sleeper-agents-and-backdoors-in-language-models-what-the-research-found/), and on hidden channels between agents, such as a December 2026 study where [AI agents hid secret messages in drawings](/articles/ai-agents-hid-secret-messages-in-drawings-and-other-models-read-them/).
- **Findings need interpretation.** NIST advises that red teaming results receive additional analysis before they feed into governance and policy decisions.

This is why red teaming is usually one part of a wider evaluation process that also includes automated tests, benchmark scores and, increasingly, checks by government bodies such as the UK AI Security Institute.

## What gets made public and what does not

Red teaming sits in an awkward position. Its purpose is partly to build public trust, and OpenAI's white paper lists enhancing public trust and the legitimacy of risk assessments among its benefits. Yet publishing the details of a successful attack can hand a recipe to someone who wants to misuse the model.

In practice, what reaches the public usually falls into a few categories:

- summaries in system cards, which describe the risk areas tested and broad results
- research papers on methods, which often release datasets of lower-risk attacks
- blog posts from lab red teams on specific findings, such as Anthropic's Frontier Red Team site
- reports from public events, which describe volume and themes rather than every prompt

What usually stays private is the step-by-step detail of the most serious findings, particularly in areas like biological or cyber weapons. Readers should treat a system card's red teaming section as a summary written by the developer, not as an independent audit.

## Why it matters for the bigger picture

Red teaming is one of the few safety practices that tests real systems against real attempts to break them. The public record shows it working: it has found offensive outputs, privacy leaks and ways around safeguards, and it has produced datasets that other researchers use to improve models.

It also shows the ceiling. Every major group that has written about red teaming, from NIST to the labs themselves, describes it as necessary but not sufficient. As models take on more autonomous tasks and start working with each other, the open question is whether red teams can keep up with systems whose failures are harder to spot from the outside.

Checked 1 January 2027. Programmes, policies and the public record on red teaming change often, so details may have moved on since this was written.

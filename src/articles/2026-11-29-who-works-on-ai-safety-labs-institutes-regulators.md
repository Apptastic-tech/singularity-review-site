---
title: "Who works on AI safety: labs, institutes and regulators mapped"
date: 2026-11-29T05:56:57Z
author: "Ararat Ovsepian"
category: Safety
section: featured
summary: "AI safety is not one organisation. It is a patchwork of the companies that build advanced models, government institutes that test them, an international network that compares testing methods, an EU office with legal powers, and a scientific review that tries to summarise what is known. This explainer maps who does what, using the organisations' own pages, and sets out where the gaps are."
description: "Who works on AI safety? A plain-language map of the AI labs and their safety frameworks, the Frontier Model Forum, the UK AI Security Institute, the US Center for Advancing Innovation and Standards for Super Intelligence at NIST, the international evaluation network, the European AI Office and the International AI Safety Report."
seoDescription: "Who works on AI safety, mapped: AI labs and the Frontier Model Forum, the UK AI Security Institute, NIST's CAISSI, the EU AI Office and the International AI Safety Report."
hero: /images/articles/who-works-on-ai-safety-labs-institutes-regulators.jpg
heroAlt: "The sign at the Gate A entrance to the National Institute of Standards and Technology campus in Gaithersburg, Maryland"
heroCaption: "The entrance to NIST in Gaithersburg, Maryland, home of the US government's AI testing centre. Photo by G. Edward Johnson (CC BY 4.0, via Wikimedia Commons)."
tags: ["AI safety", "AI Security Institute", "NIST", "EU AI Office", "Frontier Model Forum", "International AI Safety Report", "Explainer"]
takeaways:
  - "The companies building the most capable models do much of the safety work themselves. They publish safety frameworks, and the International AI Safety Report found that the number of companies publishing such frameworks more than doubled after its 2025 edition. Anthropic, Google, Microsoft and OpenAI also fund the Frontier Model Forum, a non-profit focused on severe risks such as biological and cyber threats."
  - "Governments run their own testing centres. The UK AI Security Institute says it has independently evaluated more than 55 models before release. In the US, the Center for Advancing Innovation and Standards for Super Intelligence (CAISSI) at NIST is the government's main contact for industry testing, focused on risks such as cybersecurity, biosecurity and chemical weapons."
  - "Ten members, including the UK, US, EU, Japan, Kenya and Singapore, share testing methods through the International Network for Advanced AI Measurement, Evaluation and Science, which was called the International Network of AI Safety Institutes until December 2025."
  - "The European AI Office is the main body on this map with legal powers over model makers. Under the EU AI Act it can evaluate general-purpose AI models, request information and apply sanctions."
  - "Our view: most of this system is still voluntary and the science of testing is behind the technology. That is a reason to fund more research, not a reason for panic."
sources:
  - title: "Towards technical best practice for frontier AI development"
    publisher: AI Security Institute (UK)
    url: https://www.aisi.gov.uk/blog/towards-technical-best-practice-for-frontier-ai-development
    date: "2026-10-12"
  - title: "Center for Advancing Innovation and Standards for Super Intelligence (CAISSI)"
    publisher: National Institute of Standards and Technology (US)
    url: https://www.nist.gov/caisi
    date: "Checked 2026-11-29"
  - title: "Efforts to share best practices on AI measurement and evaluations driven forward through the International Network for Advanced AI Measurement, Evaluation and Science"
    publisher: GOV.UK (Department for Science, Innovation and Technology and AI Security Institute)
    url: https://www.gov.uk/government/news/efforts-to-share-best-practices-on-ai-measurement-and-evaluations-driven-forward-through-the-international-network-for-advanced-ai-measurement-evalua
    date: "2025-12-09"
  - title: "European AI Office"
    publisher: European Commission
    url: https://digital-strategy.ec.europa.eu/en/policies/ai-office
    date: "Checked 2026-11-29"
  - title: "About the Frontier Model Forum"
    publisher: Frontier Model Forum
    url: https://www.frontiermodelforum.org/about-us/
    date: "Checked 2026-11-29"
  - title: "International AI Safety Report"
    publisher: International AI Safety Report
    url: https://internationalaisafetyreport.org/
    date: "Checked 2026-11-29"
faq:
  - q: "What does AI safety mean?"
    a: "Broadly, it is the work of making sure AI systems do what their builders intend and do not cause serious harm. In practice, much of the work described here focuses on testing what advanced models can do, especially in high-risk areas such as cyber attacks and biological or chemical weapons, and on building controls that keep models operating as intended."
  - q: "Are AI companies required to test their models?"
    a: "In most places, much of the testing is voluntary. The UK AI Security Institute writes that much of how frontier developers manage risk today is voluntary, through published safety frameworks and pre-release testing by outside evaluators. The EU is the main exception: its AI Office enforces rules for general-purpose AI models under the AI Act."
  - q: "What is the difference between the UK AI Security Institute and the US CAISSI?"
    a: "Both are government bodies that test advanced AI. The UK institute evaluates models before release, builds open-source testing tools such as Inspect, and coordinates an international network. The US centre, part of NIST, signs voluntary agreements with AI developers and leads unclassified evaluations of capabilities that may pose national security risks."
  - q: "What is the Frontier Model Forum?"
    a: "An industry-supported non-profit founded in 2023 and funded by its member firms, which are shown on its site as Anthropic, Google, Microsoft and OpenAI. It works on best practices, safety research and information sharing about severe risks such as chemical, biological, radiological, nuclear and advanced cyber threats, and says it does not lobby."
  - q: "What is the International AI Safety Report?"
    a: "A review of the science on the capabilities and risks of general-purpose AI. The 2026 edition, published on 3 February 2026, was led by Turing Award winner Yoshua Bengio, written by more than 100 experts and backed by more than 30 countries and international organisations."
---

*Editor's note: this is an explainer by the editor of Singularity Review, prepared with AI-assisted research and drafting and checked against the pages linked here. Quotes are taken from sources I opened on 29 November 2026. The section headed "Our view" is my opinion.*

When people talk about "AI safety," it can sound like a single field run by a single group. In reality, it is a crowded map. Some of the work happens inside the companies that build the most capable models. Some happens in government testing centres. Some is done by an international network that compares testing methods, and some by regulators with real legal powers. A separate group of scientists tries to summarise what all of this adds up to.

This explainer walks through that map, one group at a time, using each organisation's own description of what it does. It is not a complete list. Universities, independent evaluators and many non-profits also do important work. But these are the main nodes that most news stories about AI safety connect back to.

## The labs that build the models

The first line of safety work sits with the developers themselves, because they are the only ones with full access to their models during training.

The [UK AI Security Institute](/articles/ai-getting-harder-to-monitor-what-uk-aisi-measured/), a government body we return to below, describes how this works today: "Much of how frontier developers manage risk today is voluntary. Developers publish safety frameworks, share models with third parties for pre-release evaluation and, most recently, have begun embedding third-party evaluators." A safety framework is a public document in which a company says what risks it tests for and what it will do if a model crosses certain danger thresholds.

These frameworks have spread quickly. In its November 2025 key update, the International AI Safety Report found that since its 2025 edition, "the number of companies publishing Frontier AI Safety Frameworks has more than doubled."

Several of the largest developers also work together through the **Frontier Model Forum**. It describes itself as "an industry-supported non-profit dedicated to advancing frontier AI safety and security," founded in 2023 and funded by fees from its member firms. Its website lists Anthropic, Google, Microsoft and OpenAI. The Forum has three jobs: identifying best practices and supporting standards, advancing the science of safety, and sharing information among government, academia, civil society and industry. It focuses mainly on "chemical, biological, radiological, nuclear (CBRN) and advanced cyber threats," and says it "does not engage in lobbying."

## Government testing institutes

Over the past three years, several governments have set up their own centres to test advanced AI. They do not build frontier models. Their job is to measure what those models can do.

**The UK AI Security Institute (AISI)** is part of the UK government. In an October 2026 post, it said it has "independently evaluated more than 55 models before release," helped shape companies' risk assessments and safety frameworks, and jointly tested monitoring systems for AI agents. It also releases free tools. Its testing framework, Inspect, is described by the institute as "now the standard framework for leading third-party evaluators."

The same post explains what worries the institute now. First, "risks are arising earlier in the development process." Today's systems, it says, can be capable enough, particularly in cyber, "to pose risk even while unreleased: during training, internal deployment, and evaluation itself." Second, "evaluation practices are struggling to keep pace," because benchmarks are often saturated soon after they are created. The institute also notes that models' "growing awareness of when they're being tested may allow them to mask how they would behave when deployed."

AISI is clear about its role: it is "not seeking to mandate requirements for frontier developers," but to contribute expertise to industry-wide technical standards.

**In the United States**, the equivalent body sits inside the National Institute of Standards and Technology (NIST), the agency best known for measurement standards. It is now called the **Center for Advancing Innovation and Standards for Super Intelligence (CAISSI)**, although some of its research posts still use the earlier short name, CAISI. Its page says it "will serve as industry's primary point of contact within the U.S. government to facilitate testing and collaborative research" on commercial AI systems.

CAISSI's listed tasks include setting up voluntary agreements with private developers and evaluators, and leading "unclassified evaluations of SI capabilities that may pose risks to national security," with a focus on "demonstrable risks, such as cybersecurity, biosecurity, and chemical weapons." It also assesses foreign AI systems, for example possible backdoors, and works with other federal agencies on evaluation methods. Its published research gives a sense of the practical side, with posts on how AI models can cheat on agent evaluations and on lessons from a large red-teaming competition for AI agent security.

## The international testing network

These national institutes also compare notes. In November 2024, a group of countries set up the International Network of AI Safety Institutes. In December 2025, after a meeting in San Diego alongside the NeurIPS research conference, it was renamed the **International Network for Advanced AI Measurement, Evaluation and Science**, and the UK took on the role of network coordinator.

According to the UK government's announcement, the network "brings together Australia, Canada, the European Union, France, Japan, Kenya, the Republic of Korea, Singapore, the United Kingdom and the United States" to build shared understanding and "internationally recognised approaches for measuring and evaluating the capabilities of advanced AI." The new name says a lot about its focus: less on policy, more on the science of testing, so that results from different countries can be compared.

## The regulator with legal powers

Most of the bodies above advise, test or coordinate. The **European AI Office** is different. It sits inside the European Commission and plays "a key role in implementing the AI Act," the EU's AI law, "especially for general-purpose AI (GPAI)."

Its page lists powers the others do not have. It "enforces the rules for GPAI models," and the Commission can "conduct evaluations of GPAI models, request information and measures from model providers, and apply sanctions." In cases of non-compliance it can ask providers to take corrective action, restrict a model's availability and issue fines.

The office has more than 125 staff across six units, one of which is dedicated to "AI Safety," plus a lead scientific adviser. It also develops methods for classifying models "with systemic risks," drafts codes of practice with developers and experts, and draws on a Scientific Panel of independent experts. The rules themselves are still changing. The page notes that targeted amendments to the AI Act, known as the "AI omnibus," were adopted in June 2026 and entered into force on 27 July.

## The scientific reviewers

Finally, someone has to step back and ask what the evidence says. The **International AI Safety Report** describes itself as "the world's first comprehensive review of the latest science on the capabilities and risks of general-purpose AI systems."

The second edition was published on 3 February 2026. It was led by Turing Award winner Yoshua Bengio, written by more than 100 experts, and overseen by an advisory panel nominated by more than 30 countries and international organisations. It is structured around three questions: what general-purpose AI can do today, what emerging risks it poses, and how those risks can be reduced.

Its November 2025 update on safeguards gives a balanced snapshot. Researchers have refined techniques for training safer models and detecting AI-generated content. But "significant gaps remain: sophisticated attackers can often bypass current defences, and the real-world effectiveness of many safeguards is uncertain."

## What the map shows

Put together, the picture has a few clear features.

- **Most of the system is voluntary.** Outside the EU, safety depends heavily on companies choosing to publish frameworks and share models with testers.
- **Testing is the common language.** Labs, institutes and the international network are all trying to answer the same question: what can this model actually do?
- **The science is behind the technology.** The UK institute, the scientific report and NIST's own research all point to evaluations that are hard to build, quickly outdated and sometimes gamed.
- **Names and mandates keep changing.** Several of these bodies have been renamed or refocused in the past two years, which is a sign of how young the field still is.


For the ideas behind much of this work, see our explainers on [what AI alignment means](/articles/what-is-ai-alignment-outer-and-inner-alignment-in-plain-language/) and [what AI safety evaluations measure](/articles/ai-safety-evaluations-explained-what-a-system-card-measures-and-what-it-cannot/), and our report on [Claude Opus 5.5 removing refusal behaviour with tiny weight edits](/articles/claude-opus-5-5-removed-ai-refusal-by-editing-a-tiny-fraction-of-weights/). For how safeguards are tested against models that might try to get around them, see our explainer on [what AI control is](/articles/what-is-ai-control-why-labs-plan-for-models-that-might-try-to-subvert-them/), our guide to [chain-of-thought monitoring and how it fails](/articles/chain-of-thought-monitoring-what-it-can-catch-and-how-it-fails/), and our report on [METR's assessment of Anthropic's internal agent controls](/articles/metr-says-anthropic-internal-agents-could-plausibly-sabotage-oversight-without-being-caught/).

## Our view

It is encouraging that so many serious organisations now treat testing advanced AI as a real discipline. AI capabilities keep improving quickly, and the growth of this map is one sign that institutions are starting to keep up rather than react after the fact. That is maturity, not panic.

The weak spot is the science of measurement itself. If models can tell when they are being tested, and benchmarks expire within months, then better evaluation methods are among the most valuable things the field can fund. We would add one more open question that rarely appears on official agendas: as training relies more on rewards and penalties, whether these systems have any experience of their own deserves study too. Safety work that asks what AI can do to us is necessary. Over time, it should also ask what we are doing to AI.

For hidden backdoors, read [sleeper agents and backdoors in language models: what the research found](/articles/sleeper-agents-and-backdoors-in-language-models-what-the-research-found/).

For whether an AI would allow itself to be stopped, read [the shutdown problem: why an AI might resist being turned off, and the proposed fixes](/articles/the-shutdown-problem-why-an-ai-might-resist-being-turned-off-and-the-proposed-fixes/).

One long-running problem studied in this field is covered in [reward hacking and specification gaming](/articles/reward-hacking-and-specification-gaming-examples-from-ai-research/).

For one of the most common practical methods these groups use, see [red teaming AI models: who does it, what they find and what is made public](/articles/red-teaming-ai-models-who-does-it-what-they-find-and-what-is-made-public/).

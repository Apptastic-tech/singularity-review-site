---
title: Google puts Gemini 4 Argon on the frontier after a year on the sidelines
description: On Oct. 13 Google made Gemini 4 Argon available worldwide for Pro and Ultra subscribers and via the paid API. It tops the Vals Index for finance, coding, legal and tax work, and undercuts rival frontier pricing through November.
date: 2026-10-15T05:21:00Z
category: Models
hero: /images/articles/google-gemini-4-argon.jpg
heroAlt: "The Google logo"
tags: [Google, Gemini 4 Argon, DeepMind, Vals Index, Antigravity, Frontier models]
heroCaption: "Logo: Google LLC (public domain, via Wikimedia Commons)."
author: Singularity Review
seoDescription: "Google's Gemini 4 Argon tops the Vals Index for finance, coding, legal and tax work and launches with half-price API rates through November for paying users."
takeaways:
  - "On Oct. 13 Google made Gemini 4 Argon available worldwide through the Gemini API, Antigravity for Ultra subscribers, and the Gemini app for Pro and Ultra."
  - "Argon ranked first on the GDP-weighted Vals Index at 68.90 percent, ahead of Claude Sonnet 5.5 and Claude Opus 5.5, though it does not lead every component."
  - "Introductory API pricing is $2 per million input tokens and $10 per million output tokens through Nov. 30, rising to $4 and $20 after that."
  - "Free and Plus users do not get Argon yet, and Google has not said when or if it will reach lower tiers."
sources:
  - title: "Gemini 4 Argon is now available for everyone"
    publisher: "Google"
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/
    date: "2026-10-13"
  - title: "Gemini 4 Argon Model Card"
    publisher: "Google DeepMind"
    url: https://deepmind.google/models/model-cards/gemini-4-argon/
    date: "2026-10-13"
  - title: "Vals Index Leaderboard and Methodology"
    publisher: "Vals AI"
    url: https://vals-ai.com/benchmarks/vals_index
    date: "2026-10-13"
  - title: "Google finally releases Gemini 4 Argon"
    publisher: "The Verge"
    url: https://www.theverge.com/ai-artificial-intelligence/1009862/google-releases-gemini-4-argon
    date: "2026-10-13"
  - title: "Gemini 4 Argon begins rolling out in Gemini app and Antigravity, but only if you pay"
    publisher: "Ars Technica"
    url: https://arstechnica.com/ai/2026/10/gemini-4-argon-begins-rolling-out-in-gemini-app-and-antigravity-but-only-if-you-pay/
    date: "2026-10-13"
updated: "2026-10-15T05:21:00Z"
section: news
---

A day after Meta said it had finally reached the frontier, Google answered with a model it has been sitting on for weeks. On Oct. 13 the company made [Gemini 4 Argon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/) available worldwide: through the Gemini API in AI Studio, for Google AI Ultra subscribers in the Antigravity agent platform, and for Ultra and Pro subscribers in the Gemini app and AI Mode in Search. Koray Kavukcuoglu, Google DeepMind's SVP and Google's chief AI architect, framed the drop as access to a system built for the hardest problems in coding, finance, legal work, cybersecurity and science.

The timing is not accidental. Argon was first revealed in late September and held for a phased Fairwind cybersecurity release before a broad paid rollout. In the months since Gemini 3 in late 2025, Anthropic and OpenAI shipped models that left Google looking late. [The Verge](https://www.theverge.com/ai-artificial-intelligence/1009862/google-releases-gemini-4-argon) noted that Argon lands one day after Meta's [Muse Wonder Full](/articles/meta-muse-wonder-frontier-model/), a reminder that the frontier is no longer a two-lab contest. Google's first major frontier release in nearly a year is meant to close that gap in public.

Independent numbers give the claim a sharper edge than a press blog alone. The [Vals Index](https://vals-ai.com/benchmarks/vals_index), which weights agent performance across finance, coding, legal and tax tasks by each sector's share of U.S. GDP, ranked Gemini 4 Argon first at 68.90 percent as of Oct. 13. Claude Sonnet 5.5 sat at 67.04 percent and [Claude Opus 5.5](/articles/claude-opus-5-5-removed-ai-refusal-by-editing-a-tiny-fraction-of-weights/) at 66.97 percent. Meta's Wonder Full placed fifth at 64.57 percent. Google's [model card](https://deepmind.google/models/model-cards/gemini-4-argon/) reports the same Vals Index figure and adds AutomationBench at 51.3 percent, Vals Finance Agent v2 at 65.4 percent, and Harvey's Legal Agent Benchmark at 19.6 percent, all above the GPT-6 Astra, Claude Fable 5.1 and Claude Opus 5.5 scores listed in that table. No single model leads every component of the Vals Index. Argon leads Finance Agent v2. Claude Opus 5.5 still leads Terminal-Bench 4.0. The headline is leadership on a GDP-weighted composite, not a clean sweep.

What Google wants to sell is depth of work, not a prettier chat window. The blog post stresses a one-million-token unified input-output limit on the Gemini API, a continuation protocol for long agent runs, and internal results: more than 35 percent more agentic code submissions with nearly a third fewer rollbacks inside Antigravity; a Chromium refactor across hundreds of files that the company says compressed months into weeks; and open-source speedups on quantum chemistry and Gemma inference that Google says landed in days rather than months. Wiz, named as a Fairwind partner, is described as using Argon to find and fix a public file download bypass that exposed a master key and administrator access in healthcare infrastructure. Those are company-reported case studies. Outside labs will stress-test the harnesses. The product story is clearer: Argon is aimed at multi-step professional workflows where hedging and cliché answers have been a Gemini complaint for a year.

Pricing is the other lever. Argon launches at an introductory $2 per million input tokens and $10 per million output tokens, with cached input discounted 95 percent, through Nov. 30, 2026. After that the rate becomes $4 and $20, matching Meta's Wonder API and Anthropic's Opus 5.5 list prices. [Ars Technica](https://arstechnica.com/ai/2026/10/gemini-4-argon-begins-rolling-out-in-gemini-app-and-antigravity-but-only-if-you-pay/) notes that even the post-promo rate undercuts GPT-6 Astra and Claude Fable 5 on a per-token basis, though token use per task can erase that gap. Access is gated: Pro and Ultra get the Gemini app; Antigravity and AI Studio agent workflows stay Ultra-only for now; free and Plus users are left waiting. Google has not said when, or if, Argon reaches lower tiers.

Safety paperwork tracks the Frontier Safety Framework. The model card says Google cannot rule out biological and cybersecurity critical capability levels without mitigations, and cannot rule out a stealth and situational awareness threshold. Residual risk assessments, the company says, bring those risks below the relevant thresholds with jailbreak defenses, an automated misalignment monitor, and prompt-injection hardening that cuts Gray Swan Indirect Prompt Injection attack success to 0.7 percent across 15 adaptive attempts. Shortcut attempts on coding benchmarks where models have no incentive to hold back fell to 2 percent, Google's best reported result for Gemini. A fuller safety and security report is linked from the card. None of that settles how enterprises should govern an agent with calendar, code and document access. It does show Google publishing the same style of risk case its peers now ship with a frontier drop. We explain [what AI safety evaluations measure](/articles/ai-safety-evaluations-explained-what-a-system-card-measures-and-what-it-cannot/) in a separate explainer.

For the industry, Oct. 13 resets the scoreboard more than it ends the race. Meta spent Monday claiming a seat at the frontier table. Google spent Tuesday putting a GDP-weighted leaderboard win and a temporary half-price API in front of paying customers, while keeping the model off free tiers and fencing the heaviest agent tooling behind Ultra. Argon is Google's answer to a year of trailing Anthropic and OpenAI: available today, scored first on Vals, priced to invite migration through November, and still short of a promise that every subscriber will get it. The frontier just got crowded again.

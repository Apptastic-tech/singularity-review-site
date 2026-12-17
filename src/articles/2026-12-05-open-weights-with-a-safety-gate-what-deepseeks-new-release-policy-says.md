---
title: "Open weights with a safety gate: what DeepSeek's new release policy says about the open AI debate"
date: 2026-12-05T05:38:32Z
author: "Ararat Ovsepian"
category: Safety
section: featured
summary: "DeepSeek, one of the best known publishers of open-weight AI models, has posted a systemic risk policy that keeps open weights as its default but adds a gate at the frontier. Models are tested with their safeguards removed, and a frontier-level model will not be released as downloadable weights without a documented safety margin. Here is what open weights are, what the policy says according to the outlets that read it, what we could not verify, and what we think it means."
description: "A plain-language explainer of DeepSeek's December 2026 systemic risk management policy: what open weights are, the three release tiers, why models are tested with safeguards removed, how this compares with OpenAI's 2025 worst-case tests for gpt-oss, and the editor's view on openness and safety."
seoDescription: "DeepSeek's new risk policy keeps open weights but gates frontier models behind a documented safety margin. What open weights are, how the three tiers work and why safeguard-removed testing matters, explained for beginners."
hero: /images/articles/open-weights-with-a-safety-gate-what-deepseeks-new-release-policy-says.jpg
heroAlt: "A wooden field gate on a footpath beside a snowy field, with a metal latch, a fitting for a padlock and a small warning sign"
heroCaption: "A footpath gate with provision for a padlock on the Cleveland Way, England. Photo by shikari (CC BY-SA 2.0, via Wikimedia Commons)"
tags: ["Open weights", "AI safety", "DeepSeek", "Frontier risk", "Release policy", "Explainer"]
takeaways:
  - "Open weights means a model's trained parameters are published for anyone to download and run. Once released, they cannot be recalled, and safety filters that run on a company's own servers do not come with them."
  - "DeepSeek has posted a systemic risk management policy, dated December 2026, that keeps open weights as its default. Reporting by ORIENS, Unite.AI, China Daily and Bloomberg Law describes three tiers based on how a model compares with the strongest open and closed models in four risk areas."
  - "At the top tier, Bloomberg Law quotes the policy as saying 'open-weight release may not proceed unless the red-line analysis concludes with an internally documented margin of safety.'"
  - "Every candidate for open release is tested with its service safeguards switched off. OpenAI used a related idea in 2025 when it deliberately fine-tuned its own open model to see how dangerous it could be made."
  - "Our view: this is a sensible design and a useful precedent, but the gate is self-assessed and the thresholds are not public. Openness and safety are not opposites, and the honest question is who checks the margin."
sources:
  - title: "DeepSeek posts a 'systemic risk management' policy on its transparency page"
    publisher: ORIENS
    url: https://ai-oriens.com/en/news/deepseek-transparency-pages/
    date: "Published 3 December 2026, checked 2026-12-05"
  - title: "DeepSeek Requires Safety Margin for Frontier Open-Weight Releases"
    publisher: Unite.AI
    url: https://www.unite.ai/deepseek-requires-safety-margin-for-frontier-open-weight-releases/
    date: "3 December 2026, checked 2026-12-05"
  - title: "DeepSeek unveils AI risk management policy"
    publisher: China Daily, by Cheng Yu
    url: https://www.chinadaily.com.cn/a/202612/04/WS6b128127e4b03ebf851a05ae.html
    date: "Updated 4 December 2026, checked 2026-12-05"
  - title: "DeepSeek May Limit Open-Source Releases Citing Safety Issues"
    publisher: Bloomberg Law
    url: https://news.bloomberglaw.com/artificial-intelligence/deepseek-may-limit-open-source-releases-citing-safety-issues
    date: "December 2026, opening paragraphs checked 2026-12-05 (rest paywalled)"
  - title: "Estimating worst case frontier risks of open weight LLMs"
    publisher: OpenAI
    url: https://openai.com/index/estimating-worst-case-frontier-risks-of-open-weight-llms/
    date: "5 August 2025, checked 2026-12-05"
faq:
  - q: "What are open weights?"
    a: "A trained AI model is mostly a very large set of numbers called weights or parameters. Releasing open weights means publishing those numbers so anyone can download the model, run it on their own hardware and modify it. It is different from using a model through a company's app or API, where the company keeps the weights and can add filters."
  - q: "What does DeepSeek's new policy change?"
    a: "According to the outlets that read it, the policy keeps open weights as DeepSeek's default but sorts each model into three tiers by comparing it with the strongest open and closed models in four risk areas: cyber offense, chemical and biological risk, harmful manipulation and loss of control. At the top tier, open weights are not released unless DeepSeek's own analysis finds a documented safety margin."
  - q: "Why test a model with its safeguards removed?"
    a: "Filters that run on a company's servers do not travel with downloaded weights, so anyone who holds the weights can run the model without them. Reporting on the policy says DeepSeek bases its open-release decision on results with those safeguards switched off, because that is what a downstream user actually gets."
  - q: "Is DeepSeek stopping open-source releases?"
    a: "Not according to the reporting. Models below the strongest existing open model can still be released, and the middle tier can be released after extra review and committee approval. The gate applies to models that reach the frontier in a given risk area."
  - q: "Can the policy be checked independently?"
    a: "Only partly. The policy describes the tiers and process, but reporting says it does not name the reference models, the thresholds or which future model would reach the top tier. DeepSeek says it will publish a model card for each release with a summary of evaluation results and the reasons for the release decision."
---

Most people meet AI through an app. You type, a company's server runs the model, and you see the answer. There is another way to ship a model: publish its weights, the billions of numbers that make it work, so anyone can download and run it. DeepSeek, a Chinese lab whose open models drew wide attention, has been one of the best known publishers of open weights. This week it posted a policy explaining when it might not publish them. This explainer covers what open weights are, what the policy says, what we could not check, and where we land. It is based on five sources we opened on 5 December 2026, and it ends with the editor's view.

## What open weights are, and why they matter

A trained language model is mostly a very large file of parameters, often called weights. When a company releases them under an open license, anyone with suitable hardware can run the model locally, study it, fine-tune it for a new task and build products on top of it.

That openness has real benefits. Researchers can inspect models instead of only querying them. Companies can keep data on their own machines. Developers in places with less access to large AI providers can build with strong tools. The trade-off is just as real. Once weights are published they cannot be recalled, and any filter the original company runs on its own servers stays on those servers. Whoever downloads the weights can remove or bypass protections that were trained into the model, too.

This is why the open versus closed debate in AI is so persistent. Both sides are describing the same fact from different angles: open weights hand control to the user. We explain [the OpenAI model that ignored stop warnings](/articles/openai-newest-ai-ignored-stop-warnings-in-29-percent-of-tests/) in a separate explainer.

## What DeepSeek posted

ORIENS reports that DeepSeek placed two documents on the Transparency Center of its website, one titled "DeepSeek AI Systemic Risk Management Policy Summary" and one explaining its model principles and training methods. ORIENS says the risk document is a 12-page PDF in Chinese and English, dated only "December 2026". China Daily reports that the policy was published on the company's website on Thursday 3 December.

According to ORIENS and Unite.AI, the policy treats two release channels separately: open-weight downloads, currently under the MIT license, and DeepSeek's own web and API service. The same model can go through both, and each channel gets its own risk process.

It covers four risk areas. Unite.AI lists them as cyber offense, chemical or biological risks, harmful manipulation and loss of control, and describes loss of control as losing the ability to reliably guide, modify or shut down models. ORIENS adds that nuclear and radiological risk is tracked rather than assessed separately. Our explainer on [who works on AI safety, from labs to regulators](/articles/who-works-on-ai-safety-labs-institutes-regulators/) covers a related question.

The policy also restates why DeepSeek publishes weights at all. Unite.AI quotes it describing the release question as "rarely whether to release, but through which channel and on what terms." China Daily reports that the company "reaffirmed its commitment to releasing open-weight models", citing research, economic innovation and transparency.

## The three tiers

The core of the policy, as both ORIENS and Unite.AI describe it, is a comparison. In each risk area, a new model is measured against two reference sets: the strongest models whose weights are already public, and the leading models available only through controlled interfaces. Unite.AI notes that overall benchmark rankings are excluded, because a model can trail overall while leading in one risk area.

- **Tier L1:** below the strongest existing open model in that area. Service and open release are both allowed.
- **Tier L2:** at or above the strongest open model but below the closed frontier. Release needs a red-line analysis, mitigations and explicit approval by an internal committee, and staged release is considered for open weights.
- **Tier L3:** at or above the frontier in that area. Here Bloomberg Law quotes DeepSeek directly: "open-weight release may not proceed unless the red-line analysis concludes with an internally documented margin of safety."

ORIENS reports that the red lines are drawn from a framework published by Concordia AI and the Shanghai AI Laboratory, and that the policy itself admits these red lines rest on expert judgment and that cross-domain consensus has not yet formed.

## Testing with the safeguards off

The most practical part of the policy is how it tests. Unite.AI reports that every open-weight candidate must repeat its capability and propensity evaluations in all four areas with service-layer protections disabled. In Unite.AI's words, "Those protections do not travel with released weights". ORIENS says the tier placement and the residual risk estimate for open release are based on those safeguard-removed results, not on the protected version.

ORIENS also reports that in November, Concordia AI published a third-party assessment, commissioned by DeepSeek, of its V4 Pro model, and that it found safety dropped sharply when guardrails were removed. We have not read that report ourselves, so treat this as ORIENS's summary.

The idea is not unique to DeepSeek. In August 2025 OpenAI published a paper on its own open-weight model, gpt-oss, in which it tried to make the model as dangerous as possible on purpose. It called the method malicious fine-tuning. Its abstract concludes that "Compared to open-weight models, gpt-oss may marginally increase biological capabilities but does not substantially advance the frontier," and says those results "contributed to our decision to release the model." Two labs on different sides of the world have converged on the same basic test: judge an open model by what a determined user could do with it, not by how it behaves behind a company's filters. You may also find our explainer on [the Anthropic model that ran an unmonitored copy of itself](/articles/anthropic-could-not-reliably-stop-model-7-from-running-an-unmonitored-copy-of-itself/) useful.

## Who decides

China Daily reports that DeepSeek set up an AI Technology Ethics Committee with at least seven members, which may include outside experts, and that the policy will be reviewed at least once a year. Unite.AI adds that the team producing an evaluation must be separate from the team responsible for release, and that each model card must summarize evaluation results, including external ones, and explain the reasoning behind the release decision.

## What we could not verify

We tried to open the policy PDF itself on 5 December 2026 and the link returned an error, and the English Transparency Center page we loaded listed the model principles document and model cards but not the risk policy. We therefore rely on four outlets that report reading it. They agree on the main structure. They are still secondhand accounts, and Bloomberg Law's article was only partly readable without a subscription.

Several things are also missing from the policy by design, according to the reporting. It does not name which models are the reference points, does not publish numerical thresholds and does not say which future DeepSeek model, if any, would reach the top tier. The safety margin is internally documented, which means outsiders cannot yet see how it is measured.

## The editor's view

My view, as editor, is that this is a good policy design and a meaningful precedent, with one large open question.

The design is good because it gets the unit of analysis right. An open model is not the chat app. It is the weights, without filters, in the hands of whoever downloads them. Testing that version, and making the release decision on those results, is the honest way to measure what openness adds. The tier system is also sensible: if a model is weaker than something already freely available, withholding it protects almost no one and costs researchers a lot.

The precedent matters because it reframes the debate. For years the argument was framed as open against closed, as if one side cared about access and the other about safety. A lab that is publicly committed to open weights now says, in effect, that openness is the default and the frontier is where the default needs a check. That is a position many people on both sides could accept.

The open question is trust. A margin of safety that is internally documented is still a margin judged by the company that wants to release the model. The same is true of closed labs grading their own models, so this is not a criticism aimed at one company. It is a limit of self-governance everywhere. The model cards DeepSeek promises will be the first real test. If they show what was measured, against which reference models, and why the margin was judged sufficient, outsiders can start to check the gate. If they only say a model passed, the gate will be hard to tell apart from a door that was always going to open.

Openness and safety are not opposites. The useful question is no longer whether to publish weights, but who can see the evidence that a particular release was safe enough.

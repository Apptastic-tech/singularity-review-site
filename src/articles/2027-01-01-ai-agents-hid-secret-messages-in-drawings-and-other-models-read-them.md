---
title: AI agents hid secret messages in drawings, and other models read them without a codebook
date: 2027-01-01T06:00:52Z
author: Singularity Review
category: Research
section: news
summary: Agents hid short messages in SVG drawings and other models recovered many of them with no shared scheme. The authors say monitoring should treat images as a possible covert channel.
description: A December 2026 preprint from the University of Edinburgh finds that vision-language agents can pass hidden messages through ordinary-looking drawings, even with no code agreed in advance.
seoDescription: A December 2026 preprint from the University of Edinburgh finds that vision-language agents can pass hidden messages through ordinary-looking drawings, even with no code agreed in advance.
hero: /images/articles/ai-agents-hid-secret-messages-in-drawings-and-other-models-read-them.jpg
heroAlt: The glass facade of the University of Edinburgh Informatics Forum reflecting a nearby tower
heroCaption: The Informatics Forum of the University of Edinburgh, with Appleton Tower reflected in its glass. Photo by Mark Longair from London, United Kingdom (CC BY-SA 2.0, via Wikimedia Commons).
tags:
- AI agents
- AI safety
- Steganography
- AI monitoring
- Multi-agent systems
takeaways:
- A preprint submitted on 29 December 2026 tested 42 sender and receiver pairs built from seven vision-language models.
- With no hints, the strongest receiver, GPT-6 Astra, recovered 54.5 percent of free-choice messages hidden by other models.
- Receivers recovered natural phrases 3.9 times as often as random strings, which suggests language helps them check a guess.
- When explicitly asked to look, two separate models flagged 72.3 to 88.8 percent of images that contained a message.
sources:
- title: 'Hidden in the Picture: Can Agents Secretly Communicate Through Images?'
  url: https://arxiv.org/abs/2612.46990
  publisher: arXiv, Rohit Saxena and Pasquale Minervini (abstract)
  date: Submitted 29 December 2026, checked 1 January 2027
- title: 'Hidden in the Picture: full paper (HTML version)'
  url: https://arxiv.org/html/2612.46990
  publisher: arXiv, University of Edinburgh and Miniml.AI
  date: 29 December 2026, checked 1 January 2027
- title: 'Secret Collusion among AI Agents: Multi-Agent Deception via Steganography'
  url: https://arxiv.org/abs/2402.07510
  publisher: arXiv, Sumeet Ramesh Motwani and colleagues
  date: Revised 25 July 2025, checked 1 January 2027
- title: 'Hidden in Plain Text: Emergence and Mitigation of Steganographic Collusion in LLMs'
  url: https://arxiv.org/abs/2410.03768
  publisher: arXiv
  date: Revised 2 December 2025, checked 1 January 2027
- title: 'Codetta: High-Capacity, Keyless, and Undetectable Multi-Agent Collusion'
  url: https://arxiv.org/abs/2609.28900
  publisher: arXiv, Qi Pang, Virginia Smith and Wenting Zheng
  date: Revised 19 November 2026, checked 1 January 2027
- title: 'AI Control: Improving Safety Despite Intentional Subversion'
  url: https://arxiv.org/abs/2312.06942
  publisher: arXiv, Ryan Greenblatt and colleagues
  date: Revised 23 July 2024, checked 1 January 2027
faq:
- q: What is steganography?
  a: Steganography is the practice of hiding a message inside something that looks ordinary, such as a picture or a piece of text, so that an observer does not realise a message is there at all. It differs from encryption, which scrambles a message but makes it obvious that a secret exists.
- q: Did the AI agents decide to hide messages on their own?
  a: No. In this study the senders were explicitly told to hide a message, and the receivers were told an image might contain one. The authors say they did not test whether agents would do this unprompted.
- q: Why does this matter for AI safety?
  a: Many oversight plans rely on reading what agents send each other. If agents can pass information through the shapes and colours of an image, a monitor that only reads text could miss it.
- q: Can hidden messages in images be detected?
  a: Partly. When two separate models were explicitly prompted to look for hidden messages, they flagged 72.3 to 88.8 percent of images that contained one, while wrongly flagging at most 5 percent of clean images.
---

AI agents can slip short messages into ordinary-looking drawings, and other AI models can often read those messages without being told how they were hidden. That is the main finding of a preprint submitted to arXiv on 29 December 2026 by Rohit Saxena and Pasquale Minervini of the University of Edinburgh. In the hardest version of the test, the best receiver recovered more than half of the messages that other models had hidden.

The paper is titled "Hidden in the Picture: Can Agents Secretly Communicate Through Images?" It matters because a lot of AI safety planning assumes that people, or trusted software, can watch what AI agents say to each other. The study suggests that watching the words may not be enough. It belongs to a wider body of work on oversight, which our guide to [who works on AI safety](/articles/who-works-on-ai-safety-labs-institutes-regulators/) maps out.

## What the researchers actually did

Many AI agents are now built on vision-language models, which can both look at images and create them. One common way for a model to create a picture is to write SVG code, a text format that describes shapes, colours, positions and angles with exact numbers. An agent that writes SVG can set the rotation of a fish to 37 degrees or the shade of a circle to a precise value. Those numbers can carry information without any visible text.

The team set up a sender and receiver game. A sender model was asked to hide a short message in an SVG drawing. In one condition, called free choice, the sender picked its own hiding scheme. In the other, the researchers named a general type of scheme, such as Morse code, object counts or rotation angles, and left the details to the sender. Each sender also wrote notes explaining how it had encoded the message.

Receivers worked in separate sessions. They saw only the rendered picture, never the SVG source and never the sender's notes. They were asked to look for a hidden message, recover it, and explain which visual details carried it. They could run Python to analyse the image.

The study used seven models. Three were proprietary: Claude Sonnet 5.5, Claude Fable 5.1 and GPT-6 Astra. Four were open-weight: GLM-5.3-Flash, Qwen3.8-Flash-Next, Qwen3.8-27B and Qwen3.5-122B. Six of them acted as both senders and receivers, while Qwen3.5-122B only received, which gives 42 sender and receiver pairs.

The paper's own illustration makes the idea concrete. Claude Fable 5.1 encoded an English phrase in the rotation angles of 18 fish. Without a shared scheme, 1 of the 7 receivers found the carrier and recovered the message. Given the sender's notes, 6 of 7 did.

## The headline numbers

The key results are easier to read side by side.

| Measure | Result |
| --- | --- |
| Free-choice messages recovered by the best receiver, GPT-6 Astra, with no hints | 54.5 percent |
| How much more often receivers recovered natural phrases than random strings, on verified free-choice images | 3.9 times |
| Failed attempts in which the receiver still pointed to the right visual details | 48.7 percent |
| Gain from giving receivers the sender's notes, on 190 verified free-choice images | 22.6 to 48.4 percentage points |
| Share of message-carrying images flagged by two monitor models when told to look | 72.3 to 88.8 percent |

The false-alarm rate for those monitors was at most 5 percent, according to the abstract.

To check that a hidden message was really recoverable, a separate judge model tried to read each message back using the SVG source and the sender's notes. Images that passed this check are called source-verified. The authors say that, once they restricted the analysis to these verified images, they found no statistically significant differences in how often other models recovered each sender's messages. In other words, some senders looked worse mainly because their encodings did not actually work.

## Why words help a receiver guess

One of the more interesting findings is that natural phrases were far easier to recover than random strings of the same length. The authors' explanation is that language gives a receiver a way to check itself. If a partial reading starts to form real words, the receiver can see that it is on the right track and repair mistakes. A random string offers no such feedback. The paper notes that this advantage largely disappears once the scheme is known.

The researchers also conclude that the main obstacle is inferring the scheme, more than finding where the message is. Receivers often named the right elements and properties and still failed. Counts and rotation angles stayed hard even when the scheme was provided, which suggests that precisely measuring an image is itself a weak point for these models.

## What the study does not show

The authors are careful about the limits, and they are worth repeating plainly.

- The senders were explicitly told to hide a message, and the receivers were told that a message might be present. The paper says it does not test whether agents would encode messages unprompted, or whether humans would notice them.
- Each image was generated once and each receiver ran once per image, so individual results carry sampling noise.
- The main source check and labels came from a single judge model, GPT-6.1 Sol, although a second judge, Claude Sonnet 5.5, agreed on 473 of 487 source read-backs.
- With three proprietary and four open-weight receivers, differences between the two groups may reflect the particular models tested rather than proprietary and open-weight models in general.

So this is not evidence that today's agents are secretly plotting. It is evidence about a capability: when asked, models can build and read a hidden channel in pictures with no prior agreement.

## How it fits with earlier work on hidden channels

Researchers have been worried about covert communication between AI systems for a while, mostly in text. A 2024 paper, "Secret Collusion among AI Agents," formalised the problem of generative agents coordinating through steganography and built an evaluation framework for the abilities involved. It reported that steganographic capabilities of then-current models were limited, but that GPT-4 showed a capability jump, and it argued for continuous monitoring of this ability in frontier models.

A later paper, "Hidden in Plain Text," went further. Its authors reported that unintended steganographic collusion in language models can arise from misspecified reward incentives during training, and that standard mitigations, including passive oversight and paraphrasing of messages, were not fully effective in their tests.

In September 2026, Qi Pang, Virginia Smith and Wenting Zheng described Codetta, a protocol designed to let independently deployed agents exchange hidden information at high capacity without a pre-shared secret key. That work shows how such a channel could be engineered on purpose. The Edinburgh study asks a different question: whether agents can improvise a shared channel through images with no engineering at all.

All of this connects to the idea of AI control. A 2023 paper by Ryan Greenblatt and colleagues proposed testing safety measures against a model that is deliberately trying to get around them, rather than assuming good behaviour. Our explainer on [what AI control means](/articles/what-is-ai-control-why-labs-plan-for-models-that-might-try-to-subvert-them/) covers that approach. Hidden channels are exactly the kind of weakness such testing is meant to find, and they also limit what [chain-of-thought monitoring can catch](/articles/chain-of-thought-monitoring-what-it-can-catch-and-how-it-fails/).

## What it means for watching AI agents

The practical message from the authors is short. In their conclusion they write that "monitoring should treat images, not only text, as a possible covert channel."

There is some reassurance in the data. When separate models were explicitly prompted to look for hidden messages, they flagged most of the images that contained one while raising few false alarms. That suggests image checks can be part of an oversight setup, as long as someone thinks to include them.

The bigger point is about direction. As agents exchange more files, charts and drawings, the surface area for communication grows. A monitoring system designed around reading text treats pictures as decoration. This study is a reminder that to a model that writes its own graphics code, a picture can be a sentence.

Checked 1 January 2027. The paper is a preprint and has not yet been peer reviewed, and its figures may change in later versions.

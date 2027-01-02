---
title: 'Tokens, context windows and memory: what an AI model actually sees'
date: 2027-01-02T05:58:43Z
author: Singularity Review
category: Models
section: featured
summary: How language models break text into tokens, what fits inside a context window, and how AI systems store and retrieve information beyond it.
description: How language models break text into tokens, what fits inside a context window, and how AI systems store and retrieve information beyond it.
seoDescription: How language models break text into tokens, what fits inside a context window, and how AI systems store and retrieve information beyond it.
hero: /images/articles/tokens-context-windows-and-memory-what-an-ai-model-actually-sees.jpg
heroAlt: A hand holding a composing stick filled with individual pieces of metal printing type
heroCaption: Setting individual metal type by hand. Photo by Wilhei (CC BY 3.0, via Wikimedia Commons).
tags:
- AI explained
- Language models
- Context windows
- AI memory
- Machine learning
takeaways:
- Language models process text as tokens, which can be whole words, parts of words or punctuation.
- The context window is the information available to a model while it produces a response, separate from what it learned in training.
- A larger context window does not guarantee that a model will use every piece of information equally well.
- Persistent memory features usually rely on surrounding software that stores information and brings selected parts back into context.
sources:
- title: Understanding and counting tokens
  url: https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them
  publisher: OpenAI
  date: Checked 2 January 2027
- title: Context windows
  url: https://platform.claude.com/docs/en/build-with-claude/context-windows
  publisher: Anthropic, Claude Platform Docs
  date: Checked 2 January 2027
- title: Neural Machine Translation of Rare Words with Subword Units
  url: https://arxiv.org/abs/1508.07909
  publisher: arXiv
  date: Submitted 31 August 2015
- title: 'Lost in the Middle: How Language Models Use Long Contexts'
  url: https://arxiv.org/abs/2307.03172
  publisher: arXiv
  date: Submitted 6 July 2023
- title: Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks
  url: https://arxiv.org/abs/2005.11401
  publisher: arXiv
  date: Submitted 22 May 2020
- title: 'MemGPT: Towards LLMs as Operating Systems'
  url: https://arxiv.org/abs/2310.08560
  publisher: arXiv
  date: Submitted 12 October 2023
- title: Effective context engineering for AI agents
  url: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
  publisher: Anthropic
  date: Checked 2 January 2027
faq:
- q: How many words is a token?
  a: OpenAI estimates that in English one token is about four characters, or three-quarters of a word. The exact count depends on the model, the encoding and the language.
- q: Does a language model remember earlier chats by itself?
  a: The model's context window covers the information supplied for the current response. If a chatbot refers to a previous conversation, the surrounding application has usually stored that information and inserted it again, or the model was retrained or otherwise updated.
- q: Why can an AI forget the beginning of a long conversation?
  a: Every context window has a limit. Depending on the system, older messages may be dropped or replaced by a summary, and models may also fail to use information that is still present, especially in long contexts.
- q: Is a bigger context window always better?
  a: It allows more material to be included, but Anthropic notes that more context is not automatically better because accuracy and recall can decline as the number of tokens grows.
---

A person can tell a chatbot their name, continue the conversation for an hour, and receive a reply that uses that name correctly. Start a new conversation, and the same chatbot may not know it, unless a separate memory feature brings it back. The difference comes down to three ideas: tokens, context windows and memory.

These terms appear often in descriptions of AI products, usually as numbers such as the maximum amount of text a model can accept. They describe different parts of how a language model receives and uses information. Our guide to [how large language models are trained](/articles/how-large-language-models-are-trained/) explains where a model's general knowledge comes from. This article follows what happens when a trained model is given something to read.

## From text to tokens

Language models do not read text as whole sentences in the way people do. OpenAI describes tokens as the units its models use to process text. A token can be a single character, part of a word, a whole word or a punctuation mark. Spaces also affect the division.

OpenAI gives rough estimates for English: one token is about four characters, or three-quarters of a word, so 100 tokens are about 75 words. These are only estimates. The same text can produce different token counts depending on the model and the language.

Even small changes can alter the tokens. OpenAI notes that "red", "Red" and " red" with a leading space are different pieces of text and can be encoded differently. Each token corresponds to a numerical identifier, and those identifiers also depend on the particular encoding.

Breaking words into smaller pieces has a history in machine translation. In a 2015 paper, Rico Sennrich, Barry Haddow and Alexandra Birch pointed out that neural translation systems worked with a fixed vocabulary, while translation itself has to handle an open-ended supply of words, including new names and rare terms. They proposed encoding rare and unknown words as sequences of subword units, using a method based on a compression algorithm called byte pair encoding. A system with a manageable vocabulary could then represent words it had never seen as a whole.

For example, an uncommon word such as "unhelpfulness" could be split into several familiar pieces. The exact split depends on the tokenizer, so any particular division is only illustrative. The general principle is that common fragments can each be one token, while less common ones are assembled from smaller parts.

## The context window as working memory

Anthropic defines the context window as all the text a language model can refer to when generating a response, including the response itself. It distinguishes this from the large amount of data used to train the model and calls the context window a kind of working memory.

In a typical conversation, the model does not simply store a private record of earlier turns. Anthropic's documentation explains that each new turn sends the previous conversation history together with the current message. The response generated during that turn then becomes part of the input for the following turn. The sense of continuity comes largely from resending the transcript.

Several kinds of content share this space:

| Content | Where it comes from |
| --- | --- |
| System instructions | The application developer, setting the model's role and rules |
| Messages | The user and the model's earlier replies |
| Documents and tool results | Files, images, search results or other tools |
| Current output | The reply being generated, including internal reasoning for some models |

OpenAI similarly distinguishes input tokens from output tokens. It notes that reasoning models can generate internal reasoning tokens that are not shown as part of the answer but still count as output. A short visible reply can therefore consume more tokens than its length suggests.

As of 2 January 2027, Anthropic's documentation says most Claude models have a context window of one million tokens. Using OpenAI's rough conversion for English, one million tokens would be around 750,000 words, although actual counts vary. That is a much larger space than early chatbots offered, but it is still finite.

## What happens when the window fills

Different systems handle the limit differently. Anthropic says its developer interface returns an error if the input alone exceeds the context window. A footnote in the same documentation says chat interfaces such as claude.ai can manage the context window on a rolling first in, first out basis, which means older content can drop away.

Another approach is summarization. In a separate article on context engineering, Anthropic describes compaction as summarizing a conversation that is nearing the limit and starting a new context window with that summary. It also warns that overly aggressive compaction can discard subtle details whose importance only becomes apparent later.

This explains a familiar experience: after a very long exchange, a chatbot may lose track of a detail mentioned at the beginning. The detail may no longer be in the text the model receives.

## Being present is not the same as being used

Even when information fits inside the context window, the model may not use it reliably. In the 2023 paper "Lost in the Middle," Nelson Liu and colleagues tested language models on question answering across multiple documents and on a simpler task of retrieving values associated with keys.

They found that performance could degrade significantly depending on where the relevant information appeared. It was often highest when that information was at the beginning or end of the input, and it dropped when the information was in the middle. This happened even with models explicitly designed for long contexts.

Anthropic's current documentation describes a related problem called context rot: as the number of tokens grows, accuracy and recall degrade. It concludes that more context is not automatically better. The models studied in 2023 are older, but the broader distinction remains useful. The advertised size of a context window measures capacity, not how well the model will find and use everything inside it.

## Knowledge stored during training

A language model also draws on information encoded in its parameters, the numerical values adjusted during training. This is what allows it to answer many general questions without an attached document. Our article on [pretraining, fine-tuning and post-training](/articles/pretraining-fine-tuning-and-post-training-explained/) describes those stages.

That stored knowledge is different from context. It is distributed across the model, it does not automatically change during an ordinary conversation, and it can be difficult to trace to a specific source.

In 2020, Patrick Lewis and colleagues described this distinction while introducing retrieval-augmented generation. They called the knowledge inside a pretrained model parametric memory and combined it with a separate, non-parametric memory: a searchable index of Wikipedia. A retriever selected passages, and the generating model used those passages to produce an answer. The authors noted that updating a model's world knowledge and providing the source of its answers were open problems for models that relied only on their parameters.

| Kind of information | How long it lasts |
| --- | --- |
| Parameters learned in training | Until the model is changed through further training or editing |
| Current context window | For the response being generated |
| External storage or memory files | As long as the surrounding application keeps them |

## How AI systems remember across conversations

When an AI assistant remembers a preference from one session to the next, the feature is usually built around the model. The application saves some information outside the model and later retrieves selected pieces into a new context window. The model then reads that retrieved text as though it were part of the current input.

Researchers have explored ways to let models manage this process themselves. In 2023, Charles Packer and colleagues introduced MemGPT, inspired by the way computer operating systems move data between fast and slow memory. MemGPT moved information between different levels of memory to provide extended context within a limited window. The researchers tested it on analysing documents much longer than the underlying context window and on chat across multiple sessions.

AI agents, systems that carry out multi-step tasks using tools, depend heavily on these mechanisms. Their tool results can fill a context window quickly, and a task may span more than one session. Our explainer on [how AI agents work](/articles/how-ai-agents-work-tools-loops-and-where-they-fail/) covers that wider process.

## Several meanings of remembering

Tokenization, context and external memory therefore work together whenever a chatbot answers. The text is divided into tokens, the available tokens occupy a finite window, and any information from outside that window must come either from training or from material the application retrieves. Changing one part, such as enlarging the window, does not remove the role of the others.

The word memory can therefore refer to at least three things in discussions of AI: knowledge absorbed during training, information held in the current context, and information saved externally and retrieved later. Each behaves differently. Training knowledge is broad but fixed between updates. Context is precise but limited and temporary. External memory can persist, but the model sees only the portions that are brought back into its context.

This also helps explain why a model can appear knowledgeable about a subject, quote a document uploaded moments earlier, and still fail to recall something said earlier in the same day. Each of those abilities depends on a different path by which information reaches the model. The limits described here were checked on 2 January 2027; specific context sizes and product behaviour change as models and applications are updated.

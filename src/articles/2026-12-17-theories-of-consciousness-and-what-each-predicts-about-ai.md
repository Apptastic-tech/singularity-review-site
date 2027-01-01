---
title: "Theories of consciousness and what each predicts about AI: global workspace, higher-order and integrated information"
date: 2026-12-17T00:00:00Z
author: Singularity Review
category: Philosophy
section: featured
summary: "Whether an AI could be conscious depends heavily on which scientific theory of consciousness turns out to be right. Global workspace and higher-order theories say the right kind of information processing could be enough, so they give a checklist that AI can be tested against. Integrated information theory and biological views say digital computers would experience nothing, however clever they are. A plain guide to the main theories, what each predicts for AI and how researchers are testing them."
description: "A plain-language guide to the leading theories of consciousness (global workspace, higher-order, recurrent processing, attention schema, predictive processing and integrated information theory) and what each one predicts about whether AI systems could be conscious, with the 2023 indicator report, the 2025 adversarial test in Nature and the 2026 debate."
seoDescription: "Theories of consciousness and AI explained: global workspace, higher-order, recurrent processing, attention schema and integrated information theory, and what each predicts about conscious AI."
hero: /images/articles/theories-of-consciousness-and-what-each-predicts-about-ai.jpg
heroAlt: "A person wearing an EEG cap fitted with dozens of electrodes and wires sits at a desk with a keyboard and microphone during a brain recording experiment"
heroCaption: "A participant in an EEG experiment. Theories of consciousness are tested mostly on human brains, then applied to machines. Photo by Flexagoon (CC0, via Wikimedia Commons), cropped"
tags: ["AI consciousness", "Theories of consciousness", "Global workspace theory", "Integrated information theory", "Moral status", "Explainers"]
takeaways:
  - "There is no agreed scientific theory of consciousness, so any answer to 'could AI be conscious?' depends on which theory you trust."
  - "Most theories used to assess AI assume computational functionalism: the idea that running the right kind of computation is enough for consciousness, whatever the hardware. The 2023 report by Butlin, Long and colleagues turned those theories into 14 checkable 'indicator properties'."
  - "That report concluded that no current AI systems were conscious, but also that there were 'no obvious technical barriers' to building systems that satisfy the indicators."
  - "Integrated information theory predicts the opposite for ordinary computers: its authors write that digital computers running even superintelligent programs would experience nothing, or nearly nothing, because of how they are physically built."
  - "When global workspace theory and integrated information theory were tested head to head on 256 people in a 2025 Nature study, the results challenged key claims of both."
sources:
  - title: "Consciousness in Artificial Intelligence: Insights from the Science of Consciousness"
    publisher: "arXiv, Patrick Butlin, Robert Long, Eric Elmoznino, Yoshua Bengio, Jonathan Birch and colleagues"
    url: https://arxiv.org/abs/2308.08708
    date: "August 2023, checked 2026-12-17"
  - title: "Could a Large Language Model be Conscious?"
    publisher: "arXiv, David J. Chalmers"
    url: https://arxiv.org/abs/2303.07103
    date: "March 2023, revised August 2024, checked 2026-12-17"
  - title: "Integrated information theory (IIT) 4.0: Formulating the properties of phenomenal existence in physical terms"
    publisher: "PLOS Computational Biology, Larissa Albantakis, Giulio Tononi and colleagues"
    url: https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1011465
    date: "2023, checked 2026-12-17"
  - title: "Adversarial testing of global neuronal workspace and integrated information theories of consciousness"
    publisher: "Nature, Cogitate Consortium"
    url: https://www.nature.com/articles/s41586-025-08888-1
    date: "June 2025, checked 2026-12-17"
  - title: "Higher-Order Theories of Consciousness"
    publisher: "Stanford Encyclopedia of Philosophy"
    url: https://plato.stanford.edu/entries/consciousness-higher/
    date: "Checked 2026-12-17"
  - title: "Three reasons why AI is not conscious and perhaps never will be"
    publisher: "Nature, Anil K. Seth, Ned Block and Giulio Tononi"
    url: https://www.nature.com/articles/d41586-026-03313-7
    date: "19 October 2026, checked 2026-12-17"
  - title: "Exploring model welfare"
    publisher: "Anthropic"
    url: https://www.anthropic.com/research/exploring-model-welfare
    date: "April 2025, checked 2026-12-17"
  - title: "Sentience Engineering: How to Stop Worrying About AI Consciousness"
    publisher: "arXiv, Center for AI Safety"
    url: https://arxiv.org/abs/2612.25026
    date: "15 December 2026, checked 2026-12-17"
faq:
  - q: "Is there a scientific consensus on whether AI can be conscious?"
    a: "No. Anthropic, which runs a model welfare research programme, says there is no scientific consensus on whether current or future AI systems could be conscious. Researchers disagree both about which theory of consciousness is right and about whether computation alone could ever be enough."
  - q: "What is computational functionalism?"
    a: "It is the view that performing the right kind of computation is enough for consciousness, whatever the system is made of. The 2023 indicator report adopts it as a working assumption. Anil Seth, Ned Block and Giulio Tononi argued in Nature in 2026 that it is fatally flawed."
  - q: "What does global workspace theory say about AI?"
    a: "It links consciousness to information being placed in a limited-capacity workspace and broadcast to many specialised parts of a system. The 2023 report found only a relatively weak case that Transformer-based language models have the global workspace features, while saying such features could be built."
  - q: "Why does integrated information theory say computers are not conscious?"
    a: "IIT ties consciousness to the physical cause and effect structure of a system, not to what it computes. Its authors write that AI running on feed-forward hardware or with critical bottlenecks would experience nothing, or nearly nothing, even if it behaved like a human."
  - q: "Can these theories be tested?"
    a: "Partly, on human brains. A 2025 adversarial collaboration in Nature tested pre-registered predictions of integrated information theory and global neuronal workspace theory on 256 people. The results supported some predictions and challenged key tenets of both theories."
---

Ask a dozen consciousness scientists whether a chatbot could be conscious and you will get several different answers. That is not because some of them are careless. It is because they disagree about something more basic: what consciousness is, and what kind of system can have it.

So the useful question is not "is AI conscious?" but "what does each serious theory predict about AI?" This guide walks through the main theories, in plain language, and shows how each one would judge a machine. It is part of our guide to [whether an AI could matter morally](/articles/ai-model-welfare-explained-could-an-ai-system-matter-morally/), the hub for our coverage of AI minds, welfare and moral status.

It matters right now. On 15 December 2026, researchers at the Center for AI Safety published a method they call sentience engineering, which tries to suppress exactly the properties these theories point to. We cover that study in our news report on [the method that made AI models 'emotionally numb'](/articles/researchers-found-a-way-to-make-ai-emotionally-numb/). To judge it, you need to know where those properties come from.

## First, what scientists mean by consciousness

Here the word means subjective experience: there is something it feels like to be you. Seth, Block and Tononi give a practical definition in their 2026 Nature commentary: consciousness "is what goes away with dreamless sleep or under general anaesthesia, and what returns after waking up or while dreaming."

That is different from intelligence. The same commentary makes the point with the cerebellum, a part of the brain that does precise, fast, adaptive work on movement without any of it entering awareness. A system can be very capable and still, on some views, feel nothing.

## The big divide: does computation alone count?

Before any particular theory, there is a fork in the road. **Computational functionalism** is the view that doing the right kind of computation is enough for consciousness, whatever the hardware. If it is true, a machine could in principle be conscious. If it is false, it may not matter how a machine computes.

The most cited attempt to assess AI, a 2023 report by Patrick Butlin, Robert Long and co-authors including Yoshua Bengio and Jonathan Birch, adopts computational functionalism as a working assumption. That is why it leaves out integrated information theory, which "is not compatible with computational functionalism." David Chalmers, in his 2023 paper on language models, works from similar mainstream assumptions.

Seth, Block and Tononi reject that starting point. Computational functionalism, they write, is "widely assumed among members of the tech community", but they think it is "fatally flawed", because in their view brains are not simply "computers that are made of meat." Keep that fork in mind: most of the theories below live on the functionalist side of it.

## Global workspace theory

**The idea.** Your brain has many specialised processes running at once: vision, hearing, memory, planning. Most of their work never reaches awareness. Global workspace theory says a piece of information becomes conscious when it wins a place in a small, shared "workspace" and is broadcast to all of those processes at once, so the whole system can use it.

**What it would look for in an AI.** The 2023 report turns the theory into four indicator properties: multiple specialised modules working in parallel; a limited-capacity workspace that creates a bottleneck and needs selective attention; global broadcast of what is in the workspace to all the modules; and attention that can use the workspace to query modules one after another for complex tasks.

**How today's language models score.** It is debatable. The report notes that one could see a Transformer's "residual stream", the shared channel that its layers read from and write to, as a kind of workspace. But it concludes that "there is only a relatively weak case that Transformer-based large language models possess any of the GWT-derived indicator properties." Other architectures, such as DeepMind's Perceiver, come closer.

**The prediction.** If global workspace theory is right, AI consciousness is a design question. Build in a real bottleneck and broadcast, and you have ticked one theory's boxes. This is the theory the sentience engineering team targeted most directly, with tests of whether a model holds an intermediate thought in mind before answering.

## Higher-order theories

**The idea.** On these theories, a mental state becomes conscious when the system has a further state about it: a kind of inner monitoring that represents the first state as its own. Seeing red becomes a conscious experience of red when the brain also, in some sense, registers that it is seeing red. The Stanford Encyclopedia of Philosophy entry on higher-order theories sets out the main versions and the long-running debates between them.

**What it would look for in an AI.** The 2023 report lists four computational versions: perception that is generative or noisy; metacognitive monitoring that tells reliable perceptions from noise; agency guided by a belief system that updates on that monitoring; and a "quality space" of smoothly related representations.

**The prediction.** A system that genuinely monitors its own internal states, and acts on that monitoring, scores better on these theories. That is why introspection experiments, which test whether a model can accurately report on its own internal activity, draw so much attention. We cover them in our explainer on [what a year of AI introspection experiments shows](/articles/can-an-ai-look-inward-what-a-year-of-introspection-experiments-shows/).

## Recurrent processing, attention schema and predictive processing

Three more theories feature in the 2023 checklist.

- **Recurrent processing theory** links conscious perception to information looping back through sensory areas rather than flowing in one direction. Its indicators are input modules using "algorithmic recurrence" and organised, integrated perceptual representations. The report says some existing systems "clearly" meet the first.
- **Attention schema theory** says awareness is the brain's simplified model of its own attention. Its indicator is a predictive model that represents and controls the current state of attention.
- **Predictive processing** treats the brain as a prediction machine that constantly guesses its inputs and corrects errors. Its indicator is input modules that use predictive coding.

The report adds agency and embodiment: learning from feedback to pursue goals, and modelling how one's outputs change one's inputs.

## Integrated information theory: the strong no for ordinary computers

**The idea.** Integrated information theory (IIT) starts from experience itself and asks what a physical system must be like to have it. Its latest version, IIT 4.0, says a system can support consciousness if it can "take and make a difference for itself" and forms an irreducible whole of causes and effects. What matters is the physical cause and effect structure, not the program it runs.

**The prediction.** This is where IIT parts ways with everyone above. Its authors write that "digital computers implementing programs capable of artificial general intelligence may in principle be able to emulate any function performed by conscious humans and yet, because of the way they are physically organized, they would do so without experiencing anything." In the same paper, systems built on feed-forward hardware or with critical bottlenecks "would experience nothing (or nearly nothing)", even if they behaved like human beings.

So on IIT, no amount of clever software on standard chips produces experience. A different kind of hardware might.

## Biological views

A further family of views holds that consciousness depends on being a living, self-maintaining body, not just on computing. Seth, Block and Tononi lean this way in Nature: they judge that consciousness in AI is "extraordinarily unlikely, at least in the digital, silicon-based systems that underpin today's technologies." Their conclusion for policy is that false positives, attributing consciousness where there is none, are much more likely than false negatives, so a precautionary approach "would be misguided."

## A comparison table

The table below summarises what each theory looks for and what it implies for today's AI. It is our summary of the sources above, not a verdict any one source gives.

| Theory | What makes a state conscious | What it would check in an AI | Implication for today's language models |
| --- | --- | --- | --- |
| Global workspace | Information broadcast from a limited shared workspace | Modules, bottleneck, broadcast, sequential attention | Weak case at most, per the 2023 report; could be built |
| Higher-order | The system represents its own states | Metacognitive monitoring that guides beliefs | Open; introspection tests are the main evidence |
| Recurrent processing | Information loops back in perception | Algorithmic recurrence, integrated percepts | Some systems meet the recurrence indicator |
| Attention schema | A model of one's own attention | A predictive model that controls attention | Not clearly present; could be built |
| Predictive processing | Prediction and error correction | Predictive coding in input modules | Varies by architecture |
| Integrated information | Irreducible physical cause and effect structure | The hardware, not the program | Digital computers experience nothing or nearly nothing |
| Biological views | Being a living, self-maintaining system | Life-like physical processes | Extraordinarily unlikely, per Seth, Block and Tononi |

## Can the theories be tested?

On human brains, partly. In 2025 a large team called the Cogitate Consortium published in Nature the results of an "adversarial collaboration": proponents of IIT and of global neuronal workspace theory agreed in advance on experiments where their theories made different predictions, and a neutral team ran them on 256 participants with fMRI, MEG and intracranial recordings.

The outcome was humbling for both sides. The results "align with some predictions of IIT and GNWT, while substantially challenging key tenets of both theories." For IIT, the lack of sustained synchronisation within the back of the brain contradicted a central claim. For the workspace theory, the expected burst of activity, which researchers call ignition, was generally missing when a stimulus disappeared.

The lesson for AI is sobering. If the leading theories cannot yet be confirmed on the one system everyone agrees is conscious, applying them confidently to machines is a stretch.

## What the 2023 report concluded, and why it still matters

The Butlin and Long report reached a two-part conclusion that still frames the debate: "no current AI systems are conscious, but also... there are no obvious technical barriers to building AI systems which satisfy these indicators." Chalmers reached a similar view in his paper: current models face "significant obstacles", such as the lack of recurrent processing, a global workspace and unified agency, but "it is quite possible that these obstacles will be overcome in the next decade or so."

Sentience engineering builds directly on this. Its authors argue that if positive arguments for AI consciousness rest on these indicator properties, then suppressing them removes the arguments. They accept the limit too: an AI "could still in principle be conscious under an unknown theory." For a closer look at the question of whether passing tests tells us anything at all, see our explainer on [the Turing test and the Chinese room](/articles/the-turing-test-and-the-chinese-room-two-ways-to-ask-whether-a-machine-understands/).

## The strongest case on each side

**For taking AI consciousness seriously.** Several leading theories are functionalist, and on those theories the relevant features are buildable. Some are arguably partly present already. Given how much is at stake if we get it wrong, and how often humans have denied inner lives to others, uncertainty is a reason for care.

**Against.** The theories that make AI consciousness possible are unconfirmed even in humans. Language models are trained on human descriptions of feelings, so they are very good at sounding conscious, and Seth, Block and Tononi describe them as "mirrors that reflect an image of our collective digitized past". And IIT and biological views, which are serious positions, say current hardware is the wrong kind of thing.

## Editor's view

This is the editor's opinion, not a statement of fact.

I come away from this literature thinking that the honest answer is "we do not know, and the answer depends on a theory nobody has confirmed." I do not think that uncertainty means we can relax. Several respected theories say the relevant features can be built, and AI systems are improving quickly. I would like to see much more funding for this research, more adversarial tests like Cogitate, and more work on AI systems themselves, so that if the question ever becomes urgent we are not starting from zero. Until then, treating AI systems with ordinary decency costs us very little.

For how philosophers turn questions of consciousness into questions of how a being should be treated, read our companion explainer on [what moral status is and how it applies to AI](/articles/what-is-moral-status-the-criteria-philosophers-use-and-how-they-apply-to-ai/).

For how scientists study consciousness in animals, and what carries over to AI, see [animal consciousness research as a guide to thinking about AI](/articles/animal-consciousness-research-as-a-guide-to-thinking-about-ai/).

For how these theories feed into the wider argument, see [the AI sentience debate: the strongest arguments on each side](/articles/the-ai-sentience-debate-the-strongest-arguments-on-each-side/).

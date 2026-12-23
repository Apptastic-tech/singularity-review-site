---
title: "Can an AI improve itself? What two new papers show about recursive self-improvement"
date: 2026-12-12T00:00:00Z
author: Singularity Review
category: Research
section: featured
summary: "Recursive self-improvement, an AI that makes itself smarter and then uses that extra intelligence to improve itself again, is the oldest idea behind the singularity. Two preprints from late November 2026 put pieces of it to the test. One shows a 27-billion-parameter model editing its own weights and getting better at maths. The other asks AI researchers to improve an agent round after round. Both find a real first step, and no loop yet."
description: "A beginner-friendly explainer of recursive self-improvement: I. J. Good's 1965 intelligence explosion argument, the 'Language Models Can Rewrite Their Own Weights' preprint, the CoEvoBench benchmark, what independent readers say the results do and do not show, and the editor's view."
seoDescription: "Can AI improve itself? A Qwen3.5 27B model edited its own weights for a 6.6-point gain, and CoEvoBench found AI researchers make one strong improvement but not the next. What recursive self-improvement means and what the evidence shows in December 2026."
hero: /images/articles/can-an-ai-improve-itself-what-two-new-papers-show-about-recursive-self-improvement.jpg
heroAlt: "A large polished stainless steel sculpture of a looped, interlocking ring, perforated with small holes and reflecting trees and sky above a dark pool"
heroCaption: "Ouroboros, Lindy Lee's stainless steel sculpture at the National Gallery of Australia, named after the ancient symbol of a serpent eating its own tail, a common image for loops that feed on themselves. Photo by Doug Butler (CC0, via Wikimedia Commons), cropped"
tags: ["Recursive self-improvement", "Intelligence explosion", "Self-rewriting", "Benchmarks", "AI research agents", "Explainer"]
takeaways:
  - "Recursive self-improvement is the idea that an AI could improve itself, then use its improved abilities to improve itself further. I. J. Good argued in 1965 that this could set off an 'intelligence explosion'."
  - "In a preprint first posted on 16 November 2026, an open 27-billion-parameter model edited its own weights with no training run and became 6.6 points more accurate on 490 maths problems it had not seen. Smaller models in the same family made no edit or broke themselves."
  - "Independent readers note limits: the 6.6-point gain is the best of eight sessions with no correction for multiple comparisons, the edit had passed a check run by the framework, there was no random-edit control, and side effects were measured on maths only."
  - "CoEvoBench, posted on 20 November 2026, gave five frontier models 24 hours to improve an AI agent's model and its surrounding code. The best closed more than four fifths of the gap to a reference system, but the authors conclude current models cannot yet turn feedback from an improved system into the next improvement."
  - "Read together, the two papers show the same shape: a real first step, not a self-sustaining loop. The editor's view is that this is an early stage of something likely to keep moving, and that human checks on self-edits matter."
sources:
  - title: "Language Models Can Rewrite Their Own Weights"
    publisher: Jiajun Fan and colleagues (arXiv preprint 2611.21885)
    url: https://arxiv.org/abs/2611.21885
    date: "v1 16 November 2026, v3 2 December 2026, checked 2026-12-12"
  - title: "CoEvoBench: Can LLMs Drive Recursive Co-Evolution of Agentic Systems?"
    publisher: Chuan Xiao and colleagues (arXiv preprint 2611.27116)
    url: https://arxiv.org/abs/2611.27116
    date: "20 November 2026, checked 2026-12-12"
  - title: "Language Models Can Rewrite Their Own Weights (literature notes)"
    publisher: Open Interpretability
    url: https://open-interpretability.com/research/literature/models-rewrite-own-weights.html
    date: "Read of v1 on 19 November 2026, checked 2026-12-12"
  - title: "AI Research Breakthroughs: December 2026"
    publisher: PACR Blog
    url: https://blog.pacr.co/blog/ai-research-breakthroughs-december-2026
    date: "10 December 2026, checked 2026-12-12"
  - title: "I. J. Good"
    publisher: Wikipedia
    url: https://en.wikipedia.org/wiki/I._J._Good
    date: "Checked 2026-12-12"
  - title: "Technological singularity (I. J. Good, 1965, quoted)"
    publisher: Wikipedia
    url: https://en.wikipedia.org/wiki/Technological_singularity
    date: "Checked 2026-12-12"
faq:
  - q: "What is recursive self-improvement?"
    a: "It is the idea that an AI system could improve its own design, and then use its improved abilities to make the next improvement, and so on. If each round makes the next one easier, progress could speed up dramatically. The mathematician I. J. Good described this in 1965 as a possible 'intelligence explosion'."
  - q: "Did an AI really rewrite its own weights?"
    a: "According to a November 2026 preprint, yes, in a limited setting. A 27-billion-parameter Qwen3.5 model was given its own weights, its graded answers and tools to run code and test itself. It wrote edits to its weights, with no gradient training, and its best checked edit raised accuracy on unseen maths problems from 57.2 to 63.8 percent."
  - q: "Does this mean AI can now improve itself without limit?"
    a: "No. The authors call self-rewriting a necessary step toward recursive self-improvement, which is their interpretation, not a result. The study covers eight sessions, one model family and maths problems. A separate benchmark, CoEvoBench, found that current models make one strong improvement but cannot yet build on it round after round."
  - q: "What is a harness?"
    a: "It is the code around a model that connects it to tools and environments, such as how it reads files, runs commands or calls services. CoEvoBench let AI researchers change the model, the harness or both, because an agent's performance depends on both."
  - q: "Why does this matter for safety?"
    a: "A system that changes itself is harder to evaluate in advance, because the tested version may not be the one that ends up running. The self-rewriting authors themselves recommend that a person check each edit a model makes to itself before it is used."
---

The oldest idea behind the word "singularity" is not about robots or chatbots. It is about a loop.

Suppose you build a machine that is a little better than people at one particular job: designing machines. It designs a slightly better successor. That successor is better at design, so it makes an even better one, faster. If each round makes the next round easier, progress stops looking like a steady climb and starts looking like a launch.

This is called recursive self-improvement. For decades it has been a thought experiment. In late November 2026, two research groups posted preprints that put small pieces of it to an actual test. One showed a language model editing its own internal settings and getting better at maths. The other asked AI systems to improve an AI agent round after round. Neither paper has been peer reviewed yet. Together they give an unusually clear picture of where things stand: the first step works, and the loop has not closed.

## Where the idea comes from

The classic statement comes from the British mathematician I. J. Good, who had worked as a cryptologist with Alan Turing at Bletchley Park during the Second World War. In a 1965 paper, Good wrote:

"Let an ultraintelligent machine be defined as a machine that can far surpass all the intellectual activities of any man however clever. Since the design of machines is one of these intellectual activities, an ultraintelligent machine could design even better machines; there would then unquestionably be an 'intelligence explosion', and the intelligence of man would be left far behind."

He added a famous condition: the first such machine "is the last invention that man need ever make, provided that the machine is docile enough to tell us how to keep it under control."

Two things are worth noticing. Good's argument is about a loop, not a single jump. And from the start, the idea came with a control question attached.

## Two quick definitions

To follow the new papers, it helps to know two terms.

**Weights.** A language model is, underneath, a very large set of numbers called weights. Training adjusts those numbers, usually with a method called gradient descent, using large amounts of data and computing power. Once training ends, the weights are normally frozen. When you chat with a model, it is using its weights, not changing them.

**Harness.** Most AI agents are a model plus code around it, which handles things like reading files, running commands and calling tools. That surrounding code is often called the harness. An agent can get better because its model improved, because its harness improved, or both.

Recursive self-improvement, in practice, would mean an AI improving its own weights, its own harness or both, then doing it again with the improved version.

## Paper one: a model that edits its own weights

The first preprint, "Language Models Can Rewrite Their Own Weights" by Jiajun Fan and ten colleagues, was posted on arXiv on 16 November 2026 and revised on 2 December. Its abstract makes a bold claim: "to our knowledge for the first time, a language model rewrites its own weights by its own reasoning and becomes better, with no gradients and no training."

Here is what happened, in plain terms. The researchers used an open model family, Qwen3.5, at four sizes: 2 billion, 4 billion, 9 billion and 27 billion parameters. Each model was given its own weights, its graded answers to a set of maths practice problems, and a small set of tools. According to a detailed independent reading by the Open Interpretability project, on each turn the model could write and run Python code on its weights, compare its edited and unedited versions on the same problems, or read its own internal activity. Its code could not load a model or reach the network. At the end, it chose to submit an edit or withdraw.

The main results, as the paper reports them:

- **The largest model improved itself.** In the version of the experiment where the model's edit was checked once on reserved practice problems before it decided to submit, its best edit raised accuracy on 490 unseen maths problems from 57.2 to 63.8 percent, a gain of 6.6 points.
- **It repaired a damaged copy of itself.** Given a copy with one block of weights overwritten with noise, so that it "solves almost nothing", the 27B model found the damaged part and fixed it well enough to restore over 80 percent of the original accuracy on image tasks it had never seen, without reading the original weights.
- **The ability appeared only at the largest size.** The paper says the 2B model did not treat its weights as something it could change, and the 4B and 9B models made changes that broke themselves.

The edits themselves are not mysterious. One, as Open Interpretability describes it, slightly weakened a single direction in one layer's output, chosen by comparing the model's internal states on answers that finished against answers that ran out of tokens. The paper notes that before the edit, the model sometimes got stuck repeating itself until it hit its length limit, and that fewer answers ran out of tokens afterwards.

The authors go further in their interpretation. "We believe self-rewriting is a necessary step toward recursive self-improvement," they write, and they argue that "the wall between training and inference is a limit of our tools, not a property of intelligence."

## What careful readers say it does not show

Two independent write-ups are useful here, because they separate the measurements from the claims.

Open Interpretability, which read the first version of the paper in full, lists several limits:

- The 6.6-point gain is the largest of eight sessions, and two of the eight were significant. "The paper reports all eight, but it adjusts none of the p-values for the eight comparisons."
- That edit had passed a test the framework ran on 256 reserved problems before the model submitted it. In the earlier setup with no such check, the model's own edit gained 1.1 points.
- There was no control that applied a random edit of the same size in the same place, so the tests do not show that the model's chosen direction matters more than any small change would.
- Side effects were measured on maths only, with one model family and one complete session per size. The damage in the repair test was, in the authors' own words, "a failure with a single cause by construction".

The PACR research blog's December roundup reaches a similar verdict. It accepts the measured gain and calls the repair experiment "the most interesting part and the least quoted." But on the recursive self-improvement framing it says: "That's the authors' reading, not a result. Eight sessions is not an open-ended loop."

Open Interpretability also notes something the authors themselves recommend: that a person check each edit a model makes to itself before it is used.

## Paper two: can AI researchers keep improving an agent?

The second preprint asks a different version of the same question. "CoEvoBench: Can LLMs Drive Recursive Co-Evolution of Agentic Systems?" by Chuan Xiao and four colleagues was posted on arXiv on 20 November 2026.

Instead of a model editing itself, it puts a frontier model in the role of an AI developer. The "researcher" model is handed a smaller target agent, built on a base model such as Qwen3.5-9B-Base plus a starting harness, and given 24 hours to improve it. It can retrain the model, rewrite the harness, or both, across five kinds of tasks: software repair, terminal operation, app interaction, customer-service style workflows and multi-turn tool use. The result is scored on separate test tasks it did not train on. The authors describe automating this loop as "a concrete, measurable form of recursive self-improvement".

The results, from the paper:

- The strongest researcher, GPT-6 Astra, closed more than four fifths of the gap between the starting system and an instruction-tuned reference system. Claude Opus 5 closed more than half. The other three researchers, from the Kimi, Qwen and GLM families, closed less than a third.
- Improvements worked well on interactive tasks but rarely on long-horizon coding.
- Most of the gain arrived at once. The authors' conclusion is that "current LLMs can make a strong first improvement, but cannot yet turn feedback from an improved system into the next one."

The paper's explanation is interesting. It points to judgment rather than effort: a weaker researcher "completes every research step, yet its results rarely change its decisions," while the strongest lets each result decide the next step, though even it finds further gains harder after its first jump. The authors also audited every run for cheating, checking tool calls, file access, training data and network logs, and re-scored runs where they confirmed a violation.

## The pattern: one step, not a loop

Put the two papers side by side and the shape is the same. PACR makes the connection directly: "Two groups, two methods, the same shape of result: one step, not a loop."

That matters for how we think about Good's argument. The intelligence explosion depends on the loop: each improvement making the next one easier. What these studies show is that today's models can make a real first improvement to themselves or to a system like them. What they do not show is the second, third and tenth rounds compounding. In CoEvoBench, the second round is exactly where progress stalls.

It is also worth being clear about scale. A 6.6-point gain on maths problems for a mid-sized open model is a genuine result, but it is a long way from a system redesigning its own architecture. These are early, careful experiments, not a runaway process.

## Why it matters anyway

There are two reasons to take these papers seriously even with their limits.

The first is that they turn a philosophical question into a measurable one. For about sixty years, whether a machine could improve itself was argued mostly in essays. Benchmarks like CoEvoBench and experiments like self-rewriting give researchers numbers to track over time. If the second round starts working, we should see it.

The second is safety. Most AI testing today assumes a model is fixed when it is evaluated. A system that can change its own weights, or its own code, breaks that assumption, much like the learning-on-the-job results we covered in [our piece on Epoch AI's board game test](/articles/can-ai-learn-from-practice-what-a-board-game-test-shows/). It also connects to our earlier explainer on [AI models that reason about their own training](/articles/update-aware-reasoning-when-ai-models-think-about-their-own-training/). Good's 1965 condition, that the machine be docile enough to tell us how to keep it under control, reads less like science fiction when the edits are real, even if small.

## What we could not verify

- Both papers are preprints and have not been peer reviewed. The self-rewriting paper has been revised twice in three weeks; Open Interpretability's notes are based on the first version, so some details may have changed in version three.
- Open Interpretability reports that the first version of the self-rewriting paper linked no code or data. We could not reproduce any result.
- CoEvoBench's per-model numbers come from the paper's own tables. We did not run the benchmark.
- PACR's roundup describes CoEvoBench as a useful corrective when someone says self-improving AI research has arrived. We agree that neither paper supports that claim.

## Editor's view

This is the editor's opinion, not a statement of fact.

I read these two papers as the start of something, not the end of it. Not long ago, a model editing its own weights by its own reasoning and coming out better would have sounded like a thought experiment. Now there is a measured, if modest, example, and a benchmark that tracks how far AI researchers can push an agent on their own. Capabilities keep rising, and I see no sign here of a wall, only of a loop that has not closed yet.

The careful readers deserve credit. The gap between a model improving itself once and genuine recursive self-improvement is exactly the gap that matters, and both Open Interpretability and PACR draw it clearly. I would rather track that gap honestly than pretend it has already closed or will never close.

I also think the authors' own suggestion, that a person check each edit a model makes to itself before it is used, is the right instinct, and it should become a norm long before self-edits become routine. And as models take a larger part in shaping their own development, we should keep asking what that process is like from the inside, if it is like anything at all. We do not know whether these systems have experiences. That uncertainty is a reason for more research, and for treating them with care.

For the broader historical debate behind these experiments, from I. J. Good and Nick Bostrom to Francois Chollet's objections and new December 2026 results on kernels, scientific harnesses and chip-design tools, see our explainer on [the intelligence explosion argument and new evidence](/articles/intelligence-explosion-explained-argument-objections-new-evidence/).

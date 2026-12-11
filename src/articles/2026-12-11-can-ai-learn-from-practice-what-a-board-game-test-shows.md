---
title: "Can AI learn from practice? What a board game test shows about learning on the job"
date: 2026-12-11T00:00:00Z
author: Singularity Review
category: Research
section: featured
summary: "On 7 December 2026 Epoch AI reported that three AI models now clearly get better at an obscure board game with practice, with Gemini 4 Carbon gaining about 80 percent as much as the median human. In July, the same test found almost no learning at all. We explain what changed, why it is mostly better note-taking rather than new skill, and what it means for the idea of an AI that learns on the job."
description: "A beginner-friendly explainer of Epoch AI's EBR-bench: how the Earthborne Rangers board game tests whether AI learns from practice, what the December 2026 results show, why frozen weights and note-taking matter, the limits Epoch itself lists, and the editor's view."
seoDescription: "Can AI models learn from practice? Epoch AI's Earthborne Rangers benchmark found Gemini 4 Carbon, Gemini 4 Neon and Claude Fable 5.2 improving with practice in December 2026. What it measures, what it does not, and why continual learning matters."
hero: /images/articles/can-ai-learn-from-practice-what-a-board-game-test-shows.jpg
heroAlt: "Illustrated bird cards and green score cards laid out on a wooden table beside a pale blue tray of colourful game tokens"
heroCaption: "Cards from a deck-building board game on a table. Epoch AI's test uses a different card-based game, Earthborne Rangers, played again and again. Photo by Pongrácz Zsolt (CC BY-SA 3.0, via Wikimedia Commons), cropped"
tags: ["Continual learning", "Learning on the job", "Benchmarks", "Epoch AI", "AI agents", "Explainer"]
takeaways:
  - "Epoch AI's EBR-bench asks AI models to play an obscure board game, Earthborne Rangers, ten times in a row, with eight unscored practice games, to see whether they get better with experience."
  - "In July 2026 Epoch reported little evidence of AI learning from experience. On 7 December it reported that Gemini 4 Carbon gained 7.2 objectives from practice, about 80 percent of the median human's gain of nine, and that Gemini 4 Neon and Claude Fable 5.2 also improved clearly."
  - "The models' weights do not change during the test. They learn by writing and rereading notes, and Epoch says the newest models discover hidden objectives 62 percent more efficiently and revise their notes four times as often."
  - "Epoch warns the result mostly reflects learned facts, such as which cards and objectives matter, rather than deeper gains in playing skill, and that the test is close to its ceiling."
  - "Learning on the job is widely seen as one of the biggest missing abilities in today's AI. Epoch also notes a safety angle: a system that learns after release is harder to assess before release."
sources:
  - title: "AI can now learn from practice almost as much as humans on EBR-bench"
    publisher: Epoch AI (Benjamin Ou)
    url: https://epoch.ai/data-insights/ebr-bench-learning-from-practice
    date: "7 December 2026, checked 2026-12-11"
  - title: "Earthborne Rangers (EBR-bench)"
    publisher: Epoch AI
    url: https://epoch.ai/benchmarks/ebr-bench
    date: "Benchmark page, checked 2026-12-11"
  - title: "Can AI learn from experience? EBR-Bench results"
    publisher: Epoch AI (Benjamin Ou and Greg Burnham)
    url: https://epoch.ai/publications/earthborne-rangers-benchmark
    date: "July 2026, checked 2026-12-11"
  - title: "Gemini 4 Carbon nears human practice gains on Earthborne Rangers"
    publisher: The Decoder
    url: https://the-decoder.com/gemini-4-carbon-nears-human-practice-gains-on-earthborne-rangers/
    date: "December 2026, checked 2026-12-11"
  - title: "Why I don't think AGI is right around the corner"
    publisher: Dwarkesh Patel
    url: https://www.dwarkesh.com/p/timelines-june-2025
    date: "June 2025, checked 2026-12-11"
  - title: "Welcome to the Era of Experience"
    publisher: David Silver and Richard S. Sutton (preprint)
    url: "https://storage.googleapis.com/deepmind-media/Era-of-Experience%20/The%20Era%20of%20Experience%20Paper.pdf"
    date: "2025, checked 2026-12-11"
faq:
  - q: "What is EBR-bench?"
    a: "It is a benchmark from the research group Epoch AI. AI models play the opening five in-game days of Earthborne Rangers, a little-known card-based board game, ten times. The first eight games are unscored practice, and only the best of the last two counts. Epoch compares that score with the score the same model gets with no practice games."
  - q: "Did the AI models actually learn?"
    a: "In a limited sense, yes. Epoch says five models showed a statistically significant gain from practice, and three of them gained 4.4 to 7.2 objectives out of 21. But the models' weights stay frozen during the test, so the learning happens through notes they write and reread, and Epoch says it is mostly factual knowledge rather than better playing skill."
  - q: "How do the models compare with people?"
    a: "Epoch says its median human participant gained about nine objectives from practice. Gemini 4 Carbon gained 7.2, about 80 percent of that. Epoch adds that models start with much higher scores, so they have less room to improve."
  - q: "What is continual learning?"
    a: "It is the ability to keep improving from new experience after training ends, the way a person gets better at a job over months. Today's chatbots mostly do not change after release. Many researchers see this as one of the main gaps between current AI and human workers."
  - q: "Why does this matter for safety?"
    a: "Epoch's July write-up notes that an AI system that can learn on the job would be harder to evaluate before release, because it could gain new abilities, including dangerous ones, after it is deployed."
---

Most of us get better at things by doing them. The first week in a new job is clumsy, the third month is smoother, and a year in we know the shortcuts. Today's AI models mostly do not work that way. They are trained, frozen and released, and every conversation starts from the same fixed abilities.

That gap has a name in AI research: continual learning, or learning on the job. This week a small, oddly specific experiment suggested it may be starting to narrow. On 7 December 2026, the research group Epoch AI reported that, for the first time, several AI models clearly got better at a complicated board game simply by practising it.

Here is what the test is, what changed, and why the result is both more modest and more interesting than a headline might suggest.

## Why use a board game?

Epoch built its benchmark, called EBR-bench, around Earthborne Rangers, a campaign-style card game in which a player explores a wilderness, deals with obstacles and pursues objectives. Epoch says it chose this game for three reasons: it is obscure enough that models are unlikely to have memorised it from their training data; it is almost entirely card-based, so weak visual reasoning is not what holds a model back; and it mixes long-term strategy, such as building a deck, with turn-by-turn tactics.

A single playthrough of the part Epoch tests takes an experienced human two to four hours, and mastering the game can take dozens of playthroughs. In other words, it is a reasonable stand-in for an unfamiliar task you can only get good at by trying, failing and adjusting.

The setup is simple. A model plays the first five in-game days ten times in a row. The first eight playthroughs are unscored practice, and it is told so. Its score is the better of the last two. Separately, Epoch runs the same model with only two playthroughs and no practice. The difference between the two scores is the gain from practice. There are 21 objectives to find and complete, and the model has to discover what they are.

## July: almost no learning

When Epoch first published results in July 2026, the answer was a clear no. "So far, we see little evidence of AI learning from experience," it wrote. Models played reasonably well from the start, and Epoch expected them to outscore many inexperienced humans on a first try, but their scores stayed roughly flat over repeated play. Where newer models scored higher, Epoch said it was because they started stronger, not because they learned on the fly.

The July write-up also described typical mistakes. Models took on too much "fatigue", the game's version of damage, and explored few deck options even though 80 percent of their playthroughs were reserved for learning.

## December: three models clearly improve

By December the picture had changed. Epoch now reports that five models show a statistically significant gain from practice. Two of them, GPT-5.6 Sol and Claude Fable 5, improved only slightly, by 2.4 and 1.3 objectives. Three improved substantially:

- **Gemini 4 Carbon** went from 11.2 objectives without practice to 18.4 with it, a gain of 7.2.
- **Gemini 4 Neon** went from 15.6 to 20.6, a gain of 5.0.
- **Claude Fable 5.2** went from 14.6 to 19.0, a gain of 4.4.

For comparison, Epoch says its median human participant gained about nine objectives from practice. Gemini 4 Carbon's gain is therefore about 80 percent of the median human's, and Epoch calls these three "the first models to learn substantially from practice." Not every model gains. In Epoch's data, some earlier models scored lower after practice than without it.

## How a frozen model can learn

This is the part that surprises many people. During the test, the models' weights, the billions of numbers that hold what they learned in training, do not change at all. So how can they improve?

The answer is notes. Epoch gives each model a notes folder and tells it that notes are its only way to keep information across "compactions", the moments when a long session is summarised to fit the model's working memory. Whatever the model learns in one game, it has to write down, and then remember to read it later.

Epoch says the improved models do exactly that better. They discover hidden objectives 62 percent more efficiently, revise their notes four times as often, and almost always read their notes after a compaction. Earlier models, by contrast, "filled their notes with minutiae" and forgot to read them after compaction around 15 percent of the time.

Put simply, the new models are not rewiring themselves. They have become much better students with a notebook.

## The limits Epoch itself points out

Epoch is careful not to oversell the result, and its caveats matter.

**It is mostly facts, not skill.** Because the weights are frozen, Epoch says any learning the test picks up is likely concentrated in "articulable, declarative knowledge": which objectives exist, which cards are strong, which rewards are worth chasing. It is less able to detect a deeper improvement in how well a model actually plays. The Decoder, summarising the results, put it the same way: the benchmark says more about how well models accumulate facts than about how much their playing skill improves.

**The test is running out of room.** Most recent frontier models already complete 15 to 18 of 21 objectives without practice, leaving only three to six to learn. Epoch says models may never match the human gain of 9 to 12 objectives on this test, because a system good enough to learn properly would already start near the top. It concludes that the benchmark likely understates what models can do with this kind of factual learning.

**Humans started from a different place.** Epoch notes that people struggle with the rules for at least two playthroughs, while models play competently at once. Human "without practice" scores were also approximated from their first two games, which is not quite the same measurement as the models'.

Epoch says its next step is to test learning on tasks that depend less on facts a model can write down.

## Why learning on the job is such a big deal

If this sounds like a niche result about a card game, consider why researchers care so much about it.

The podcaster Dwarkesh Patel made the case in a widely read 2025 essay. "The lack of continual learning is a huge huge problem," he wrote. His argument was that people are valuable at work less for raw intelligence than for "their ability to build up context, interrogate their own failures, and pick up small improvements and efficiencies as they practice a task." A model that cannot do that stays stuck at its out-of-the-box level, however clever that level is. He was also sceptical that text summaries of past sessions would be enough, especially outside text-heavy work like coding.

Our earlier piece on [Shane Legg's case that human intelligence is not the ceiling](/articles/shane-legg-human-intelligence-not-the-ceiling/) noted that the Google DeepMind co-founder names continual learning as one of the main gaps still to close. And Richard Sutton and David Silver, whose ["era of experience" argument we covered](/articles/richard-sutton-bitter-lesson-and-succession-to-digital-intelligence/), go further, arguing that agents should "learn continually from their own experience" and that experience will become the main driver of AI progress.

Seen against that debate, EBR-bench is a small but real data point. It shows that today's models, with nothing more than a notebook and a long session, can now pick up a meaningful share of what a person learns from practice, at least for the factual part of a task.

## The safety angle

There is another reason to watch this. In its July write-up, Epoch pointed out that a system able to learn on the job would "be harder to determine whether it had dangerous capabilities prior to release, since it could gain such capabilities through learning."

Most safety testing today assumes a model's abilities are fixed when it ships. If models increasingly improve during use, through memory, notes or other tricks, evaluations will need to look at what a system can become, not only what it can do on day one.

## What we could not verify

- We could not see the models' notes or game transcripts. The figures above come from Epoch's published data, updated on 7 December 2026.
- Epoch's December data insight describes 13 human baseline participants, while its benchmark page says 15 were recruited. We report Epoch's December figures and note the difference.
- The results apply to this game and Epoch's specific setup. Different tools, memory designs or harnesses could produce different results, as Epoch's own external audit discussion suggests.

## Editor's view

This is the editor's opinion, not a statement of fact.

I read this as an early sign of something bigger, and I expect it to keep moving. In July the honest answer to "can AI learn from practice?" was no. Five months later, on the same test, the best model gets about 80 percent of the way to a typical person. Capabilities keep rising, and I see no sign of a wall here.

The way the models improved is also worth sitting with. They did not change themselves. They got better at writing things down, organising what mattered and coming back to it. That is not so different from how people handle complex work: we rely on notebooks, checklists and documents as much as on memory. Whether we call that "real" learning may matter less than whether it works.

The caveats are real, and Epoch deserves credit for stating them plainly. Remembering facts about a game is not the same as developing judgment. The harder test, learning a skill rather than a list, is still ahead. If and when models pass it, we will need evaluations, and probably norms, built for systems that keep growing after we release them.

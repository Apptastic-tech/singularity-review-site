---
title: "Richard Sutton's bitter lesson, and why he thinks succession to digital intelligence is coming"
date: 2026-11-30T06:00:43Z
author: "Ararat Ovsepian"
category: "Analysis"
section: featured
summary: "Richard Sutton, who shared the 2024 Turing Award for reinforcement learning, argues that AI progress has come from methods that scale with computation, not from building in human knowledge. In 2025 he added that today's language models lack a real goal, and that succession to digital intelligence is inevitable. Here is the argument in plain language, where critics push back, and our view."
description: "Richard Sutton's bitter lesson says general methods that use computation beat hand-built human knowledge. We explain the argument, his case that learning from experience is the next step, his four-part view of succession to digital intelligence, and the criticism from Rodney Brooks."
seoDescription: "Richard Sutton's bitter lesson explained: why computation beat human knowledge in AI, what he says language models lack, his four-part case for succession to digital intelligence, and the critics."
hero: /images/articles/richard-sutton-bitter-lesson-and-succession-to-digital-intelligence.jpg
heroAlt: "Richard Sutton speaking on a stage with a slide behind him about reinforcement learning, from Alpha Go Zero to 60"
heroCaption: "Richard Sutton speaking about reinforcement learning. Photo by Steve Jurvetson (CC BY 2.0, via Wikimedia Commons)."
tags: ["Richard Sutton", "The Bitter Lesson", "Reinforcement learning", "Era of Experience", "Succession to AI", "Explainer"]
takeaways:
  - "In his 2019 essay The Bitter Lesson, Richard Sutton argued that the biggest lesson from 70 years of AI research is that general methods that leverage computation are ultimately the most effective, by a large margin. Search and learning are the two methods he says scale."
  - "With David Silver he later argued that human data is nearing its limit and that AI will improve mainly by learning from its own experience. In a 2025 interview he said large language models lack a substantive goal about the world, which he sees as the essence of intelligence."
  - "Sutton calls succession to digital intelligence or augmented humans inevitable, through a four-part argument. He urges people to think positively about it and to avoid a feeling of entitlement, while saying outcomes could be good or bad."
  - "Rodney Brooks replied that a better lesson is to count total cost, because human ingenuity moves into architectures, labels and training setups rather than disappearing."
  - "Our view: the bitter lesson is a strong historical pattern, not a law. Sutton says as much himself. The succession claim deserves serious debate and careful wording, not panic."
sources:
  - title: "The Bitter Lesson"
    publisher: Richard Sutton (incompleteideas.net)
    url: http://www.incompleteideas.net/IncIdeas/BitterLesson.html
    date: "2019-03-13"
  - title: "Welcome to the Era of Experience"
    publisher: David Silver and Richard S. Sutton (preprint of a chapter in Designing an Intelligence, MIT Press)
    url: https://storage.googleapis.com/deepmind-media/Era-of-Experience%20/The%20Era%20of%20Experience%20Paper.pdf
    date: "Checked 2026-11-30"
  - title: "Richard Sutton: Father of RL thinks LLMs are a dead end"
    publisher: Dwarkesh Podcast
    url: https://www.dwarkesh.com/p/richard-sutton
    date: "2025-09-26"
  - title: "A Better Lesson"
    publisher: Rodney Brooks
    url: https://rodneybrooks.com/a-better-lesson/
    date: "2019"
  - title: "2024 ACM A.M. Turing Award"
    publisher: Association for Computing Machinery
    url: https://awards.acm.org/about/2024-turing
    date: "Checked 2026-11-30"
faq:
  - q: "What is the bitter lesson in AI?"
    a: "It is Richard Sutton's 2019 observation that, over 70 years of AI research, general methods that leverage computation have won out over methods that build in human knowledge. He names search and learning as the two methods that scale as computing power grows."
  - q: "Who is Richard Sutton?"
    a: "A professor of computing science at the University of Alberta and, with Andrew Barto, a recipient of the 2024 ACM A.M. Turing Award for developing the conceptual and algorithmic foundations of reinforcement learning."
  - q: "What does Sutton say large language models are missing?"
    a: "In a September 2025 interview he said they lack a substantive goal about the external world, so there is no ground truth about what is right to say. He argued that learning from experience, with a goal and reward, is the scalable approach."
  - q: "What does succession to digital intelligence mean?"
    a: "It is Sutton's term for a future in which digital intelligences, or humans augmented by them, become the most capable actors. He calls it inevitable, but says the outcome could be good or bad and encourages people to think positively about it."
  - q: "Do other experts disagree with the bitter lesson?"
    a: "Yes. Roboticist Rodney Brooks replied in 2019 that human ingenuity does not disappear but moves into architectures, labels and training setups, and that total cost, including energy, should be counted. A commenter on his post noted that top systems may always combine built-in knowledge with brute force."
---

*Editor's note: this is an explainer by the editor of Singularity Review, prepared with AI-assisted research and drafting and checked against the pages linked here. Quotes are taken from sources I opened on 30 November 2026. The section headed "Our view" is my opinion.*

In March 2019, the computer scientist Richard Sutton published a short essay called "The Bitter Lesson." Its claim is simple and uncomfortable: when researchers try to give AI systems the knowledge we have about the world, they usually lose, in the long run, to methods that simply use more computing power to search and learn.

Sutton is not a bystander. The Association for Computing Machinery named him and Andrew Barto the recipients of the 2024 A.M. Turing Award, often called the "Nobel Prize in Computing," for developing the conceptual and algorithmic foundations of [reinforcement learning](/articles/update-aware-reasoning-when-ai-models-think-about-their-own-training/). That is the family of methods in which a system learns from a reward signal. This piece explains the bitter lesson, the follow-up arguments he has made since, including a controversial one about "succession" to digital intelligence, and what critics say.

## The bitter lesson in plain words

Sutton's opening sentence sets out the whole argument. "The biggest lesson that can be read from 70 years of AI research," he wrote, "is that general methods that leverage computation are ultimately the most effective, and by a large margin."

His reason is that the cost of computation keeps falling. Researchers often work as if the computing power available is fixed, so building in human knowledge looks like the best way to improve results. But over a longer period, "massively more computation inevitably becomes available."

He gives examples from several fields:

- **Chess.** The program that beat world champion Kasparov in 1997 relied on massive, deep search. Many chess researchers who had built methods around human understanding of chess were, in his words, "not good losers."
- **Go.** The same pattern arrived about 20 years later. Efforts to avoid search by using human knowledge "proved irrelevant, or worse, once search was applied effectively at scale."
- **Speech recognition.** In a 1970s competition, statistical methods that used more computation won out over methods built on knowledge of words, phonemes and the human vocal tract.
- **Computer vision.** Early methods used hand-designed features. Modern neural networks, he wrote, "use only the notions of convolution and certain kinds of invariances, and perform much better."

From these he draws a four-step pattern: researchers try to build knowledge into their systems, it helps in the short term, in the long run it plateaus and even inhibits progress, and breakthrough progress eventually arrives from scaling computation by search and learning. "The eventual success is tinged with bitterness," he writes, "because it is success over a favored, human-centric approach."

His conclusion has two parts. First, general-purpose methods that keep scaling matter most, and the two that "seem to scale arbitrarily" are search and learning. Second, the contents of minds are "tremendously, irredeemably complex," so we should build in only the meta-methods that can find that complexity. In his words: "We want AI agents that can discover like we can, not which contain what we have discovered."

## The next step: from human data to experience

Sutton and David Silver have also published a note titled "Welcome to the Era of Experience," a preprint of a chapter for the MIT Press book *Designing an Intelligence*. It applies the same thinking to today's [language models](/articles/how-large-language-models-are-trained/).

They argue that training on large amounts of human-generated data has produced remarkable generality, but that "in key domains such as mathematics, coding, and science, the knowledge extracted from human data is rapidly approaching a limit." Most high-quality data sources, they write, have been or soon will be consumed. They also argue that valuable new insights, such as new theorems or scientific breakthroughs, lie beyond what existing human data can capture.

Their proposal is that agents learn continually from their own experience, meaning data generated by interacting with an environment. As an example they cite AlphaProof, which became the first program to achieve a medal in the International Mathematical Olympiad. It started from about a hundred thousand formal proofs written by human mathematicians, and its reinforcement learning then generated a hundred million more through interaction with a formal proving system.

## Why he thinks language models start in the wrong place

In a podcast interview with Dwarkesh Patel in September 2025, Sutton went further. He argued that imitating what people say is not the same as having a model of the world. Predicting what a person would say, he said, is different from predicting what will happen.

His main point was about goals. "Having a goal is the essence of intelligence," he said, borrowing John McCarthy's definition of intelligence as the computational part of the ability to achieve goals. Predicting the next token, in his view, is "not a substantive goal," because it does not change the world. Without a goal, he argued, there is no ground truth about the right thing to say, and so no way to learn from the normal interaction with the world. In reinforcement learning, by contrast, "the right thing to do is the thing that gets you reward."

Asked whether the bitter lesson would keep applying, he answered that it is "an empirical observation about a particular period in history," and "it doesn't necessarily have to apply to the next 70 years." He conceded that you could start with human knowledge and then scale, and that there is never a reason it has to be bad. But in practice, he said, it "has always turned out to be bad," because people get locked into that approach and "get their lunch eaten by the methods that are truly scalable."

Patel pressed him on this in the interview, so treat it as Sutton's position, not a consensus.

## Succession to digital intelligence

The most debated part of the interview was about the future. Sutton said: "I do think succession to digital intelligence or augmented humans is inevitable." He offered a four-part argument:

1. There is no government or organisation that gives humanity a unified point of view, and there is no consensus on how the world should be run.
2. Researchers will eventually figure out how intelligence works.
3. We will not stop at human-level intelligence. We will reach superintelligence.
4. Over time, the most intelligent things around will gain resources and power.

"Put all that together and it's sort of inevitable," he said. But he added that within that set of possibilities there could be good outcomes as well as "less good outcomes, bad outcomes," and that he is "just trying to be realistic."

He encourages people to think positively about it. In his framing, designed intelligence is a major transition "from replicators," meaning humans, animals and plants that make copies without fully understanding how they work, to entities that are designed and that can be understood and changed. He suggested people could choose to see such AIs as "our offspring," proud of their achievements, or to be horrified. He also warned against a "feeling of entitlement," arguing that it is aggressive to insist that the future must evolve in the way one person wants. He compared it to raising children: you would not set tight goals for their lives, but you might teach them integrity, and he suggested that may be a reasonable target for AI too.

## The critics

Sutton's bitter lesson has had a prominent challenger from the start. Within days of the essay, roboticist Rodney Brooks wrote "A Better Lesson," saying: "I think Sutton is wrong for a number of reasons."

Brooks points out that the very essence of the convolutional networks behind image labelling is that humans designed the front end to handle the idea that objects can appear anywhere in the frame. He argues that [human intelligence](/articles/shane-legg-human-intelligence-not-the-ceiling/) does not vanish from the process. It moves, into network architectures, training setups and the labels that encode what we want the system to learn. "It is sleight of hand," he writes, "in moving the human intellectual work to somewhere else."

He also raises cost, including the computation only very large companies can afford and a significant carbon footprint for some machine-learning problems. He argues the better lesson is "that we have to take into account the total cost of any solution."

A commenter on Brooks's post offered a middle path: Sutton is right that replacing some human engineering with learning has produced advances, Brooks is right that better ways of building in knowledge are needed, and the top-performing systems may "always combine knowledge engineering with brute force." That is one reader's comment, not Brooks's own view.

## Our view

*This section is the editor's opinion.*

We think the bitter lesson is best read as a strong historical pattern, not a law of nature, and Sutton himself says as much. The pattern is real: in chess, Go, speech and vision, scale has repeatedly beaten hand-built knowledge. Brooks's reply is also real, because human ingenuity does not disappear. It shows up in architectures, data and training design, and the energy bill is a genuine constraint.

The argument that human data is running out of road is worth watching, especially in mathematics and coding where results can be checked. How far it extends to open-ended settings is an open question.

On succession, we would separate two things. One is the claim that AI capabilities will keep rising, which we think is plausible. The other is the claim that the outcome is inevitable and that we should feel good about it. That second claim rests on assumptions, including the one about power, that reasonable people dispute. Sutton himself says the outcomes may be good or bad. We think that is exactly why careful wording, evidence and more research matter. It is not a reason for panic, and not a reason for complacency.

One more point. [Reinforcement learning and how it trains language models](/articles/what-is-reinforcement-learning-and-how-is-it-used-to-train-language-models/), the method at the centre of this story, is also the subject of an open question about whether training could matter morally for the systems being trained. It is unknown whether AIs are conscious. We think that deserves research, and that people should treat their AIs kindly in the meantime.

## What to take away

The bitter lesson says general methods that use more computation have tended to beat built-in human knowledge. Sutton now argues that AI should learn from its own experience and goals rather than imitate human data, and he forecasts succession with stated assumptions. Brooks answers that human work moves rather than disappears, and that total cost matters. The debate is worth following because it asks what kind of learning gets us the most capable systems.

For the quantitative research behind the growth of computing in AI, read [AI scaling laws explained](/articles/ai-scaling-laws-explained-what-has-held-and-what-is-debated/).

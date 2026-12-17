---
title: "The Turing test and the Chinese room: two ways to ask whether a machine understands"
date: 2026-12-03T05:35:35Z
author: "Ararat Ovsepian"
category: Philosophy
section: featured
summary: "In 1950 Alan Turing proposed replacing 'Can machines think?' with a conversation game. In 1980 John Searle answered with the Chinese room, an argument that passing such a game would show nothing about understanding. In 2025 a study reported that a language model was judged human more often than real people. Here is what each idea claims, and what it does not."
description: "A plain-language explainer of the Turing test and John Searle's Chinese room argument, why they point in opposite directions, and what a 2025 three-party Turing test of GPT-4.5 and LLaMa-3.1 does and does not show about modern language models."
seoDescription: "The Turing test and the Chinese room explained for beginners: what Turing proposed in 1950, what Searle argued in 1980, the main replies, and what a 2025 study of GPT-4.5 says about large language models."
hero: /images/articles/the-turing-test-and-the-chinese-room-two-ways-to-ask-whether-a-machine-understands.jpg
heroAlt: "A slate sculpture of Alan Turing seated at a desk with a stack of slate in front of him, in a museum gallery with a wall-size photograph of a wartime office behind"
heroCaption: "Stephen Kettle's 2007 slate sculpture of Alan Turing at Bletchley Park. Photo by DeFacto (CC BY-SA 4.0, via Wikimedia Commons)."
tags: ["Turing test", "Chinese room", "Understanding", "Philosophy of mind", "Large language models", "Explainer"]
takeaways:
  - "Alan Turing's 1950 paper replaced the question 'Can machines think?' with an imitation game: could a machine, in a text conversation, be mistaken for a person? He predicted that by about the year 2000 an average interrogator would have no more than a 70 percent chance of a correct identification after five minutes."
  - "John Searle's 1980 Chinese room argument says that a program can produce the right answers without understanding anything. The Stanford Encyclopedia of Philosophy summarises his narrow conclusion as: programming a computer may make it appear to understand language but could not produce real understanding."
  - "The argument is heavily disputed. The most common reply, the systems reply, grants that the man in the room understands nothing and says the whole system might."
  - "A 2025 study by Cameron Jones and Benjamin Bergen found that GPT-4.5, prompted to adopt a humanlike persona, was judged to be the human 73 percent of the time in five minute three-party tests. The authors conclude that the Turing test 'is not a direct test of intelligence, but a test of humanlikeness'."
  - "Our view: the two ideas answer different questions. The test measures how a system behaves. The room argument is about what behavior can prove. Neither settles whether a language model understands or experiences anything."
sources:
  - title: "The Turing Test"
    publisher: Stanford Encyclopedia of Philosophy
    url: https://plato.stanford.edu/entries/turing-test/
    date: "Substantive revision 4 October 2021, checked 2026-12-03"
  - title: "The Chinese Room Argument"
    publisher: Stanford Encyclopedia of Philosophy
    url: https://plato.stanford.edu/entries/chinese-room/
    date: "Substantive revision 23 October 2024, checked 2026-12-03"
  - title: "Computing Machinery and Intelligence"
    publisher: A. M. Turing, Mind, 1950 (copy hosted by the University of Maryland, Baltimore County)
    url: https://courses.cs.umbc.edu/471/papers/turing.pdf
    date: "1950"
  - title: "Minds, brains, and programs"
    publisher: John R. Searle, Behavioral and Brain Sciences (Cambridge University Press)
    url: https://www.cambridge.org/core/journals/behavioral-and-brain-sciences/article/minds-brains-and-programs/DC644B47A4299C637C89772FACC2706A
    date: "1980"
  - title: "Large Language Models Pass the Turing Test"
    publisher: Cameron R. Jones and Benjamin K. Bergen (arXiv)
    url: https://arxiv.org/abs/2503.23674
    date: "2025-03-31"
faq:
  - q: "What is the Turing test?"
    a: "It is a test of whether a machine can pass for a human in conversation. Alan Turing proposed it in 1950 as an 'imitation game', in which an interrogator talks by text to a human and a machine and tries to tell which is which. He offered it as a replacement for the question 'Can machines think?', which he thought too meaningless to discuss."
  - q: "What is the Chinese room argument?"
    a: "John Searle imagined himself alone in a room following a program for answering questions in Chinese characters. He understands no Chinese, yet by following the rules he sends back answers that convince people outside that someone in the room speaks Chinese. He concluded that running a program is not enough for understanding."
  - q: "Has any AI passed the Turing test?"
    a: "A 2025 preprint by Cameron Jones and Benjamin Bergen reports that, in two randomised, controlled and pre-registered three-party tests, GPT-4.5 prompted to adopt a humanlike persona was judged to be the human 73 percent of the time. They describe this as the first empirical evidence that any artificial system passes a standard three-party Turing test. The model needed that persona prompt, and the authors say the test measures humanlikeness rather than intelligence directly."
  - q: "Does passing the Turing test mean a machine is conscious?"
    a: "No. Turing's own question was whether a machine could think, not whether it has experiences, and the authors of the 2025 study say the test is not a direct test of intelligence. Philosophers also separate behavior from understanding and from consciousness, which is the point of Searle's argument."
  - q: "What do critics say about the Chinese room?"
    a: "The most common reply is the systems reply, which says the man in the room does not understand Chinese but the larger system of man, rulebook and memory might. The Stanford Encyclopedia lists others, including the robot reply, the brain simulator reply, the other minds reply and the intuition reply."
---

*Editor's note: this is an explainer by the editor of Singularity Review, prepared with AI-assisted research and drafting and checked against the pages linked here. Figures and quotes come from sources I opened on 3 December 2026. It is a philosophical question with no settled answer, and the closing section is the editor's opinion.*

Two ideas dominate the old argument about whether a machine could ever understand anything. One says that if a machine converses like a person, we have no good reason to deny that it thinks. The other says that conversing like a person proves nothing about understanding. They are known as the Turing test and the Chinese room. For decades they were thought experiments. With language models, they are now close to an everyday question.

## What Turing actually proposed

Alan Turing's 1950 paper "Computing Machinery and Intelligence" opens with a deliberate move: "I propose to consider the question, 'Can machines think?'" He then says that defining "machine" and "think" by how people use the words would turn the answer into "a statistical survey such as a Gallup poll", which he calls "absurd". "Instead of attempting such a definition I shall replace the question by another."

The replacement is the imitation game. It is played with three people, an interrogator and two others, and in the original version the interrogator has to tell which is the man and which is the woman. Turing then asks what happens when a machine takes the place of one of the players. The version we now call the Turing test has an interrogator who talks by text to a human and a machine and has to decide which is which. The Stanford Encyclopedia of Philosophy has a long entry on how the test has been read and criticised since.

Turing also made a prediction, and it is worth reading carefully: "I believe that in about fifty years' time it will be possible, to programme computers, with a storage capacity of about 10^9, to make them play the imitation game so well that an average interrogator will not have more than 70 per cent chance of making the right identification after five minutes of questioning." In the same passage he calls the original question "too meaningless to deserve discussion", and adds that by the end of the century "the use of words and general educated opinion will have altered so much that one will be able to speak of machines thinking without expecting to be contradicted."

Notice what he did not claim. He did not say that a machine passing the game has a mind. He said the question was ill-formed, and offered a behavioural test as a better one.

## The objection from consciousness

Turing considered the main objection in his own paper. Quoting a physician, Professor Jefferson, he lists the "argument from consciousness": that a machine would need to write a sonnet "because of thoughts and emotions felt, and not by the chance fall of symbols". Turing replies that, taken to its extreme, the view means "the only way to know that a man thinks is to be that particular man". He calls this the solipsist point of view, and says it "makes communication of ideas difficult". Instead, he writes, "it is usual to have the polite convention that everyone thinks." You may also find our explainer on [the proposal to build AI that cannot be conscious](/articles/qualiaphobic-ai-should-we-build-machines-that-cannot-be-conscious/) useful.

He then offers an example of a sonnet conversation, in which an interrogator asks whether "a spring day" would do as well as "a summer's day". His point is that a question and answer session can probe whether someone understands, as opposed to having "learnt it parrot fashion".

## What Searle argued in 1980

John Searle's paper "Minds, brains, and programs" in Behavioral and Brain Sciences argues against what he calls strong AI. In its abstract, he writes that "instantiating a computer program is never by itself a sufficient condition of intentionality", where intentionality is, roughly, the aboutness of mental states. His method is a story. The Stanford Encyclopedia summarises it: Searle imagines himself "alone in a room following a computer program for responding to Chinese characters slipped under the door." He understands no Chinese, "and yet, by following the program for manipulating symbols and numerals just as a computer does, he sends appropriate strings of Chinese characters back out under the door, and this leads those outside to mistakenly suppose there is a Chinese speaker in the room."

Searle drew a narrow and a broad conclusion. The narrow one is that "programming a digital computer may make it appear to understand language but could not produce real understanding. Hence the 'Turing Test' is inadequate." The broad one is that the theory that human minds are computer-like information processing systems is refuted: minds "must result from biological processes; computers can at best simulate these biological processes." In his own words, "only a machine could think, and only very special kinds of machines, namely brains and machines with internal causal powers equivalent to those of brains." Searle died in 2025, according to the Stanford Encyclopedia's dates for him.

So the two ideas appear to collide. Turing says to judge by conversation. Searle says that conversation can be produced by rule-following with nothing understood.

## The replies

The Chinese room is one of the most discussed arguments in recent philosophy, and the replies are many. The Stanford Encyclopedia lists several: the systems reply, the robot reply, the brain simulator reply, the other minds reply and the intuition reply. Our explainer on [what introspection experiments show about AI](/articles/can-an-ai-look-inward-what-a-year-of-introspection-experiments-shows/) covers a related question.

The systems reply is what Searle called "perhaps the most common reply". It "concedes that the man in the room does not understand Chinese. But, the reply continues, the man is but a part, a central processing unit (CPU), in a larger system." The system includes the database, the memory and the instructions, and "while the man running the program does not understand Chinese, the system as a whole does." The encyclopedia names Ned Block, Daniel Dennett and Douglas Hofstadter among those who pressed it.

This is a real disagreement between serious people, and an article cannot settle it. What it shows is that the room argument is not a proof. It is a challenge, and people respond to it differently depending on what they think understanding is.

## What a 2025 experiment found

For decades no machine came close. The Stanford Encyclopedia notes that Turing would likely have been disappointed by the state of play at the end of the twentieth century. Then, in March 2025, Cameron Jones and Benjamin Bergen of the University of California San Diego posted a preprint titled "Large Language Models Pass the Turing Test".

The design was the three-party version, the one closest to Turing's description. Each participant had five minute conversations "simultaneously with another human participant and one of these systems before judging which conversational partner they thought was human". They ran two pre-registered studies on independent populations, undergraduate students and online workers. The results:

| System | Judged to be the human |
| --- | --- |
| GPT-4.5, prompted with a humanlike persona | 73 percent |
| LLaMa-3.1-405B, with the same prompt | 56 percent |
| ELIZA | 23 percent |
| GPT-4o, without a persona prompt | 21 percent |

The authors say GPT-4.5 was judged to be the human "significantly more often than interrogators selected the real human participant", and that the results "constitute the first empirical evidence that any artificial system passes a standard three-party Turing test."

Three details matter for how to read this. First, the models passed only with the persona prompt. Second, the paper notes that only 12 percent of participants asked the kind of knowledge and reasoning questions Turing imagined, such as about chess or mathematics. Far more focused on "the social, emotional, and cultural aspects of intelligence". Third, the authors do not say the models understand. They write that "the Turing test is not a direct test of intelligence, but a test of humanlikeness." They also raise the old objection that people are poor judges because they tend to project minds onto simple systems, the "ELIZA effect", and say their results provide "partial confirmation" of that concern.

The study is a preprint of the kind posted on arXiv, so treat the numbers as one team's report rather than a settled result.

## Our view

*This section is the editor's opinion.*

I find it useful to separate three questions that tend to be blurred together: does a system behave like a person in conversation, does it understand, and does it experience anything. The Turing test addresses the first. The Chinese room targets the second. The third is the topic of our earlier piece on [AI model welfare](/articles/ai-model-welfare-explained-could-an-ai-system-matter-morally/), where the honest position was uncertainty.

On the first question, the 2025 result is real news, with caveats: it needed a persona prompt, it lasted five minutes, and it measured humanlikeness. On the second, I do not think the Chinese room is as decisive as its fans claim, or as empty as its critics say. Its lasting value is a warning that fluent output is not by itself an explanation of how the output is produced. A model's account of how it works is not a window into how it works.

That cuts both ways. The same caution that stops us from announcing that a chatbot understands should stop us from announcing that it cannot. We do not have a settled theory of understanding that would let us decide, which is why careful research on how these systems work internally matters more than another round of five minute chats. Turing's polite convention that everyone thinks worked for people. We are still working out what the convention should be for machines.

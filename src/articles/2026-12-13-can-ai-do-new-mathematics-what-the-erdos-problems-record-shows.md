---
title: "Can AI do new mathematics? What the Erdős problems record shows"
date: 2026-12-13T00:00:00Z
author: Singularity Review
category: Research
section: featured
summary: "In 2026, AI systems went from rediscovering forgotten answers to producing results that leading mathematicians call publishable, including a counterexample to an 80-year-old Erdős conjecture. The record is real, but so are the caveats: obscure problems, missing credit, unread proofs and company claims no one can check. A careful look at what the evidence shows and where mathematics may be heading."
description: "A deeply sourced look at AI and research mathematics in 2026: the Erdős problems database, Google DeepMind's Gemini and Aletheia papers, OpenAI's unit distance counterexample, the Jacobian conjecture counterexample found with Claude, the Leiden Declaration, Lean verification and OpenAI's new 78.5% claim, with the strongest arguments on each side."
seoDescription: "Can AI do new math? What the Erdős problems, the unit distance counterexample, the Jacobian conjecture result and the Leiden Declaration show about AI in research mathematics in 2026."
hero: /images/articles/can-ai-do-new-mathematics-what-the-erdos-problems-record-shows.jpg
heroAlt: "A university lecture room with a long green chalkboard covered in handwritten equations above a wooden lectern and rows of empty seats"
heroCaption: "A chalkboard of working at Cornell University. Proofs that people can read and check, line by line, are the standard AI results are now being held to. Photo by LBM1948 (CC BY-SA 4.0, via Wikimedia Commons), cropped"
tags: ["AI and mathematics", "Erdős problems", "Proof verification", "Lean", "AI for science", "Research agents"]
takeaways:
  - "The Erdős problems database, started by mathematician Thomas Bloom, became an informal benchmark for AI in 2026. Quanta reports it held 565 solved and 652 open problems in August."
  - "Early AI wins were often rediscoveries. A Google DeepMind team that checked 700 'open' problems with Gemini addressed 13, of which 8 already had solutions in the literature, and concluded their open status came from obscurity rather than difficulty."
  - "In May 2026 an internal OpenAI model found a counterexample to Erdős's 1946 unit distance conjecture. Tim Gowers wrote that he would have recommended a human paper with that result for the Annals of Mathematics without hesitation."
  - "In July, Levent Alpöge announced a counterexample to the Jacobian conjecture in dimension three, found in a few hours of work with Anthropic's Claude Fable 5. Anyone can check it by computing a determinant."
  - "The open problems now are credit, verification and control. The Leiden Declaration, endorsed by the International Mathematical Union, asks for disclosure of AI use and results that can be checked without proprietary access."
sources:
  - title: "Semi-Autonomous Mathematics Discovery with Gemini: A Case Study on the Erdős Problems"
    publisher: Tony Feng and colleagues, Google DeepMind (arXiv 2601.22401)
    url: https://arxiv.org/abs/2601.22401
    date: "January 2026, checked 2026-12-13"
  - title: "Towards Autonomous Mathematics Research"
    publisher: Tony Feng and colleagues, Google DeepMind (arXiv 2602.10177)
    url: https://arxiv.org/abs/2602.10177
    date: "February 2026, checked 2026-12-13"
  - title: "Why the Legendary Erdős Problems Are Falling to AI"
    publisher: Quanta Magazine (Konstantin Kakaes)
    url: https://www.quantamagazine.org/why-the-legendary-erdos-problems-are-falling-to-ai-20260803/
    date: "3 August 2026, checked 2026-12-13"
  - title: "After Leiden"
    publisher: CMS Notes, Canadian Mathematical Society (Ilia Binder)
    url: https://notes.math.ca/en/article/after-leiden/
    date: "September 2026, checked 2026-12-13"
  - title: "Introducing GPT-6.3 Astra"
    publisher: OpenAI
    url: https://openai.com/index/introducing-gpt-6-3-astra/
    date: "11 December 2026, checked 2026-12-13"
  - title: "OpenAI says its new model solves 78.5% of once-open math problems. What that number can and cannot tell you"
    publisher: Vibe Math Lab
    url: https://vibemathlab.com/news/openai-gpt-6-3-astra-open-math-problems-78-percent-2026-12
    date: "11 December 2026, checked 2026-12-13"
faq:
  - q: "Has AI solved a famous open problem in mathematics?"
    a: "It has produced counterexamples to two well-known conjectures in 2026. An internal OpenAI model disproved Erdős's 1946 unit distance conjecture in May, and Levent Alpöge found a counterexample to the Jacobian conjecture in dimension three with help from Anthropic's Claude Fable 5 in July. Humans checked both. Many other AI 'solutions' turned out to be rediscoveries of known results."
  - q: "What are the Erdős problems?"
    a: "They are questions posed by the Hungarian mathematician Paul Erdős, who died in 1996. Thomas Bloom collects them at erdosproblems.com. They are mostly in number theory, combinatorics and graph theory, vary widely in difficulty, and became an informal benchmark for AI because they are public and easy to state."
  - q: "Why do some mathematicians worry about AI proofs?"
    a: "Mostly because of verification and credit. Thomas Bloom told Quanta that people are posting 100 to 200 page AI-generated papers that no human has read. The CMS Notes essay 'After Leiden' warns that models reproduce human results without credit and that proofs locked inside proprietary systems would hand control of mathematics to companies."
  - q: "What is Lean and why does it matter?"
    a: "Lean is a proof assistant: software that checks every step of a formal proof and accepts nothing on plausibility. According to CMS Notes, the unit distance disproof was formalised in Lean within a week of its announcement and fully formalised within five weeks. Formal checking could make AI results trustworthy without anyone needing to trust the AI."
  - q: "Should I believe OpenAI's 78.5% figure for open math problems?"
    a: "Treat it as a company claim. OpenAI says GPT-6.3 Astra in its new persistent mode scored 78.5% on an internal set of research problems that were open when first posed, given up to 24 hours each. As Vibe Math Lab notes, OpenAI has not said how many problems there are, where they come from or how answers were graded, so the number cannot be checked from outside."
---

For most of the history of computing, the answer to whether a machine can do mathematics was a careful yes with a large asterisk. Computers could calculate, search and check. Inventing a new idea that a research mathematician would respect was something else.

In 2026 that asterisk started to shrink. Over twelve months, AI systems went from rediscovering forgotten answers to producing a result that one of the world's best-known mathematicians said he would have recommended for publication in the field's most selective journal "without any hesitation." At the same time, the record is full of retracted claims, unread proofs and missing credit.

This piece looks at what actually happened, using the primary papers and the mathematicians closest to it, and asks what it means for how new knowledge will be made.

## Why a list of old puzzles became the test

Paul Erdős, who died in 1996, posed thousands of problems, often attaching small cash prizes. For decades nobody kept a complete list. In early 2023 the mathematician Thomas Bloom started gathering them on a website, erdosproblems.com, for his own use. He told Quanta Magazine he wondered if "modern day mathematics, often using techniques unknown by Erdős, could clear up many of these more obscure problems."

That list turned out to be an ideal proving ground for AI. Quanta notes that the problems are mostly in number theory, combinatorics and graph theory, areas that "have proved more accessible than others to large language models," and that they "vary widely in difficulty and mathematical significance." As of Quanta's August report, the database contained 565 solved problems and 652 open ones.

## Phase one: a lot of rediscovery

The first wave of AI results taught an uncomfortable lesson.

In January 2026 a Google DeepMind team published a case study in which they used Gemini "to systematically evaluate 700 conjectures labeled 'Open' in Bloom's Erdős Problems database." They addressed 13: five through what they called "seemingly novel autonomous solutions," and eight by finding solutions that already existed in the literature. Their conclusion was blunt: the problems' open status was "through obscurity rather than difficulty." They also warned about the risk of "subconscious plagiarism" by AI, where a model reproduces an argument it absorbed in training without knowing where it came from.

Amateurs ran into the same wall. Quanta tells the story of Kevin Barreto and Liam Price, two people in their early twenties who started feeding Erdős problems to public models. On Christmas morning 2025, Barreto posted what he believed was the first fully autonomous AI solution to Problem 333. Hours later another user pointed out that Erdős himself had resolved it in a 1977 paper. "As someone who has fallen for this twice now, it's quite gut-wrenching," Barreto wrote. By 4 January 2026 they had used GPT-5.2 Pro to solve Problem 728, and this time nobody could find prior work.

Big companies stumbled too. The CMS Notes essay "After Leiden," by the mathematician Ilia Binder, recalls that months before OpenAI's big result, executives at the company had claimed on social media that its system had solved ten Erdős problems, "a claim withdrawn within days when it turned out to consist largely of rediscovering known results." Our explainer on [how Claude cracked the NIST curve seed mystery](/articles/nist-curve-seeds-claude/) covers a related question.

None of this was worthless. Finding a buried answer is real scholarship, and it cleaned up the list. But it was not the same as new mathematics.

## Phase two: results that mathematicians call real

Three things changed the picture.

First, autonomy grew. DeepMind's follow-up paper, "Towards Autonomous Mathematics Research," introduced Aletheia, a research agent built on an advanced version of Gemini Deep Think. Among its milestones, the authors list "a research paper (Feng26) generated by AI without any human intervention" on structure constants in arithmetic geometry called eigenweights. Quanta reports that in May a separate DeepMind team said its most capable agent "autonomously resolved 9 of 353 open Erdős problems at the per-problem cost of a few hundred dollars."

Second, on 20 May 2026, OpenAI announced that an internal model had found a counterexample to Erdős's unit distance conjecture from 1946, which asks how many pairs of points among a set in the plane can be exactly one unit apart. Mathematicians had broadly believed Erdős was right. The model found a construction using tools from algebraic number theory. In a companion paper, Tim Gowers wrote that "if a human had written the paper and submitted it to the Annals of Mathematics and I had been asked for a quick opinion, I would have recommended acceptance without any hesitation. No previous AI-generated proof has come close to that." Jacob Tsimerman called it "definitely an intimidating construction." Later, four mathematicians including Bloom used related techniques to disprove a version of another long-standing Erdős conjecture, the sum-product conjecture, for real numbers.

Third, in July, Levent Alpöge announced a counterexample to the Jacobian conjecture, open since 1939, in dimension three. According to CMS Notes, the question came to him from Akhil Mathew, and "the counterexample came out of a few hours of work with Anthropic's Claude Fable 5." The plane case remains open.

## What the humans still did

The most useful part of the record is what it says about the division of labour.

On the unit distance result, Binder writes: "The machine found the construction. Humans verified it, simplified it, and traced the ideas it rested on back to earlier work of Ellenberg, Venkatesh and others." The model did not identify or credit that lineage.

On the Jacobian counterexample, the machine's output looked like a miracle until Terence Tao reconstructed why it worked. "The machine produced the example; a human supplied the reason," Binder writes. He argues this "division of labour may be the shape of much that is coming."

There is also a human cost. Noga Alon, who has solved dozens of Erdős problems, told Quanta he has stopped trying: "Once AI started to solve them, there is no point anymore." The hobbyist Wouter van Doorn sees it differently: "If you want to play piano, you aren't going to hire a piano-playing machine that does it better than you."

## The real bottleneck: checking

The biggest risk is not that AI proofs are wrong. It is that nobody can tell.

Bloom told Quanta: "We're seeing a lot more of these 100- to 200-page papers that people are posting." He added: "But no human has read it, and no human is going to read it. It's a huge challenge now."

The mathematical community's answer so far is the Leiden Declaration on Artificial Intelligence and Mathematics, published on 2 June and, according to CMS Notes, endorsed within a day by the International Mathematical Union. Binder summarises its remedies as: disclose the use of AI, keep publishing in peer-reviewed journals, and require that a result be checkable without proprietary access. "A proof that only a paid model can verify is not a proof the community owns," he writes.

The technical answer is [formal verification](/articles/ai-helped-crack-30-year-old-maths-puzzle/). In proof assistants such as Lean, a computer checks every step. Binder reports that the unit distance disproof was formalised in Lean within a week of its announcement, and fully formalised within five weeks by another machine that wrote more than a million lines of Lean in three weeks. "Verification is becoming cheap," he writes. Barreto and Price used a similar tool, Harmonic's Aristotle, to certify their Problem 728 proof.

That points to an interesting future: AI that produces results, and separate machines that check them, with humans deciding what matters and why.

## The newest claim, and how to read it

On 11 December 2026 OpenAI launched GPT-6.3 Astra with a "persistent mode" that lets it work on one request for hours. The company says that, given up to 24 hours per problem, the model scored 78.5% on a set of difficult research problems "that were open when first posed," up from 67.3% at its normal maximum effort.

That is a striking number, but it is an internal evaluation. The explainer site Vibe Math Lab points out that OpenAI has not said how many problems the set holds, where they come from or how answers were checked, so "78.5% cannot be compared with any other model or checked from outside." The phrase "open when first posed" also leaves open whether some have since been solved. Given the rediscovery problem above, that matters.

## The strongest case on each side

The case that this is a turning point. Within a year, AI moved from rediscovery to results that top mathematicians describe as publishable, including counterexamples to an 80-year-old Erdős conjecture and the 87-year-old Jacobian conjecture in dimension three. Costs are falling to hundreds of dollars a problem. Formal verification is scaling at the same time, which removes the main reason to distrust machine output. If these trends continue, the pace of mathematical discovery could change.

The case for caution. Many headline "solutions" were to obscure problems, and some were rediscoveries announced as breakthroughs. The two famous results were counterexamples, which are often easier to check, and arguably to find, than general theories. Credit has been inconsistent, and the most capable systems are private. As Binder says, understanding, not just certification, is the point of mathematics, and in the Jacobian case that understanding still came from a person.

Both can be true. The evidence supports the claim that AI can now contribute genuinely new mathematical results. It does not yet support the claim that AI does mathematics on its own.

## Editor's view

This is the editor's opinion, not a statement of fact.

I think 2026 will be remembered as the year AI started doing real mathematics. Not because of any one percentage, but because people who have no reason to flatter a company, Gowers, Tsimerman, Tao and Binder among them, looked closely at the results and said they were real.

I also think the mathematicians have the right instinct about what comes next. Disclose what the machine did. Keep proofs checkable by anyone. Treat understanding as the goal. If that becomes the norm, AI will not replace mathematicians. It will give more people, like Barreto, Price and van Doorn, a way into problems that used to be closed to them, and it will give professionals more time for the questions that matter. We explain [OpenAI's 722 maths papers in one day](/articles/openai-math-manuscripts-flood/) in a separate explainer.

For a recent example of machines checking mathematical definitions, read [Anthropic releases a Lean library of quantum topology, built to check that AI-written definitions mean what they say](/articles/anthropic-releases-a-lean-library-of-quantum-topology-built-to-check-that-ai-written-definitions-mean-what-they-say/).

For a later and broader claim, see [OpenAI's proposed proof of the strong Birch and Swinnerton-Dyer conjecture and the independent checks](/articles/openai-claims-strong-birch-swinnerton-dyer-proof-independent-checks-lean/).

Mathematics is one of several fields where these tools are changing research. Our overview of [AI in scientific discovery](/articles/how-ai-is-used-in-scientific-discovery-alphafold-maths-and-materials/) also covers proteins, materials and chemistry.

---
title: "AI models found weaknesses in the math that protects the internet. What we know, and what it means"
date: 2026-12-07T00:00:00Z
author: "Ararat Ovsepian"
category: Research
section: featured
summary: "In the first week of December 2026, OpenAI and Anthropic said unreleased AI models had found weaknesses in some of the cryptography that protects the internet, and Anthropic published four AI-discovered papers on lattice cryptography with machine-checked proofs. Here is what public-key cryptography is, what was actually claimed, what independent cryptographers said, what stays secret, and why we think this is a turning point for AI as a researcher."
description: "A beginner-friendly explainer of the December 2026 AI cryptography news: what OpenAI and Anthropic disclosed, what Anthropic's lattice papers claim, what the Cryptography Incident Review Group concluded, and what post-quantum cryptography is. Includes the editor's view."
seoDescription: "OpenAI and Anthropic say AI models found weaknesses in internet cryptography, and Anthropic published AI-discovered lattice papers. What was claimed, what experts said, and what it means. Explained for beginners."
hero: /images/articles/ai-found-weaknesses-in-the-math-that-protects-the-internet-what-we-know.jpg
heroAlt: "A wartime Enigma cipher machine with rows of round letter keys and rotor windows, sitting in its open wooden case"
heroCaption: "An Enigma-K cipher machine from the Swiss Army cryptography collection. Photo by Rama (CC BY-SA 2.0 FR, via Wikimedia Commons)"
tags: ["Cryptography", "Post-quantum cryptography", "AI for science", "Mathematics", "Security", "Explainer"]
takeaways:
  - "On 5 December 2026, OpenAI and Anthropic said that while testing unreleased models, their researchers separately found weaknesses in some of the cryptography that protects the internet. They say the weaknesses are in the underlying mathematics, have always existed, do not affect NIST's post-quantum standards and are not an immediate threat to the public."
  - "Separately, on 30 November Anthropic published four papers on lattice cryptography whose results, it says, were discovered by an internal research Claude model, together with a Lean 4 formalization written by AI models and checked by machine."
  - "The independent Cryptography Incident Review Group says the main lattice attack is real but asymptotic: it needs large-scale quantum computation, and against today's standards its cost is 'galactic'. Its advice is to keep moving to post-quantum cryptography, not to pause."
  - "The two labs say they are not publishing their methods or exact discovery timelines for the private findings, so outsiders cannot check them yet. That is the main open question."
  - "Our view: this is the clearest public sign so far that AI systems can produce new results in a hard, adversarial field of mathematics, and it raises an old question in a new form: who gets to know what a machine has discovered."
sources:
  - title: "Joint statement from OpenAI and Anthropic on recent advances in cryptography"
    publisher: OpenAI
    url: https://openai.com/index/joint-statement-recent-advances-cryptography/
    date: "5 December 2026, checked 2026-12-07"
  - title: "Joint statement from Anthropic and OpenAI on recent advances in cryptography"
    publisher: Anthropic
    url: https://www.anthropic.com/news/joint-statement-cryptography
    date: "5 December 2026, checked 2026-12-07"
  - title: "Four papers on lattices: a Lean 4 formalization (README)"
    publisher: Anthropic, formal-math repository on GitHub
    url: https://github.com/anthropics/formal-math/blob/main/lattices/README.md
    date: "Published 30 November 2026, checked 2026-12-07"
  - title: "Initial Assessment of Anthropic's Findings on Lattice Cryptography"
    publisher: Cryptography Incident Review Group (CIRG)
    url: https://cirg.org/statements/1/
    date: "Checked 2026-12-07"
  - title: "In the age of AI and quantum computing, we need more cryptography, not less"
    publisher: Fortune (opinion by Shafi Goldwasser)
    url: https://fortune.com/2026/12/04/ai-quantum-computing-cryptography-goldwasser-anthropic-lattice/
    date: "4 December 2026, checked 2026-12-07"
  - title: "Post-Quantum Cryptography project"
    publisher: NIST Computer Security Resource Center
    url: https://csrc.nist.gov/projects/post-quantum-cryptography
    date: "Checked 2026-12-07"
faq:
  - q: "Did AI break the encryption on my phone or my bank?"
    a: "Nothing in the public statements says so. OpenAI and Anthropic say the weaknesses they found are not an immediate threat to the public, and the independent review of Anthropic's lattice papers says that attack falls far short of compromising the current NIST standards. The sensible step for ordinary users is the usual one: keep devices and apps updated."
  - q: "What is post-quantum cryptography?"
    a: "It is a set of newer public-key methods designed to stay secure even against future large quantum computers. NIST published its first three post-quantum standards, FIPS 203, 204 and 205, on 13 August 2024. ML-KEM and ML-DSA are built on structured lattices."
  - q: "Are the private findings the same as Anthropic's lattice papers?"
    a: "No. The joint statement says the weaknesses are unrelated to Anthropic's lattice papers. The papers are public and machine-checked. The private findings are restricted, and the labs say they are not publishing methods or exact discovery timelines."
  - q: "What does 'galactic' mean here?"
    a: "It is the review group's word for an attack whose cost is astronomically large. The group says that even a number of quantum operations as large as 2 to the power 1000 would be far below the new attack's cost for the smallest standard parameter sets."
  - q: "Why does this matter for AI?"
    a: "Because it is a public, checkable example of an AI system producing new mathematics in a field where results are tested by people actively trying to break them. Anthropic says the results were discovered by an internal research Claude model, and its Lean proofs can be rechecked by anyone with a computer and about an hour of build time."
---

In the first week of December 2026, two pieces of news landed close together. Anthropic published four mathematical papers on lattice cryptography and said an AI model discovered the results. A few days later, OpenAI and Anthropic issued a joint statement saying that unreleased models at both companies had separately found weaknesses in some of the cryptography that protects the internet.

Headlines turned this into "AI breaks encryption". The sources say something narrower and more interesting. This is a beginner's explainer: what cryptography has to do with mathematics, what each company actually claimed, what independent cryptographers said, what is still secret, and, clearly separated, the editor's view.

## Why encryption depends on hard math problems

When your browser connects to a bank, it uses public-key cryptography to agree on a secret with a server it has never met. The security rests on a math problem that is easy to set up and believed to be very hard to undo without a key. If someone finds a fast way to solve that problem, the lock is weaker than everyone thought, even though nothing about the software changed.

That is why the companies describe the weaknesses as being "in the underlying mathematics" and say they "have always existed". A mathematical shortcut is not a new bug that someone introduced. It was always there, waiting to be found.

For years the main worry has been quantum computers. NIST's post-quantum project page explains that if large-scale quantum computers are ever built, "they will be able to break many of the public-key cryptosystems currently in use." Its answer is post-quantum cryptography, new methods built on different problems. NIST published the first three standards, FIPS 203, 204 and 205, on 13 August 2024. Two of them, ML-KEM and ML-DSA, are built on mathematical objects called structured lattices.

## What Anthropic published on 30 November

Anthropic's formal-math repository holds four papers on lattice problems and a Lean 4 formalization of their results. The README is direct about authorship: "The results were discovered by an internal research Claude model. The formalization was written by AI models." You may also find our explainer on [OpenAI's 722 maths papers in one day](/articles/openai-math-manuscripts-flood/) useful.

Lean is a proof assistant, a program that checks every logical step of a proof. According to the README, 132 main theorem statements and 190 further statements are checked by a tool called Comparator, and the main build "takes a little over an hour on 12 cores". The README also lists what a reader still has to trust, including that "the statements say what the papers say", which it leaves "for the reader to judge".

The headline result is in the first paper: a quantum algorithm that solves a lattice problem called Module-LWE in quasi-polynomial time. The README adds the qualifier that matters most: "The results are asymptotic, and the algorithms are not practical for the parameter sets of ML-KEM and ML-DSA."

## What independent cryptographers said

The Cryptography Incident Review Group (CIRG) says Anthropic shared the results with several of its members on 16 November. Its initial assessment makes four points worth knowing.

- The attack needs a quantum computer. Anthropic found "no improvement in classical (non-quantum) attacks on any mainstream lattice cryptosystems", and none in quantum attacks on unstructured lattices.
- Against today's standards it is far from practical. Applied to ML-KEM and ML-DSA, the new algorithm "requires vastly more computation than the best previously known attacks", and "the scale of the new attack is galactic."
- It still matters in theory. If the standards were scaled up in a certain way, "their quantum security would increase much more slowly than previously believed."
- It may get better. The group writes: "It is reasonable to expect that the attack will be improved in the near future."

Its recommendations are practical rather than alarmed: continue the move to post-quantum cryptography, choose the highest security level each application can support, combine schemes built on different mathematics, and design systems so that one scheme can be swapped out quickly. It also asks frontier AI labs to share findings with the cryptographic community, "including what they tried, which systems resisted attack, and how much effort they devoted to each."

## What OpenAI and Anthropic said on 5 December

The joint statement is a separate matter. It says that "while testing unreleased models, researchers at OpenAI and Anthropic separately found weaknesses in some of the cryptography that protects the internet." It adds that the findings "do not affect NIST's post-quantum standards and they aren't an immediate threat to the public," and that they are "unrelated to Anthropic's recent papers on lattice cryptography."

In other words, the lattice papers are about post-quantum methods and are public. The private findings concern some of the cryptography in use today, and the statement says the newer standards "rely on different math principles that do not share the same weaknesses." We explain [how Claude cracked the NIST curve seed mystery](/articles/nist-curve-seeds-claude/) in a separate explainer.

The companies say they reported the weaknesses to the US government and consulted on "what to disclose and when". Both say they are moving their own systems to post-quantum cryptography "from several years out to the first half of 2027", and that they "are not publishing our methods or exact discovery timelines."

## Is there anything to do as an ordinary user?

Not much beyond good habits. Nothing in the statements or the CIRG assessment says that ordinary encrypted traffic is being read today. Updates are how new cryptography reaches your phone and browser, so keeping devices and apps up to date is the one sensible step.

There is one reason the timeline still matters. Shafi Goldwasser, a Turing Award winner in cryptography, writes in Fortune that "adversaries can collect encrypted information today with the intention of decrypting it in the future." For data that must stay private for decades, a weakness found years from now can still expose what was recorded this year. That is the argument for moving early.

## What we could not verify

The private findings cannot be checked from outside. The labs give no description of which systems are affected, how the weaknesses were found or how much computing they need, and they say they will not publish methods or timelines. We could not open the US government announcement that the joint statement links to, so we rely on the companies' own description of it. We have not run the Lean build ourselves. Our summary of the lattice result follows the README and the CIRG assessment, not our own reading of the proofs. Our explainer on [whether AI can do new mathematics](/articles/can-ai-do-new-mathematics-what-the-erdos-problems-record-shows/) covers a related question.

## The editor's view

What follows is my opinion as editor, not a finding of any source above.

The lattice papers are, to me, the more important half of this story. For years the debate about whether AI can do original science has been argued with benchmarks and anecdotes. Here is a result in an adversarial field, where experts are paid to find holes, that comes with machine-checked proofs anyone can rebuild, and that independent cryptographers took seriously enough to assess in a public statement. That is what a real research contribution looks like, and it fits my view that AI capability is still rising with no wall in sight.

The secrecy around the private findings raises a harder question, and I do not think it has a clean answer. Responsible disclosure is an old and good practice in security: you tell the people who can fix a hole before you tell everyone. Goldwasser draws the line I find most persuasive, between "exercising caution in the disclosure of scientific discoveries and slowing down scientific discovery itself." Holding back an attack recipe for a while is reasonable. Treating mathematics as something that can be kept inside a few labs is not, because, as she writes, "slowing legitimate research does not prevent potential adversaries from making similar discoveries independently."

The positive reading is that AI can also be the defender. The same tools that find weak assumptions can help test new ones before they are deployed. Cryptography has always earned trust by surviving attack, and an untiring attacker on our side may make the next generation of standards stronger than the last.

## Summary

- Encryption rests on math problems believed to be hard. A new shortcut weakens it without any change to the software.
- Anthropic published four AI-discovered lattice papers with Lean proofs. The main attack is quantum, asymptotic and, against current standards, "galactic" in cost.
- The independent review group advises continuing the move to post-quantum cryptography, using the highest security levels and building systems that can swap schemes.
- OpenAI and Anthropic separately say unreleased models found weaknesses in some cryptography in use today, unrelated to the lattice papers, and are keeping the details private.
- For ordinary users, keeping devices updated is the practical step. The bigger shift is that AI is now a working participant in one of the hardest fields of mathematics.

---
title: OpenAI claims a proof of a famous maths problem, and independent computers are checking it
date: 2026-12-30T06:22:40Z
author: Singularity Review
category: Research
section: news
summary: On 27 December 2026, OpenAI released manuscripts and a formal proof claiming to resolve the strong Birch and Swinnerton-Dyer conjecture, one of the Millennium Prize Problems. An independent computer check at the University of Waterloo reports that the formal proof passes its tests, with some checks completed on a separately patched copy. Confirming that the formal statements match the intended mathematics remains a task for mathematicians.
description: OpenAI released a proposed AI-generated proof of the strong Birch and Swinnerton-Dyer conjecture with a formal version in Lean. Here is what has been checked and what still needs human review.
seoDescription: OpenAI released a proposed AI-generated proof of the strong Birch and Swinnerton-Dyer conjecture with a formal version in Lean. Here is what has been checked and what still needs human review.
hero: /images/articles/openai-claims-strong-birch-swinnerton-dyer-proof-independent-checks-lean.jpg
heroAlt: "The Mathematics building at the University of Waterloo"
heroCaption: "A mathematics building at the University of Waterloo, where an independent check of the formal proof was run. Photo by Victor Vucicevich (CC BY-SA 3.0, via Wikimedia Commons)."
tags:
- OpenAI
- Mathematics
- Formal verification
- Lean
- AI for science
- Millennium Prize Problems
takeaways:
- OpenAI released eight manuscripts dated 25 December 2026, together with a Lean formalization, claiming the strong Birch and Swinnerton-Dyer conjecture.
- Michael Rubinstein of the University of Waterloo reports extensive independent checks of the formal proof, including a complete set of checks on a copy with two small patches.
- Computer checks establish that a formal proof follows logically from its assumptions. They do not by themselves settle whether the formal statements express the intended mathematical problem.
sources:
- title: 'The Birch and Swinnerton-Dyer conjecture for abelian varieties over number fields: formalization scope'
  url: https://github.com/openai/math/blob/main/lean/docs/387.md
  publisher: OpenAI (GitHub)
  date: Checked 30 December 2026
- title: OpenAI's proof of the strong Birch and Swinnerton-Dyer conjecture
  url: https://www.math.uwaterloo.ca/~mrubinst/openai_bsd/
  publisher: Michael Rubinstein, University of Waterloo
  date: Updated 30 December 2026, checked 30 December 2026
- title: An independent check of the Lean proof of the strong Birch and Swinnerton-Dyer conjecture
  url: https://mrubinst.github.io/openai-bsd-lean-check/
  publisher: Michael Rubinstein
  date: Updated 30 December 2026, checked 30 December 2026
- title: openai/math repository README
  url: https://github.com/openai/math
  publisher: OpenAI (GitHub)
  date: Checked 30 December 2026
- title: Birch and Swinnerton-Dyer Conjecture
  url: https://www.claymath.org/millennium/birch-and-swinnerton-dyer-conjecture/
  publisher: Clay Mathematics Institute
  date: Checked 30 December 2026
- title: Lean programming language
  url: https://lean-lang.org/
  publisher: Lean
  date: Checked 30 December 2026
faq:
- q: What is the Birch and Swinnerton-Dyer conjecture?
  a: It is a problem in number theory that connects the number of rational solutions associated with certain geometric objects to the behaviour of a related function. The Clay Mathematics Institute lists it as one of its Millennium Prize Problems.
- q: Has the proof been accepted by mathematicians?
  a: OpenAI has published the claim, and an independent researcher has reported successful computer checks of its formal version. Rubinstein says that reading the formal definitions to confirm they match the intended mathematical objects is a separate human task.
- q: What is Lean?
  a: Lean is an open-source programming language and proof assistant. Its small core, or kernel, checks that every step of a formal proof is valid.
- q: Why are there two sets of verification results?
  a: Some checks of the originally published version did not finish. Rubinstein repeated the checks on a separate copy containing two patches that changed six proof files and no challenge files. That separate copy completed all of the reported checks.
---

OpenAI has released a proposed proof of the strong Birch and Swinnerton-Dyer conjecture, a long-standing problem in number theory. The release, on 27 December 2026, included eight mathematical manuscripts and a formal version that a computer can check. An independent researcher has since reported that the formal version passed extensive checks. Whether the mathematical community accepts the result also depends on human review, which is still separate from those tests.

The episode raises a question that goes beyond this one problem: when an AI system produces an argument too large for any single person to read easily, what should count as knowing that the argument is correct? It also connects to our explanation of [how large language models are trained](/articles/how-large-language-models-are-trained/), because the same general kind of system is now being applied to research mathematics.

## The problem in plain language

Mathematicians have long studied equations and asked which numbers solve them. The Clay Mathematics Institute introduces the Birch and Swinnerton-Dyer conjecture through equations such as x² + y² = z², whose whole-number solutions have been known since ancient Greece. More complicated equations are much harder.

The conjecture concerns objects called elliptic curves and their broader generalisations, abelian varieties. Clay explains that it relates the number of rational-number solutions on such an object to the behaviour of an associated function near a particular point. Rational numbers are fractions of whole numbers.

In a simplified form, the conjecture says that if this associated function equals zero at that point, there are infinitely many rational solutions, and if it does not, there are only finitely many. The "strong" form goes further, specifying a precise formula for more detailed information about those solutions. The Clay Mathematics Institute includes the problem among its Millennium Prize Problems.

## What OpenAI released

According to Michael Rubinstein, a mathematician at the University of Waterloo, OpenAI released the eight manuscripts, dated 25 December 2026, at 07:10 UTC on 27 December. That is 14:10 on 27 December in Bangkok. They were published in OpenAI's public mathematics repository together with a formalization in Lean, a programming language used to write proofs that computers can verify.

OpenAI's documentation for this group of papers states the main claim broadly: for every abelian variety over a number field, the associated function behaves in the way the conjecture predicts, and the leading term in its expansion is given by the Birch and Swinnerton-Dyer formula. The same collection includes several related results.

| Part of the release | What is described |
| --- | --- |
| Eight manuscripts | Written mathematical arguments, dated 25 December 2026 |
| Lean formalization | A machine-checkable version of the main results |
| Eleven challenge statements | Formal statements against which the submitted proofs are compared |
| Related results | Including a version of the Riemann hypothesis for elliptic curves over the rational numbers |

The last item should not be confused with the classical Riemann hypothesis, which concerns a different function. OpenAI's documents describe a result about elliptic curves.

The documentation also records some limits. For one related result on Artin twists, it says the formal statement gives only part of the formula. For another, concerning Kato's formula, it says identifying the formal objects with Kato's original ones relies on comparison results outside Lean.

## The wider collection these papers belong to

OpenAI's repository describes its contents as manuscripts and supporting proof material produced by an unnamed internal model. The company says it expanded testing on open research problems after its models' performance on existing mathematical evaluations levelled off.

The repository's README says most results were produced using the same procedure, in which the model was given approximately 4,000 problems. It describes the manuscripts as raw research data rather than polished academic papers. It also warns that not all results have Lean formalizations and that some unformalized results could have issues.

That distinction matters here. The Birch and Swinnerton-Dyer release is among the results that came with a formal proof. Earlier releases from the same collection are covered in our report on [OpenAI's large release of mathematics manuscripts](/articles/openai-math-manuscripts-flood/).

## What the independent check found

Rubinstein ran an independent check on computing servers of the University of Waterloo's mathematics faculty. His detailed verification page says the formal proof depends on 18,108 files containing 3,580,522 lines, built only on Lean and its standard mathematics library, Mathlib.

He checked the work in several ways. These included compiling the whole project, listing the basic assumptions each theorem depends on, replaying the modules through Lean's kernel and running separately written proof checkers. Another tool, called Comparator, checks whether the submitted proofs correspond to the stated challenge statements.

| Version checked | Reported result as of 30 December 2026, 04:00 UTC |
| --- | --- |
| Originally published version | All 18,108 modules compiled; all eleven theorems used only standard assumptions; some additional checks did not finish |
| Separate copy with two patches | All 18,108 modules replayed successfully; eleven challenge comparisons and the other reported checker runs passed |

The unfinished checks on the original version are important to describe accurately. Rubinstein reports zero rejections. Some runs stopped because of resource limits, such as memory. The separate copy used two patches that changed six proof files, adding 31 lines and removing 12. Rubinstein says those patches changed none of the challenge files, meaning the statements being proved remained the same.

Lean's official website explains that its minimal trusted kernel checks mathematical proofs, and that code containing errors does not compile. Using several independently written checkers reduces the chance that a bug in one checker would allow an incorrect proof to pass.

## What a computer check cannot decide

A formal checker answers a precise question: does this proof establish this formally written statement using only the permitted assumptions? It does not answer a different question: does the formally written statement correctly express the problem mathematicians meant?

Rubinstein makes this distinction on his page. He writes that reading the definitions in the challenge files to confirm they match the intended mathematical objects is a separate human task. His detailed page records preliminary audits of the statements, including AI-assisted audits, and lists caveats. For the auxiliary result related to Kato's formula, it says confidence is lower and a specialist human audit is still needed.

This issue has appeared in other work on formal mathematics. We previously covered [Anthropic's Lean library for checking AI-written mathematical definitions](/articles/anthropic-releases-a-lean-library-of-quantum-topology-built-to-check-that-ai-written-definitions-mean-what-they-say/), which addressed the same gap between a formal statement and its intended meaning.

There is also a question of understanding. A proof may be logically valid while offering mathematicians little insight into why the result is true. The written manuscripts, rather than only the Lean code, are likely to be where researchers look for ideas they can reuse. OpenAI itself says it defers to the mathematical community on matters of credit, precedence and concurrent work.

## How this differs from earlier AI mathematics

Many earlier demonstrations of AI in mathematics involved solving competition problems or contributing to smaller open questions. Our earlier article on [whether AI can do new mathematics](/articles/can-ai-do-new-mathematics-what-the-erdos-problems-record-shows/) examined that record.

A claim about a Millennium Prize Problem is different in scale and attention. It also shows a possible model for publishing AI research: release the written argument together with a formal proof, and let outside researchers run their own checks on public files.

Still, publication and verification are not the same as the awarding of a prize or the gradual absorption of a result into a field. The Clay page describes the problem itself; none of the sources opened for this article indicates that the institute has made a decision about this claim.

## Where things stand now

| Question | Status based on the opened sources |
| --- | --- |
| Has OpenAI published the claim? | Yes, with manuscripts and Lean code released on 27 December 2026 |
| Has an independent computer check been run? | Yes, by Michael Rubinstein, with the results described above |
| Have human specialists confirmed every definition? | Not fully; the verification page calls for further specialist review of some parts |

The most accurate summary is that OpenAI has made an extraordinary claim and supplied an unusually checkable form of evidence for it. Independent computing has strengthened confidence in the formal logic. The remaining task belongs to mathematicians, who must decide whether the formal statements capture the conjecture and what the proof teaches us.

We checked these sources on 30 December 2026. Verification pages can change as further checks are completed.

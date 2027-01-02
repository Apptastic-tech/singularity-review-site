---
title: MIT used AI to arrange tiny defects in simulated superconductors, raising current up to 15-fold
date: 2027-01-02T05:58:43Z
author: Singularity Review
category: Science
section: news
summary: An MIT team trained a reinforcement learning system to place microscopic defects in simulated superconducting films. The gains depend on the comparison, and the designs have yet to be tested in the lab.
description: An MIT team trained a reinforcement learning system to place microscopic defects in simulated superconducting films. The gains depend on the comparison, and the designs have yet to be tested in the lab.
seoDescription: An MIT team trained a reinforcement learning system to place microscopic defects in simulated superconducting films. The gains depend on the comparison, and the designs have yet to be tested in the lab.
hero: /images/articles/mit-ai-designed-defects-in-simulated-superconductors-to-carry-more-current.jpg
heroAlt: A technician in green protective clothing inside the metallic chamber of a fusion tokamak
heroCaption: Inside the chamber of a fusion tokamak. Photo by Rswilcox (CC BY-SA 4.0, via Wikimedia Commons).
tags:
- AI research
- Scientific discovery
- Reinforcement learning
- Materials science
- Fusion
takeaways:
- MIT announced on 31 December 2026 that its AI method found defect arrangements that improve the current carried by simulated superconducting films.
- The 15-fold figure compares the result with random or poorly performing starting arrangements; compared with a defect-free film, the gain was nearly 50%.
- The results come from simplified two-dimensional simulations, and the researchers want to test the designs experimentally.
sources:
- title: AI-powered approach could unlock more powerful magnets for fusion energy
  url: https://news.mit.edu/2026/ai-powered-approach-could-unlock-more-powerful-magnets-fusion-energy-1231
  publisher: MIT News
  date: Published 31 December 2026
- title: Reinforcement learning-guided optimization of critical current in high-temperature superconductors
  url: https://arxiv.org/abs/2510.22424
  publisher: arXiv
  date: Submitted 25 October 2025
- title: Reinforcement learning-guided optimization of critical current in high-temperature superconductors (full text)
  url: https://arxiv.org/html/2510.22424v1
  publisher: arXiv
  date: Version 1, 25 October 2025
- title: DOE Explains...Superconductivity
  url: https://www.energy.gov/science/doe-explainssuperconductivity
  publisher: US Department of Energy
  date: Updated 11 March 2026
- title: DOE Explains...Fusion Reactions
  url: https://www.energy.gov/science/doe-explainsnuclear-fusion-reactions
  publisher: US Department of Energy
  date: Updated 1 June 2026
faq:
- q: Did MIT build a new fusion magnet with AI?
  a: No. The reported results are computer simulations of thin superconducting films. MIT says the researchers would like to run experiments on the newly designed materials.
- q: Why does the same study report both 15-fold and nearly 50% improvements?
  a: The two numbers use different starting points. The optimized design carried up to 15 times as much current as some random defect arrangements, and nearly 50% more than a film with no defects.
- q: Is this the same kind of AI as a chatbot?
  a: The system uses reinforcement learning, in which a program learns from feedback on its actions. It was built for a specific materials problem and was rewarded according to the current a simulated film could carry.
---

MIT announced on 31 December 2026 that its researchers had used artificial intelligence to design patterns of microscopic defects in superconducting materials. In simulations, the designs allowed thin films to carry up to 15 times as much current as films with randomly placed defects. The work, published in the journal Newton, is aimed partly at the powerful magnets used in smaller fusion reactor designs.

This kind of specialized system differs from the chatbots described in our guide to [how large language models are trained](/articles/how-large-language-models-are-trained/), although both rely on learning from large numbers of examples. The headline number needs some context. Compared with a film containing no defects at all, the improvement was nearly 50%. Both figures describe the same simulations, and neither has yet been confirmed in a physical magnet. The differences between them help explain both what the AI achieved and what remains uncertain.

## Why fusion needs stronger magnets

Fusion is the process that powers the Sun: two light atomic nuclei merge into a heavier one, releasing energy, as the US Department of Energy explains. Many proposed fusion power plants would use an extremely hot gas of charged particles called plasma. Powerful magnetic fields can keep that plasma away from the walls of the machine.

MIT says fusion power research long required stadium-sized structures. Better superconducting magnets, which confine the plasma, reduce the cost and size of reactor designs. No complete fusion power plant has been built yet, but tests have shown that these magnets meet the strength requirements for smaller reactors.

The Department of Energy describes superconductivity as the ability of certain materials to conduct direct electric current without energy loss when cooled below a critical temperature. Wound into coils, superconducting wires make very powerful magnets, including those in magnetic resonance imaging machines and particle accelerators. There is a limit, though. Above a critical current, the material stops superconducting.

So-called high-temperature superconductors, first discovered in 1986, still need cooling but work at warmer temperatures than earlier superconducting metals. The amount of current that can pass through a given area of such a material is called current density. Mouyang Cheng, a co-lead author of the MIT study, told MIT News that higher current density produces a stronger magnetic field.

## Imperfections can help

Nearly every material contains tiny defects left by manufacturing or use. In superconductors, some defects are useful. Magnetic fields can penetrate these materials in small bundles called vortices. When those vortices move, energy is dissipated and the current the material can carry is limited. Defects can pin the vortices in place.

The right amount and arrangement are hard to find. Cheng explained that defects can raise the critical current or can be harmful, depending on what kind they are and how many there are. Researchers have spent decades running experiments to explore the possibilities.

Mingda Li, an MIT associate professor of nuclear science and engineering, said the number of possible defect arrangements is astronomically large. Even increasing testing a hundredfold, he said, would cover only a tiny fraction of them. "Each experiment is like a drop in the ocean," he told MIT News.

## How the AI searched

## A preprint that became a journal paper

The research was first posted to arXiv on 25 October 2025. The journal publication and MIT's announcement came more than a year later, on 31 December 2026. The preprint lists Mouyang Cheng as the submitting author along with five colleagues. MIT News names Cheng and Qiwei Wan as co-lead authors.

## From physics model to learning problem

The team combined an established physics simulation, called time-dependent Ginzburg-Landau modelling, with reinforcement learning. In reinforcement learning, a program takes actions and receives feedback that tells it whether those actions helped. Our explainer on [what reinforcement learning is](/articles/what-is-reinforcement-learning-and-how-is-it-used-to-train-language-models/) describes the same basic idea as used in language models.

Here, each action moved a defect, added one or removed one. The simulation then calculated how much current the resulting film could carry, and that value became the reward. Cheng compared the process to self-learning models that play chess and update their decisions to improve their results.

The preprint version of the paper, first posted to arXiv in October 2025, gives more detail about the setup. The simulated sample was a small two-dimensional sheet. Defects were represented as tiny circular inclusions of ordinary metal. The learning algorithm was proximal policy optimization, a widely used method in which one part of the system chooses actions and another estimates how good the current state is.

| Component | Role in the study |
| --- | --- |
| Physics simulation | Calculates the current a given arrangement of defects can carry |
| Reinforcement learning agent | Moves, adds or removes defects to improve that current |
| Prediction model | Learns to estimate simulation results and speeds up training |

That third component matters because detailed simulations take time. MIT says the researchers trained a separate machine learning model to predict simulation outcomes, which dramatically accelerated training. Over a few hundred rounds, the system identified the densities and spatial patterns of defects that worked best.

## Reading the three headline figures

The MIT announcement and the preprint report several results, each with a different reference point.

| Reported result | What it is compared with |
| --- | --- |
| Up to 15-fold increase | Randomly initialized defect arrangements |
| Nearly 50% increase | A film with no defects |
| About 60% of the theoretical maximum | The depairing limit, beyond which superconductivity is lost |

The preprint explains the largest figure. A randomly initialized arrangement could carry as little as about 4% of the theoretical maximum current. Starting from such a poor arrangement, an improvement to nearly 60% is roughly a 15-fold gain. The 50% figure is a comparison with a clean film, which already performs much better than those poor random arrangements.

Li said that in practice, moving vortices often limit the critical current to around 10% of the theoretical maximum. He described the simulated result as surprising: "Somehow, the AI figured out you can maintain superconductivity at 60 percent of the theoretical maximum." That observation goes against the intuition that a better material must be a purer one. In this case, a carefully arranged set of flaws produced the best performance.

## What the simulations leave out

The authors list several limitations in the preprint. All the simulated defects were circular inclusions of uniform type, whereas real superconductors contain a variety of defects, including dislocations, boundaries between crystal grains and voids. The model was also two-dimensional. That choice made calculations more stable and efficient, but it ignored three-dimensional effects, such as the bending of magnetic vortices through the thickness of a material.

The preprint adds that the improvement may look moderate beside some experimental enhancements in other studies, and that its idealized model excludes many factors present in real experiments. It also cautions that choices such as the applied magnetic field can cause differences between simulations and measurements.

MIT says the researchers would like to run experiments on their newly designed materials. They also see a possibility that manufacturers could one day introduce such defects while producing superconducting magnets. Other potential uses include particle accelerators, medical imaging machines and quantum devices.

There is a further challenge inside an actual fusion reactor. Li said materials there are exposed to ten times more radiation than in nuclear fission reactors, and in some cases no known material meets those conditions over a long period. Radiation can itself change a material's defects, which is one reason a design that works in a simulation still needs physical testing.

## Where this fits in AI for science

This system is narrower than the general-purpose AI assistants most people encounter. It had a single numerical target, a defined set of moves and a simulator that could score every attempt. Li told MIT News that as long as there is a well-defined target like current density, reinforcement learning can explore large design spaces. He called the approach a form of inverse design: starting from the performance wanted and searching for the structure that produces it.

That is similar in spirit to other scientific uses of AI, where a model searches a space too large for exhaustive experiments and then hands candidates to researchers. Our article on [pretraining, fine-tuning and post-training](/articles/pretraining-fine-tuning-and-post-training-explained/) explains how reinforcement learning fits into modern AI systems.

The study also shows a division of labour that is common in these projects. The AI proposes designs, an existing scientific model evaluates them, and laboratory experiments remain the final test. Li's laboratory has previously collaborated with Commonwealth Fusion Systems, a fusion company spun out of MIT. The work was supported in part by the US Department of Energy, the National Science Foundation and the MIT Energy Initiative.

Li summarized the limits for MIT News: "Computation can never replace experiments, but it can really help." For now, the result is a detailed computational prediction. Whether the same defect patterns improve real superconducting wire will depend on manufacturing and measuring them.

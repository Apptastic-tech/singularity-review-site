---
title: 'How AI is used in scientific discovery: AlphaFold, maths, materials and medicines'
date: 2027-01-02T05:58:43Z
author: Singularity Review
category: Science
section: featured
summary: From predicting protein structures to proposing new materials, mathematical solutions and laboratory experiments, AI plays several distinct roles in science.
description: From predicting protein structures to proposing new materials, mathematical solutions and laboratory experiments, AI plays several distinct roles in science.
seoDescription: From predicting protein structures to proposing new materials, mathematical solutions and laboratory experiments, AI plays several distinct roles in science.
hero: /images/articles/how-ai-is-used-in-scientific-discovery-alphafold-maths-and-materials.jpg
heroAlt: A biochemist in a white coat working at a laboratory bench with samples and equipment
heroCaption: Biochemist working in a laboratory. Photo by Делфина (CC BY-SA 4.0, via Wikimedia Commons).
tags:
- AI explained
- Scientific discovery
- AlphaFold
- Materials science
- Mathematics
takeaways:
- AI systems help scientists predict structures, screen huge numbers of candidates, search for mathematical solutions and run laboratory experiments.
- AlphaFold made predicted protein structures widely available, and later versions extended the approach to interactions between molecules.
- Many successful systems pair a model that proposes ideas with a separate method that checks them.
- A computational prediction is often the start of scientific work, because experiments and further testing are still needed.
sources:
- title: 'Press release: The Nobel Prize in Chemistry 2024'
  url: https://www.nobelprize.org/prizes/chemistry/2024/press-release/
  publisher: Nobel Prize Outreach
  date: Published 9 October 2024
- title: AlphaFold
  url: https://deepmind.google/science/alphafold/
  publisher: Google DeepMind
  date: Checked 2 January 2027
- title: Millions of new materials discovered with deep learning
  url: https://deepmind.google/discover/blog/millions-of-new-materials-discovered-with-deep-learning/
  publisher: Google DeepMind
  date: Published 29 November 2023
- title: 'FunSearch: Making new discoveries in mathematical sciences using Large Language Models'
  url: https://deepmind.google/discover/blog/funsearch-making-new-discoveries-in-mathematical-sciences-using-large-language-models/
  publisher: Google DeepMind
  date: Published 14 December 2023
- title: Autonomous chemical research with large language models
  url: https://www.nature.com/articles/s41586-023-06792-0
  publisher: Nature
  date: Published 2023
- title: AI-powered approach could unlock more powerful magnets for fusion energy
  url: https://news.mit.edu/2026/ai-powered-approach-could-unlock-more-powerful-magnets-fusion-energy-1231
  publisher: MIT News
  date: Published 31 December 2026
faq:
- q: What did AlphaFold discover?
  a: AlphaFold predicts the three-dimensional structures of proteins from their amino acid sequences. Google DeepMind released predictions for more than 200 million proteins, nearly all catalogued proteins known to science at the time.
- q: Does AI make scientific discoveries on its own?
  a: Usually it performs part of the process. People define problems, build or choose tools, and check results. Some systems, such as Coscientist, have carried out laboratory experiments with a considerable degree of autonomy.
- q: How is AI used in drug discovery?
  a: One use is predicting the structures of proteins and how molecules interact with them. AlphaFold 3, developed by Google DeepMind and Isomorphic Labs, predicts interactions between proteins and other molecules. A predicted interaction still needs laboratory and, for medicines, clinical testing.
- q: Why do scientific AI systems use separate evaluators?
  a: Generative models can produce plausible but incorrect ideas. Systems such as FunSearch test each proposed solution automatically, which filters out incorrect or poor results.
---

Determining the shape of a single protein used to take months or years of laboratory work. Google DeepMind says that figuring out just one could take several years and hundreds of thousands of dollars, while its AlphaFold system can predict a structure in minutes. That change is one of the clearest examples of how artificial intelligence has entered scientific research.

AI is now used across biology, chemistry, materials science and mathematics, but it does not do the same job in every field. Some systems predict properties from existing data. Others generate candidate solutions, and some control laboratory equipment. Looking at several well-documented examples shows both the range of these uses and the checks that turn a computer output into scientific knowledge. For background on the underlying technology, see our guide to [how large language models are trained](/articles/how-large-language-models-are-trained/).

## Predicting the shapes of proteins

Proteins are long chains of amino acids that fold into three-dimensional structures. The shape largely determines what a protein does. The Royal Swedish Academy of Sciences, announcing the 2024 Nobel Prize in Chemistry, noted that researchers had tried since the 1970s to predict these structures from amino acid sequences.

In 2020, Demis Hassabis and John Jumper presented AlphaFold2. They shared half of that Nobel Prize for protein structure prediction; the other half went to David Baker for computational protein design. According to Google DeepMind, AlphaFold2 won the CASP14 evaluation by a wide margin and reached accuracy comparable to experimental methods.

DeepMind released the code and, with the European Bioinformatics Institute, created a free database. In July 2022 the database expanded to more than 200 million predicted structures. The Nobel announcement said AlphaFold2 had been used by more than two million people from 190 countries, with applications including understanding antibiotic resistance and studying enzymes that can break down plastic. DeepMind's timeline says that by November 2025 the system was being used by over three million researchers.

| Year | AlphaFold milestone |
| --- | --- |
| 2018 | First AlphaFold places first at the CASP13 structure prediction contest |
| 2020 | AlphaFold2 is recognised as a solution to the protein folding problem at CASP14 |
| 2022 | Database expands to more than 200 million predicted structures |
| 2024 | AlphaFold 3 extends predictions to interactions between molecules; Nobel Prize follows |

## From protein structures to drug research

Medicines often work by interacting with proteins in the body. Knowing the shape of a target protein can therefore help researchers study a disease and search for molecules that might affect it. A prediction, however, is not itself a medicine.

In May 2024, Google DeepMind and Isomorphic Labs introduced AlphaFold 3, which predicts structures and interactions involving proteins and other molecules. DeepMind's AlphaFold page includes an account from a biochemist, Professor Matthew Higgins, describing how AlphaFold helped move a project from basic research into preclinical and clinical development. The company's page also says that more than 30% of papers citing AlphaFold relate to the study of disease.

The Nobel committee also recognised a related, inverse task in David Baker's work: designing entirely new proteins. His research group has produced proteins that can be used as pharmaceuticals, vaccines, nanomaterials and tiny sensors. Prediction asks what shape a given sequence will adopt, whereas design asks which sequence could produce a desired shape or function.

The distinction between a useful prediction and a proven treatment remains important. A candidate drug still has to be tested in experiments and, eventually, in people. Our report on a [drug discovery benchmark](/articles/openai-medchembench-drug-discovery-benchmark/) looks at how researchers measure AI performance on related tasks, and our article on [AlphaFold Kinome](/articles/alphafold-kinome-maps-the-switches-inside-our-cells/) describes a more recent extension into cellular signalling.

## Screening vast numbers of materials

Materials science has a similar search problem. Computer chips, batteries and solar panels depend on inorganic crystals, and a useful crystal generally needs to be stable rather than decomposing into other substances.

In November 2023, Google DeepMind introduced Graph Networks for Materials Exploration, or GNoME. It represents materials as graphs, which can be thought of as connections between atoms. DeepMind reported that GNoME predicted 2.2 million new crystal structures, of which 380,000 were among the most stable and therefore promising candidates for experiments.

GNoME was trained through a repeating cycle called active learning. The model predicted new structures, established physics calculations tested those predictions, and the results were fed back into training. DeepMind said external researchers had independently created 736 of the predicted structures in concurrent work.

DeepMind listed possible applications for some of these candidates, including 52,000 new layered compounds similar to graphene and 528 potential lithium-ion conductors that could help improve rechargeable batteries. These were described as possibilities, which is a weaker claim than demonstrating a working device.

That comparison is instructive. Millions of computational candidates were produced, while the number reported as experimentally created at the time was in the hundreds. The value of the system was in narrowing a search, not in replacing the laboratory.

## Searching for mathematical solutions with a checker

Large language models generate fluent text, but they can also produce incorrect statements. In mathematics, a plausible answer that is wrong has little value. Google DeepMind addressed this with FunSearch, announced in December 2023.

FunSearch paired a language model with an automated evaluator. The language model wrote suggested solutions as computer programs. The evaluator ran those programs and scored them. The best programs were kept, and the language model built on them in later rounds.

DeepMind applied FunSearch to the cap set problem, which asks for the largest collection of points in a high-dimensional grid such that no three lie on a straight line. The number of possibilities grows too quickly for brute-force search. In some settings, FunSearch found the largest cap sets known at the time. DeepMind also used it to find more effective algorithms for bin packing, the problem of fitting items into containers efficiently.

Because FunSearch produced programs, researchers could inspect how a solution was constructed. Whether AI systems can contribute to mathematics more generally is discussed in our article on [AI and the Erdős problems](/articles/can-ai-do-new-mathematics-what-the-erdos-problems-record-shows/).

## Connecting language models to laboratories

Another approach gives a general-purpose model access to tools. In a 2023 paper in Nature, researchers described Coscientist, a system driven by GPT-4. It could search the internet and technical documentation, run code and use laboratory automation to design, plan and perform experiments.

The authors reported six diverse tasks, including successful optimization of a type of chemical reaction called palladium-catalysed cross-coupling. They described the system's capabilities as semi-autonomous or autonomous experimental design and execution. This is different from a specialized model such as AlphaFold: the language model acts as a coordinator among several tools.

| System | Main role of AI | How results were checked |
| --- | --- | --- |
| AlphaFold2 | Predict protein structures | Comparison with known structures in evaluation contests |
| GNoME | Predict stable new materials | Physics calculations and some laboratory synthesis |
| FunSearch | Write programs as candidate solutions | Automated scoring of each program |
| Coscientist | Plan and run chemical experiments | Results of the experiments themselves |

## A recent example from fusion research

On 31 December 2026, MIT reported that researchers had used reinforcement learning to arrange microscopic defects in simulated superconducting films, a material relevant to fusion magnets. A physics simulation scored each arrangement, and the AI learned which changes allowed more current to flow.

The optimized designs carried nearly 50% more current than a defect-free film in the simulations. The researchers said they wanted to run experiments to test the designs. Our [news report on the MIT study](/articles/mit-ai-designed-defects-in-simulated-superconductors-to-carry-more-current/) explains the results in more detail.

## The role of shared data

Another common feature is the release of results for other researchers. DeepMind published AlphaFold's code and made its structure database freely available, and it also released GNoME's predictions and contributed stable candidates to the Materials Project. Shared results allow scientists outside the original team to test predictions, combine them with their own data or use them to decide which experiments to perform.

## What these systems have in common

Across these examples, the most successful applications tend to have a clear target and a way to evaluate progress. Protein structures could be compared with experimentally determined ones. Materials could be checked with physics calculations. Mathematical programs could be run and scored.

The pattern also reveals limits. Where a reliable check is slow, expensive or unavailable, AI outputs are harder to trust. A large collection of predictions can contain errors, and the number of candidates says little by itself about how many will prove useful. Specialized systems also depend on earlier scientific work, such as databases of experimentally determined protein or crystal structures used for training and evaluation.

AI has therefore changed the pace and scale of parts of research, especially the generation and screening of possibilities. It has also made it possible for smaller research groups to begin with predictions that once required substantial computing or experimental resources, because many of these predictions are publicly available. Choosing which questions matter, interpreting surprising results and confirming them against the physical world remain central to the scientific process. These examples were checked against their sources on 2 January 2027.

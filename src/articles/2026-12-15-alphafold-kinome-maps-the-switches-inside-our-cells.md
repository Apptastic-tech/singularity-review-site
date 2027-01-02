---
title: "AlphaFold Kinome: Google DeepMind's AI predicts which switch flips which protein inside our cells, and why biologists should read the fine print"
date: 2026-12-15T00:00:00Z
author: Singularity Review
category: Research
section: featured
summary: "On 10 December 2026 Google DeepMind and EMBL-EBI released more than 150 million AlphaFold Kinome predictions across humans and five model organisms, suggesting which kinase enzyme tags which site on which protein. For more than 95% of known phosphorylation sites, no kinase is known. The model beats peptide screens on DeepMind's benchmarks and found new targets confirmed in living yeast, but its authors are clear that it generates hypotheses rather than replacing experiments."
description: "AlphaFold Kinome, released by Google DeepMind and EMBL-EBI on 10 December 2026, predicts kinase signalling from 3D structure across six species. What kinases are, how the model works, its benchmark results against 372 human kinases and in fission yeast, the live-cell test with Paul Nurse's lab, and the limitations its own paper lists."
seoDescription: "AlphaFold Kinome predicts which kinase controls which protein site across six species. What DeepMind's 10 December 2026 release shows, how it was tested, and its limits."
hero: /images/articles/alphafold-kinome-maps-the-switches-inside-our-cells.jpg
heroAlt: "A rack of multichannel laboratory pipettes standing next to a red waste container on a lab bench"
heroCaption: "Pipettes on a laboratory bench. AlphaFold Kinome is designed to shorten the list of experiments biologists need to run, not to replace them. Photo by Jeskra1 (CC BY-SA 4.0, via Wikimedia Commons), cropped"
tags: ["Google DeepMind", "AlphaFold", "Biology", "AI for science", "Proteins", "Research"]
takeaways:
  - "Google DeepMind and EMBL-EBI released more than 150 million AlphaFold Kinome predictions on 10 December 2026, covering humans, mouse, fruit fly, nematode worm, budding yeast and fission yeast, free for non-commercial research."
  - "Kinases switch proteins on and off by attaching phosphate tags. EMBL-EBI says more than 95% of observed serine and threonine phosphosites across humans and model organisms have no known upstream kinase."
  - "Tested against all 372 active human serine and threonine kinases, a known kinase typically appears in the model's top 12 predictions, compared with the top 33 for wet-lab peptide screens."
  - "Trained only on human and mouse data, the model placed the true kinase at a median rank of 4 among 109 fission yeast kinases, and new targets of the yeast kinase Ark1 were confirmed in living cells with Paul Nurse's lab at the Francis Crick Institute."
  - "The paper says the model predicts biochemical compatibility, which is necessary but not sufficient for phosphorylation in a living cell, and that its main role is to generate hypotheses and narrow experimental search rather than replace experiment."
sources:
  - title: "AlphaFold Kinome: mapping the internal wiring of the cell"
    publisher: "Google DeepMind"
    url: https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/
    date: "10 December 2026, checked 2026-12-15"
  - title: "Structure-based prediction of kinase signalling across evolution (Basu, Zielinski, Assael, Curran et al.)"
    publisher: "Google DeepMind and the Francis Crick Institute"
    url: https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/Structure-based%20prediction%20of%20kinase%20signalling%20across%20evolution.pdf
    date: "December 2026, checked 2026-12-15"
  - title: "AlphaFold Database to integrate kinase data"
    publisher: "EMBL"
    url: https://www.embl.org/news/science-technology/alphafold-database-to-integrate-kinase-data/
    date: "10 December 2026, checked 2026-12-15"
  - title: "An atlas of substrate specificities for the human serine/threonine kinome"
    publisher: "Nature (Johnson et al.)"
    url: https://www.nature.com/articles/s41586-022-05575-3
    date: "2023, checked 2026-12-15"
  - title: "Accurate structure prediction of biomolecular interactions with AlphaFold 3"
    publisher: "Nature (Abramson et al.)"
    url: https://www.nature.com/articles/s41586-024-07487-w
    date: "2024, checked 2026-12-15"
faq:
  - q: "What is a kinase?"
    a: "A kinase is an enzyme that attaches a phosphate group to a specific site on a target protein, switching it on or off. EMBL-EBI describes kinases as molecular switches that let cells make vital decisions, and notes that when these switches get stuck they can cause disease."
  - q: "What does AlphaFold Kinome predict?"
    a: "For each phosphorylation site on a protein, it ranks the candidate kinases from most to least likely to tag that site, with confidence scores. It is built on AlphaFold 3 and models the kinase, the full-length target protein and chemical cofactors together in 3D."
  - q: "How accurate is it?"
    a: "On DeepMind's benchmark of unseen human sites, a known kinase typically appears in the top 12 of the model's ranking out of 372 serine and threonine kinases, compared with the top 33 for wet-lab peptide screens. In the highest trust tier, the median rank is 5. In fission yeast, with no yeast training data, the median rank was 4 of 109 kinases."
  - q: "Does it replace lab experiments?"
    a: "No. The paper says the model's primary role across full kinomes is to generate hypotheses and narrow experimental search rather than replace experiment, and that predicted compatibility is necessary but not sufficient for phosphorylation inside a living cell."
  - q: "What can it not do yet?"
    a: "The paper lists several limits: it covers only serine and threonine kinases, not tyrosine kinases; it is harder for highly divergent kinases; it does not model regulatory partners such as cyclins; and context data used to narrow predictions is biased toward well-studied kinases."
---

Every cell is constantly making decisions: whether to grow, divide, repair damaged DNA or die. Many of those decisions travel through a network of molecular switches. Enzymes called kinases attach small chemical tags to other proteins, turning them on or off and passing signals along.

Scientists can now detect hundreds of thousands of these tags. But for the vast majority, they do not know which kinase put the tag there. EMBL's European Bioinformatics Institute (EMBL-EBI) puts it starkly: more than 95% of observed serine and threonine phosphorylation sites across humans and model organisms "lack a known upstream kinase."

On 10 December 2026, Google DeepMind and EMBL-EBI released a tool aimed at that gap. AlphaFold Kinome, built on AlphaFold 3, predicts which kinase is likely to tag which site. More than 150 million predictions across six species are now in the AlphaFold Database. It is a significant step, and it is also a good case study in how to read AI-for-science claims carefully.

## The switches and the missing wiring

EMBL-EBI explains the basics. Kinases "tag proteins with chemical groups called phosphate groups, turning them 'on' or 'off' so that the cell can make vital decisions." The process is called phosphorylation, and the tagged location is the phosphosite.

There are three main types of phosphosites in humans: serine, threonine and tyrosine. According to EMBL-EBI, serine and threonine "account for 98-99% of all phosphorylation events in human cells." AlphaFold Kinome covers those two.

The scale of the unknown is the motivation. DeepMind says that "for more than 95% of known protein phosphate sites across species, scientists still do not know which kinase flips the switch." Without that wiring diagram, it argues, researchers cannot trace how cells coordinate decisions or understand how faulty signalling drives diseases like cancer.

## How scientists have tried to fill the gap

Confirming which kinase modifies a given protein normally requires a complex wet-lab assay. A faster, approximate route is to test kinases against short protein fragments, called peptides, and infer their preferences.

The best-known example is a 2023 Nature paper by Johnson and colleagues, which used synthetic peptide libraries to profile the substrate preferences of 303 human serine and threonine kinases, more than 84% of those predicted to be active. That atlas made kinome-wide prediction possible.

But peptide screening has limits, which the AlphaFold Kinome paper sets out. Scoring methods built on peptide screens assume each position in a short motif acts independently, cannot score kinases that have not been profiled experimentally, and lack reliability scores. DeepMind adds that peptides do not "fully capture how full-length proteins fold and meet in 3D space."

## What AlphaFold Kinome does differently

AlphaFold 3, published in Nature in 2024, can predict the joint structure of complexes including proteins, nucleic acids, small molecules and ions. AlphaFold Kinome builds on that. According to DeepMind, it models "the kinase, full-length target protein, and essential chemical cofactors together in 3D space." EMBL-EBI specifies the cofactors as magnesium ions and ADP. You may also find our explainer on [the AI-designed antivenom proteins](/articles/ai-designed-scorpion-binders/) useful.

Because it looks at the whole interacting unit, DeepMind says the model "can capture physical effects that peptide screening misses, including distant docking interactions between the kinase and protein substrate."

For each phosphosite, the model ranks every candidate kinase from most to least likely and attaches two kinds of confidence measure. One is a site trust score, which sorts each site into five tiers from Very Low to Very High. DeepMind says that on Very Low trust sites, the tier "flags predictions for abstention rather than pushing scientists to rely on a weak guess."

## The benchmark results

DeepMind tested the model on unseen human sites against all 372 active human serine and threonine kinases, which it says add more than 90% of the cell's phosphate tags.

The key measure is where the highest-ranked known kinase appears in the model's list. DeepMind reports that "a known kinase typically appears in the top 12 predictions for tested sites, compared to the top 33 for wet-lab peptide screens." In practical terms, it says, this "would cut the typical shortlist of candidates a biologist needs to test by nearly two-thirds."

Performance varies by site. DeepMind says the top four trust tiers contain roughly 80% of catalogued human protein sites, and that in the Very High tier the true kinase reaches a median rank of 5.

## The yeast test

The most interesting result is about generalisation. AlphaFold Kinome was trained only on human and mouse data. DeepMind then applied it to the fission yeast Schizosaccharomyces pombe, which it says diverged from mammals more than a billion years ago and shares little protein sequence similarity with us.

With zero yeast training examples, DeepMind reports that the model placed the true kinase at a median rank of 4 across all 109 active yeast kinases, and recovered known yeast signalling pathways from scratch. The paper notes that 98% of fission yeast phosphosites lack known kinases.

Then came a test in living cells. Working with Sir Paul Nurse's laboratory at the Francis Crick Institute, the team engineered fission yeast so that Ark1, an essential cell-division kinase, could be switched off on demand. DeepMind says that "within minutes of shutting Ark1 off, our newly predicted targets lost their phosphate tags," confirming previously unlinked targets involved in chromosome separation and nuclear RNA processing.

That is the kind of evidence that matters most: not a benchmark score, but a prediction that held up in a living organism.

## What the paper itself warns about

The research paper, "Structure-based prediction of kinase signalling across evolution", is unusually direct about its limits. They are worth quoting, because they are easy to lose in coverage of a big release.

- **Compatibility is not proof.** The model predicts "the intrinsic biochemical compatibility of a kinase and its substrate, which is necessary but not sufficient for phosphorylation in vivo." Inside a cell, DeepMind notes, both proteins must also meet in the right tissue, compartment and moment.
- **Hypotheses, not answers.** Across full kinomes, where a human site is often compatible with several related kinases, the paper says the model's "primary role is to generate hypotheses and narrow experimental search rather than replace experiment."
- **Harder cases remain harder.** Accuracy is highest for kinases with relatives in the training set, and "highly sequence-divergent kinases remain harder."
- **Missing partners.** The model does not include regulatory subunits such as cyclins, which some kinases depend on to recognise targets.
- **No tyrosine kinases yet.** The model is limited to serine and threonine kinases, and tyrosine kinase predictions "were not evaluated or released."
- **Biased context data.** The cellular-context annotations used to narrow predictions "are incomplete and biased towards well-studied kinases, limiting usefulness for understudied proteins."

The paper also makes a fair point in the other direction: because current annotations are incomplete, "some apparent false positives are likely to be true but uncharacterised substrates," and only more experiments can tell which.

## The sceptic's case

There are reasonable grounds for caution beyond the paper's own list.

The benchmark numbers come from DeepMind's own evaluation on known kinase and site pairs, and those known pairs are themselves concentrated on well-studied kinases. A median rank of 12 out of 372 is a big improvement, but it still means a biologist will often need to test several candidates. And the strongest real-world validation so far is in one kinase in one yeast species.

Access is also a consideration. The predictions are free for non-commercial research, which covers most academic biology but not every user.

## The optimist's case

On the other side, the yeast result is hard to dismiss. A model trained only on mammals made predictions in an organism separated from us by more than a billion years of evolution, and those predictions were confirmed in living cells within minutes of switching the kinase off. That suggests it has learned something general about the physics of how kinases recognise targets, as DeepMind argues, rather than memorising human data.

The confidence tiers also matter. A tool that says when not to trust it is far more useful in a lab than one that always gives an answer.

## Why this could shape what comes next

AlphaFold changed structural biology by predicting what proteins look like. AlphaFold Kinome is an attempt to move from static shapes to the dynamic signalling between them. DeepMind describes it as a step toward "a virtual cell: a predictive model of how thousands of molecules work together as an integrated living system." Our explainer on [OpenAI's MedChemBench drug-discovery benchmark](/articles/openai-medchembench-drug-discovery-benchmark/) covers a related question.

The most immediate effect is likely to be on organisms that have been neglected. DeepMind notes that kinome-wide peptide screens have historically focused on human and mouse kinases, so signalling maps barely exist for other organisms. EMBL-EBI says the tool will enable the study of neglected kinases, understudied pathways and model organisms for which screening reagents do not exist.

The release also shows a pattern in how AI is entering science. The model does not replace the experiment. It narrows the search, and the experiment still decides. DeepMind's own hope is that researchers can "turn months of screening into days of targeted experiments."

## Editor's view

This is the editor's opinion, not a statement of fact.

I think AlphaFold Kinome is a good example of AI accelerating science in the way that matters: by turning an impossibly large search into a short list worth testing. The live-cell yeast experiment is the part I find most convincing, because it is a prediction that met reality and held. We explain [how large language models are trained](/articles/how-large-language-models-are-trained/) in a separate explainer.

The authors deserve credit for stating the limits so clearly. A tool like this is most valuable when people use it as intended, as a source of strong hypotheses with honest confidence scores, and not as a substitute for the experiment that still has the final word.

For the wider history of these methods, see [how AI is used in scientific discovery](/articles/how-ai-is-used-in-scientific-discovery-alphafold-maths-and-materials/).

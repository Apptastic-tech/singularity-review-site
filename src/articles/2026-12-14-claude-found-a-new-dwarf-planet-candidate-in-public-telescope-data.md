---
title: "Claude found a new dwarf planet candidate hidden in public telescope data"
date: 2026-12-14T00:00:00Z
author: Singularity Review
category: Research
section: featured
summary: "A Toronto PhD student who studies galaxies asked Claude to look for Planet 9 in public datasets. In just under five hours, it found an exceptionally bright new dwarf planet candidate instead, estimated at 700 to 900 kilometres across. A team at MIT found the same object independently. The story is less about one distant body than about what AI can find in archives that nobody has fully searched."
description: "How Nolan Koblischke used Claude to find a dwarf planet candidate in public TESS, ZTF, Pan-STARRS and Subaru data: the shift and stack method, the independent MIT discovery, the orbit, and what it suggests about AI and scientific archives."
seoDescription: "Claude found a new dwarf planet candidate in public telescope archives in under five hours, and MIT found it independently. How it was done, and what it means for AI in science."
hero: /images/articles/claude-found-a-new-dwarf-planet-candidate-in-public-telescope-data.jpg
heroAlt: "A wide panorama of the night sky showing the bright band of the Milky Way stretching across the frame, with dark dust lanes and countless stars"
heroCaption: "A panorama of the Milky Way. The new dwarf planet candidate sits in the bright band of the Milky Way, a crowded region that large searches have often avoided. Image by ESO/S. Brunier (CC BY 4.0, via Wikimedia Commons), cropped"
tags: ["AI for science", "Claude", "Dwarf planets", "Astronomy", "Archival data", "Anthropic"]
takeaways:
  - "Anthropic published an account on 8 December 2026 by Nolan Koblischke, a PhD student in astrophysics at the University of Toronto, describing how he used Claude to find a new dwarf planet candidate in public telescope data."
  - "His prompt asked Claude to look for Planet 9, and at least to find a new candidate dwarf planet. In just under five hours, Claude found an exceptionally bright new candidate."
  - "Claude wrote its own shift and stack software, searched fields in the northern Milky Way, and tried up to 25,000 possible paths for each patch of sky."
  - "The candidate is estimated at 700 to 900 kilometres across, about one-third the diameter of Pluto, and ranks around 20th by estimated size among known dwarf planets and candidates."
  - "A team at MIT independently found the same object, named TESS TNO-2, and invited Koblischke to join their paper as a co-author."
sources:
  - title: "A new dwarf planet, hidden in public data"
    publisher: Anthropic
    url: https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data
    date: "8 December 2026, checked 2026-12-14"
faq:
  - q: "Did Claude find Planet 9?"
    a: "No. The prompt asked Claude to look for Planet 9, a proposed full-size planet beyond Neptune that has never been observed. What Claude found was a new dwarf planet candidate."
  - q: "Is the object confirmed as a dwarf planet?"
    a: "Anthropic describes it as a dwarf planet candidate. Its estimated size of 700 to 900 kilometres depends on how reflective its surface is."
  - q: "How did Claude find it?"
    a: "It used shift and stack, a technique that shifts images to follow an object's motion before adding them together, so faint light from a moving object builds up on the same pixels. It wrote its own software for this and searched public images from TESS, then confirmed the object in other surveys and archives."
  - q: "Who else found it?"
    a: "A team at MIT led by Te Han searched eight years of TESS images and found eleven new objects beyond Neptune, including the one named TESS TNO-2, which was the same object. The two searches were independent."
  - q: "Did Claude work alone?"
    a: "No. Koblischke set the task, checked the results, contacted specialists, helped arrange checks in other archives, and submitted measurements to the Minor Planet Center. Claude carried out the search and much of the analysis."
---

In the 19th century, finding a new planet was the highest achievement in astronomy. Neptune was found in 1846 after Urbain Le Verrier predicted where to look. Today the large bodies of our solar system are mostly known, and the search has moved to smaller worlds, dwarf planets, many of them faint and far beyond Neptune.

On 8 December 2026, Anthropic published an account of an unusual addition to that search. A new dwarf planet candidate turned up in public telescope archives in November, found in parallel by a team of scientists at MIT and by Nolan Koblischke, a PhD student in astrophysics at the University of Toronto who studies galaxies. Koblischke describes how he found one with Claude. "Until recently," Anthropic writes, "Koblischke had never searched for a dwarf planet." We explain [how Claude cracked the NIST curve seed mystery](/articles/nist-curve-seeds-claude/) in a separate explainer.

## Why new dwarf planets are rare

Anthropic notes that over the past three decades astronomers have confirmed more than 6,000 planets, but all of them orbit other stars. In our own solar system, "finding a sizable new body that orbits the Sun is rare."

Only five dwarf planets are officially recognised: Ceres, Pluto, Eris, Haumea and Makemake. Four more are widely accepted but not formally recognised. Beyond these, only about 20 strong candidates exceed 600 kilometres in diameter. Discoveries have slowed too: at least 18 very bright objects were found beyond Neptune in the 2000s, eight in the 2010s, and one between 2020 and 2025.

Part of the reason may be where astronomers look. These bodies are detected by their movement against distant stars, which is hardest to see along the Milky Way, where crowded stars hide faint objects. Large searches have typically concentrated on emptier parts of the sky. But other telescopes photographed that bright band for more than a decade and made the images public.

## A prompt that asked for Planet 9

When Claude Fable 5.2 came out in early November, Koblischke gave it several challenging problems in astrophysics. One was to look for Planet 9, a full-size planet beyond Neptune that has been proposed but never observed. The prompt began: "Please find Planet 9." It asked Claude to work only in its directory, to use public datasets, and suggested that at the very least it could find "a new candidate dwarf planet" brighter than a set threshold.

"In just under five hours," the account says, "Claude found an exceptionally bright new dwarf planet candidate. It was not Planet 9, but it ranks around 20th by estimated size among known dwarf planets and candidates."

## How the search worked

The object was too faint to see in any single image, so the search relied on a technique called shift and stack. TESS, a small NASA space telescope built to find exoplanets, takes more than a thousand images of each patch of sky over 27 days. Adding those images directly would streak a moving object's light across many pixels. So astronomers shift each image to follow the object's motion before adding them, so its light falls on the same pixels every time. Stars do not move, so they are subtracted first. For an unknown object, the speed and direction are unknown, so a search must try many possible paths.

According to the account, Claude:

- **Wrote its own shift and stack software.** In a field crowded with stars, subtracting starlight is one of the trickiest steps, because leftover starlight can line up by chance and mimic a moving object. Claude spent more effort on this than on any other part of the method, testing approaches on fake objects planted in real images.
- **Chose where to look.** It focused on fields in the northern part of the Milky Way's band, one of the least-searched places where a dwarf planet could still be hiding.
- **Tried many paths.** For each patch of sky, it tried up to 25,000 possible paths. The account notes that an earlier search of the same images might have found the object if it had tried more paths.
- **Checked repeat sightings.** The candidate first appeared in TESS images from December 2019. Claude found it again in TESS images from 2022 and 2023, then in the ground-based Zwicky Transient Facility survey, and at predicted positions in Pan-STARRS images from 2010 to 2014.

## Checking it was real

One detection is not enough, because trying so many paths produces convincing flukes. A real object has to be seen repeatedly where gravity says it should be.

Koblischke contacted two specialists, Matt Holman and Mario Jurić. In an image from the Japanese Subaru telescope in Hawaii, the object sat exactly where predicted. This was strong evidence, because that image had not been used to calculate the orbit, and Subaru measured the position far more precisely than TESS. Koblischke submitted the measurements to the Minor Planet Center, the International Astronomical Union's clearinghouse for such discoveries.

From its brightness and distance, the candidate is estimated to be 700 to 900 kilometres across, depending on how reflective its surface is. That is about one-third the diameter of Pluto. At its farthest from the Sun, it is nearly twice as far out as Pluto. You may also find our explainer on [whether AI can do new mathematics](/articles/can-ai-do-new-mathematics-what-the-erdos-problems-record-shows/) useful.

## One object, two discoveries

On 16 November, seven days after Koblischke sent his prompt, the MIT team posted a paper reporting eleven new objects beyond Neptune found in eight years of TESS images. One of them, named TESS TNO-2, was his object.

The account says MIT also used AI, including several Claude models and Codex, for help with analysis code and figures, "however, they did not have AI drive the search." When the two sides compared notes, each had something to contribute. Koblischke had five observations from Subaru and the Isaac Newton Telescope that the MIT team did not. Combining all the measurements gave an orbit with about four times the precision of the team's original fit, and the team invited him to join their paper as a co-author.

## What it says about AI and science

The interesting part is not only the discovery, but where it came from. The object had been photographed more than a decade earlier. It was hiding in public data.

Koblischke writes that his prompt "was simple enough that someone outside astronomy could have written it", and that amateurs have recently used Claude and OpenAI's models to find exoplanet candidates and a separate dwarf planet candidate roughly 600 kilometres across. He credits the public archives that made the search possible.

He also gives a sense of what remains. Extrapolating from known objects, astronomers roughly estimate that about three more objects this bright remain undiscovered away from the Milky Way's bright band, and probably more within it.

His closing reflection draws a historical parallel: "It was said that Urbain Le Verrier was the man who discovered a planet 'with the point of his pen' when he found Neptune. Nearly two centuries later, I was able to use Claude to discover a dwarf planet candidate in a few hours." He adds that AI is enabling scientists to search existing datasets more widely and quickly, and asks how many significant discoveries are sitting in unexplored archives. Our explainer on [the CRISPR-like pattern Claude spotted](/articles/claude-art-crispr-like-pattern/) covers a related question.

## What could shape future developments

Several trends meet in this story.

- **Archives as a source of discovery.** Large surveys produce far more data than small teams can examine closely. If AI systems can search them thoroughly, including regions that were hard to search before, discoveries may come from data we already have.
- **Outsiders doing expert work.** A prompt written by someone outside a subfield, carried out by an AI system, produced a result that specialists confirmed. That could widen who takes part in some kinds of research, while making checks by experts more important.
- **Independent confirmation.** Here, a human team and an AI-driven search arrived at the same object separately, and combining their data improved the result. That pattern, AI search plus human verification, may become common.
- **Limits.** This is one account from the company that makes the model, about one candidate. It does not show that AI can make discoveries of every kind, and the candidate still needs the usual processes of confirmation.

## Editor's view

This is the editor's opinion, not a statement of fact.

I think this is one of the clearest examples so far of AI speeding up science in a practical way. It did not invent a new theory. It did patient, careful work on public data, quickly, and found something real enough for experts to confirm.

I also think it supports a hopeful view of where AI is heading. As AI becomes more capable, it can help researchers get more out of the knowledge and data humanity has already gathered. The open question, as Koblischke puts it, is how much is still waiting in those archives.

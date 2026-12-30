---
title: "Will electricity cap AI? What the latest power data says about the limits of scaling"
date: 2026-12-13T00:00:00Z
author: Singularity Review
category: Research
section: featured
summary: "AI's appetite for power is now measured in gigawatts, and the biggest single sites draw as much as a large city. Does that make electricity the wall that stops AI scaling? The best data from the IEA, Epoch AI and grid researchers suggests a more interesting answer: power is setting the pace, not the ceiling, and the bottlenecks are as much about transformers, turbines and permits as about energy itself."
description: "A sourced analysis of whether electricity will limit AI scaling: IEA's 2026 Key Questions on Energy and AI, Epoch AI's power capacity and frontier training forecasts, the largest AI data centres in December 2026, efficiency trends, onsite gas, nuclear deals and AI for grid congestion, with the strongest arguments on each side."
seoDescription: "Will power limits stop AI scaling? IEA data shows data centre demand doubling to 950 TWh by 2030; Epoch AI says frontier training may need 4 to 16 GW. What the numbers mean."
hero: /images/articles/will-electricity-cap-ai-what-the-latest-power-data-says-about-the-limits-of-scaling.jpg
heroAlt: "A steel lattice high-voltage transmission tower carrying several power lines across a clear blue sky above green fields and distant forest"
heroCaption: "A high-voltage transmission tower in Auburn, Washington. Moving power to where it is needed, not only generating it, is one of the tightest limits on new AI capacity. Photo by Ron Clausen (CC0, via Wikimedia Commons), cropped"
tags: ["AI scaling", "Energy", "Data centres", "Power grids", "Compute", "Analysis"]
takeaways:
  - "The IEA estimates data centre electricity use grew 17% in 2025, and 50% for AI-focused data centres. It projects total data centre use roughly doubling from 485 TWh in 2025 to 950 TWh in 2030, around 3% of global demand."
  - "Epoch AI estimates global AI data centre capacity reached about 30 GW at the end of 2025, comparable to New York State's peak demand, and says the largest single AI data centre has doubled in power every ten months since mid-2024."
  - "Epoch's central forecast is that the largest single training runs in 2030 will draw 4 to 16 GW. More than 100 GW of total AI capacity worldwide, and more than 50 GW in the US, is plausible by 2030."
  - "Efficiency is the counterweight. The IEA says energy per AI task has fallen by at least an order of magnitude a year, but heavier uses such as agents and video can use hundreds or thousands of times more energy per query."
  - "The binding limits look physical and institutional: grid connections, transformers, gas turbines, chips and memory. That points to power slowing the pace of scaling and shifting where it happens, more than stopping it."
sources:
  - title: "Key Questions on Energy and AI (executive summary)"
    publisher: International Energy Agency
    url: https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary
    date: "2026, checked 2026-12-13"
  - title: "Data centre electricity use surged in 2025, even with tightening bottlenecks driving a scramble for solutions"
    publisher: International Energy Agency
    url: https://www.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions
    date: "2026, checked 2026-12-13"
  - title: "Global AI power capacity is now comparable to peak power usage of New York State"
    publisher: Epoch AI
    url: https://epoch.ai/data-insights/ai-datacenter-power
    date: "16 January 2026, checked 2026-12-13"
  - title: "How much power will frontier AI training demand in 2030?"
    publisher: Epoch AI (with EPRI)
    url: https://epoch.ai/publications/power-demands-of-frontier-ai-training
    date: "11 August 2025, checked 2026-12-13"
  - title: "Largest AI data center power: doubling every 10 months"
    publisher: Epoch AI
    url: https://epoch.ai/data-insights/frontier-data-center-power
    date: "4 September 2026, checked 2026-12-13"
  - title: "Largest AI data centers ranked by power capacity, 2026"
    publisher: Epoch AI
    url: https://epoch.ai/graphs/largest-ai-data-centers-by-power-capacity
    date: "December 2026, checked 2026-12-13"
  - title: "Easing power grid congestion with CANOS-PST and CANOS-Switch"
    publisher: Google DeepMind
    url: https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/
    date: "11 December 2026, checked 2026-12-13"
faq:
  - q: "How much electricity does AI use?"
    a: "The IEA estimates all data centres used about 485 TWh in 2025 and could use about 950 TWh in 2030, around 3% of global electricity demand. AI-focused data centres are the fastest-growing part, with consumption up 50% in 2025 and projected to triple by 2030. Epoch AI estimates the world's AI chips needed about 30 GW of data centre capacity at the end of 2025."
  - q: "Will there be enough power for AI?"
    a: "Probably, but not as fast as some companies want. The IEA's central projection is close to its earlier one, and it says bottlenecks in equipment, chips and approvals are making the most aggressive near-term scenarios less likely. Power is shaping where and how quickly AI capacity is built, rather than setting a fixed ceiling."
  - q: "Is AI getting more energy efficient?"
    a: "Yes, per task. The IEA says energy use per AI task has dropped by at least an order of magnitude a year in recent years, and Epoch AI says leading AI chips have improved energy efficiency by about 40% a year. But reasoning, agents and video can use hundreds or thousands of times more energy per query than simple text, so total use still rises."
  - q: "How big is the largest AI data centre?"
    a: "Epoch AI's December 2026 ranking puts xAI's Colossus 2 first at about 1,246 MW of operational IT power, followed by the Anthropic-Amazon site at New Carlisle at about 1,037 MW and OpenAI's Stargate Abilene at about 824 MW. For comparison, Epoch notes that San Diego draws about 800 MW on average. These are estimates."
  - q: "Can AI help solve its own power problem?"
    a: "Possibly in part. On 11 December 2026 Google DeepMind described two models that reroute power around grid bottlenecks in simulations, cutting line overloads by 31% and 21% far faster than conventional tools. The company says they still need rigorous offline testing before use in control rooms."
---

There is a popular version of the AI limits debate that goes like this: models get bigger, data centres get hungrier, and sooner or later the world simply runs out of electricity to feed them. Scaling stops at the plug.

The data published this year suggests the real story is more interesting, and more useful to understand. Power is now one of the main constraints on how fast AI grows. Whether it becomes a hard ceiling depends less on how much energy exists and more on transformers, turbines, chips, permits and grid connections. We explain [Richard Sutton's bitter lesson](/articles/richard-sutton-bitter-lesson-and-succession-to-digital-intelligence/) in a separate explainer.

## How much power AI uses now

The International Energy Agency's 2026 report, Key Questions on Energy and AI, is the most complete public picture. It finds that global electricity demand from data centres grew by 17% in 2025, and that consumption from AI-focused data centres "grew even faster, surging 50% in 2025."

Its updated projection sees data centre consumption "roughly doubling from 485 TWh in 2025 to 950 TWh in 2030, accounting for around 3% of global electricity demand by that date," with AI-focused data centres tripling over the same period.

[Epoch AI](/articles/will-macaskill-century-of-progress-in-a-decade/), which tracks AI hardware, measures the same thing from the chip side. By counting the chips sold by major manufacturers and adding overhead for cooling and other infrastructure, it estimates that total AI data centre capacity reached about 30 GW at the end of 2025, "comparable to peak power usage in New York State."

The biggest single sites are now city-sized. Epoch's December 2026 ranking puts xAI's Colossus 2 at about 1,246 MW of operational IT power, the Anthropic-Amazon site at New Carlisle at about 1,037 MW and OpenAI's Stargate Abilene at about 824 MW. For scale, Epoch notes that San Diego draws electricity at an average rate of about 800 MW. Epoch stresses these are estimates, typically within a factor of 1.4 of the true value. In a separate analysis it found that, since mid-2024, the record for the largest AI data centre by IT power "has doubled every ten months."

## Where the trend points

The forward-looking question is how much power the largest training runs will need.

Epoch AI and the Electric Power Research Institute looked at this in 2025. They found that power for frontier training runs has historically grown "at a rate of 2.2x per year," driven by training compute growing four to five times a year. Two things offset that: chips getting more efficient, with leading AI GPUs improving energy efficiency by about 40% a year, and training runs getting longer, which spreads the compute over more days. Epoch expects run lengths to stop growing as fast, slowing to 10 to 20% a year.

Put together, their central estimate is that "the largest individual frontier training runs in 2030 will likely draw 4-16 gigawatts (GW) of power." Across all uses, they find more than 100 GW of AI capacity worldwide and more than 50 GW in the US "is plausible by 2030," approaching 5% of US generating capacity.

Those are big numbers. A single gigawatt-scale campus is like adding a large power station's worth of demand in one place.

## The efficiency counterweight

If that were the whole story, the plug argument would look strong. But efficiency is moving fast too.

The IEA says that, measured per task, "the energy efficiency of AI is improving at a rate unprecedented in energy history," with energy use per AI task "dropping by at least an order of magnitude annually in recent years." It adds that simple text queries now typically use less electricity than running a television for the same time.

The catch is what people do with that efficiency. The IEA notes that video generation, reasoning and agentic tasks "can consume hundreds or thousands of times more energy per query than simple text generation." Cheaper AI gets used more, and in heavier ways. That is why total demand rises even as each task gets cheaper.

## The real bottlenecks are not only energy

The most important finding in the IEA report may be where it locates the constraint. It describes a scramble "for electricity, grid connections, manufacturing capacity, chips and capital," and says the speed of AI is increasingly at odds with "the speed of the physical, social and economic systems that underpin it."

Some specifics from the report:

- A shortage of high-bandwidth memory, which AI chips need, "is anticipated to persist through at least the end of 2027."
- Gas turbine orders surged 70% in 2025, exposing chokepoints in energy equipment supply chains.
- Planning and regulatory systems are being stretched by the wave of data centre applications, and communities are pushing back against some projects.
- The power density of AI servers increased 11 times between 2020 and 2025, testing supply of power electronics and transformers.

Developers are responding. The IEA says tech companies signed around 40% of all corporate renewable power purchase agreements in 2025, and that conditional deals between data centre operators and small modular reactor projects grew from 25 GW at the end of 2024 to 45 GW. In the US, many projects plan their own gas generation, but the IEA's analysis finds that reliable onsite gas needs 30% to 70% more generating capacity than the load, and with turbines scarce, it is "not clear that onsite generation necessarily promises a faster route to market."

Notably, the IEA says these bottlenecks "are reducing the likelihood of more aggressive near-term scenarios," while also seeing "a possible upside" after 2030 if the bottlenecks are relieved.

## Can AI help fix the grid it strains?

A lot of the problem is not generation but transmission. Power exists, but the wires cannot carry it where it is needed. Google DeepMind says US grid congestion costs exceeded $17 billion in 2025.

On 11 December 2026 DeepMind described two models, CANOS-PST and CANOS-Switch, that find ways to reroute power around overloaded lines using existing equipment. In tests on synthetic networks based on realistic US transmission systems, CANOS-PST cut total line overloads by 31%, matching a traditional optimiser but 2 to 3 orders of magnitude faster, and CANOS-Switch cut them by 21%. DeepMind is clear that before either can be used in control rooms, it "must be evaluated by domain experts with rigorous offline testing." It is an early result, not a deployed fix, but it shows the shape of a possible feedback loop.

## The strongest cases on each side

The case that power will cap scaling. Frontier training needs have grown 2.2 times a year. Equipment like turbines and transformers takes years to build, permits take years to win, and public resistance is growing. If the largest runs really need 4 to 16 GW by 2030, only a handful of places on earth could host them. At some point the physical world stops keeping up with an exponential.

The case that it will not. Efficiency per task is improving by an order of magnitude a year. Data centre demand can be made more flexible with batteries; the IEA expects 20 to 25 GW of battery storage in data centres by 2030. Capital is enormous, with five tech companies' spending above $400 billion in 2025 and set to rise 75% in 2026, and that money is already pulling new nuclear, geothermal and storage into the market. On this view, power is a cost and a schedule problem, not a wall. You may also find our explainer on [the AI crash forecasts for 2027](/articles/ai-crash-2027/) useful.

The middle view, which the data supports best, is that power is now setting the pace and the geography of AI scaling. It decides how fast the biggest clusters can be built and where they go. It does not, on current evidence, set a fixed upper limit.

## Editor's view

This is the editor's opinion, not a statement of fact.

I do not see electricity as the wall that ends AI scaling. The numbers above describe a hard engineering and permitting problem being attacked with more money than almost any infrastructure problem in history, alongside efficiency gains measured in orders of magnitude. I expect capabilities to keep rising, and I expect energy to be one of the main stories of how that happens: new reactors, new storage and smarter grids, some of them designed with AI's help.

The honest caveat is timing. Bottlenecks in turbines, transformers, memory and grid connections are real, and they could make the next few years slower and more uneven than the most bullish forecasts. Pacing set by physical infrastructure is not the same as a ceiling, and the difference matters for anyone trying to understand where this goes.

To understand why AI developers seek more computing power in the first place, see [our explainer on AI scaling laws](/articles/ai-scaling-laws-explained-what-has-held-and-what-is-debated/).

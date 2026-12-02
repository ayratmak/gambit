---
title: Mixed and behavioural strategies: how to stay unpredictable in business
seo_title: Mixed vs Behavioural Strategies in Game Theory, With Examples
description: Why some business games have no fixed best plan, how to set an audit rate, the difference between mixed and behavioural strategies, and Kuhn's theorem.
date: 2027-02-05
category: Game theory
course: strategic-thinking
related: mixed-strategy-penalty-kicks, nash-equilibrium-explained, backward-induction
faq: What is a behavioural strategy in game theory? | A strategy that randomises separately at each decision point, for example holding firm with 60% probability in round 1 and 50% in round 2.
faq: What is the difference between mixed and behavioural strategies? | A mixed strategy picks one complete plan at random before the game starts. A behavioural strategy randomises at each step as the game unfolds.
faq: What is Kuhn's theorem? | Harold Kuhn (1953) proved that when players remember everything they've done and seen (perfect recall), mixed and behavioural strategies can produce exactly the same outcomes.
faq: What is the absent-minded driver problem? | A puzzle by Piccione and Rubinstein (1997) in which a driver can't tell two exits apart. Without memory, continuing with probability 2/3 at each exit beats any fixed plan.
---
Some business games have no fixed best plan. If you always check a supplier's invoices, they bill honestly and your checks are wasted. If you never check, they pad every invoice. Any fixed plan can be exploited, so the answer is to be unpredictable, on purpose and at the right rate.

## The audit game

Say a supplier can pad an invoice by £2,000, faces a £6,000 penalty clause if caught, and a check costs you £1,000. No fixed plan is stable, so both sides randomise. John Nash proved in 1950 that every finite game has an equilibrium once players can randomise like this. (See [mixed strategies in penalty kicks](/guides/mixed-strategy-penalty-kicks).)

The equilibrium rates come from a neat twist: each side's rate is set by the **other** side's payoffs.

- **Your check rate** = padding ÷ (padding + penalty) = 2 ÷ 8 = **25%**.
- **Their padding rate** = cost of a check ÷ (2 × padding + penalty) = 1 ÷ 10 = **10%**.

A harsher penalty clause means you need fewer checks. A cheaper check means less padding.

## Mixed vs behavioural strategies

There are two ways to be unpredictable:

- **Mixed strategy:** pick one complete plan at random before you start, for example "hold, hold, concede" in a three-round price negotiation.
- **Behavioural strategy:** decide afresh at each step: "in round 1, hold firm 60% of the time; in round 2, 50%."

Behavioural strategies are how negotiators actually work: one decision at a time, in the room. They're also far simpler. With ten rounds of hold or concede there are 1,024 complete plans, but only ten probabilities.

## Kuhn's theorem

Harold Kuhn (1953) proved that if you remember everything you've done and seen (game theorists call this *perfect recall*), the two kinds are equivalent: any behavioural strategy gives the same chances of each outcome as some mixed strategy.

Worked example: hold in round 1 with 60%, and in round 2 with 50%.

- **Hold, hold:** 60% × 50% = 30%
- **Hold, concede:** 60% × 50% = 30%
- **Concede in round 1:** 40%

That's a mixed strategy over three plans, with the same results.

## The audit that runs itself

Turn the 25% into a behavioural rule: every invoice gets its own independent 25% chance of a check. A supplier padding 10 invoices in a quarter has only a 0.75¹⁰ ≈ **5.6%** chance of getting away with all of them. A fixed schedule, like "the last Friday of the month", tells them exactly when they're safe.

To make randomness feel fair inside your company, be open about the *rule* and keep the *timing* secret.

## When nobody remembers

Kuhn's theorem needs memory. In Piccione and Rubinstein's absent-minded driver puzzle (1997), a driver must take the second of two identical exits to get home (worth 4). The first exit is worth 0, and missing both is worth 1. He can't remember whether he's passed an exit already.

- **Fixed plans:** always continuing gives 1; always exiting gives 0.
- **Randomising:** continuing with probability 2/3 at each exit gives 4/3, which beats every fixed plan.

The business version is a renewal desk with no shared notes. The fix isn't cleverer randomising; it's memory: records, handover notes and escalation flags turn a guessing game back into a plan.

## Where the maths stops

People are poor coin-tossers. Walker and Wooders (2001) found that top tennis players won equally often whichever way they served, as theory predicts, but switched direction too often to be truly random. Colleagues, suppliers and rivals leave patterns too, in their tone, timing and habits.

The equilibrium tells you *how often* to hold firm. It can't tell you how to hold firm without losing the relationship, whether "final offer" is a bluff, or why someone rejects a deal that's clearly in their interest. That's the soft-skills side of negotiation, and it decides whether the strategy works in the room.

## The takeaway

When every fixed plan can be exploited, randomise. Do it step by step, keep good records, and remember that the people you're playing against are reading your patterns too.

// A short, useful how-to section for each track page (/for/<slug>), written for the search the page targets.
// Plain advice, no invented numbers. Rendered by tools/build-track-pages.js between the learning path and the guides.
// h2: the section heading. intro: one paragraph. steps: [title, text] pairs. outro: optional closing paragraph.
module.exports = {
  'negotiation-skills': {
    h2: 'How to negotiate anything: the five moves that matter',
    intro: 'Most everyday negotiations, from a salary to a second-hand car, are decided by the same handful of moves. Get these right and the tactics on top of them matter far less.',
    steps: [
      ['Know your walk-away before you start', 'Your walk-away is set by your best alternative: the other job offer, the other car, staying where you are. Write it down. If you skip this, you will either cave or dig in at the wrong moment.'],
      ['Put the first number down', 'The first number pulls the whole conversation towards it. If you know roughly what something is worth, open first, a little beyond what you expect, and give one reason.'],
      ['Ask, then go quiet', 'After you make an offer or ask "is that the best you can do?", stop talking. Silence feels like a no, and people often improve their offer to fill it.'],
      ['Trade, never give', 'Every concession should buy something: a quicker start, a longer contract, an extra you value. A free concession teaches the other side to ask for another one.'],
      ['Be ready to leave', 'You only have power if walking away is real. The person who can say "thanks, I\'ll think about it" and mean it gets the better deal.'],
    ],
    outro: 'The track turns each of these into a game you play, so the moves are automatic by the time you need them.',
  },
  procurement: {
    h2: 'Procurement negotiation: what strong buying teams do differently',
    intro: 'Good procurement negotiation starts long before the meeting. Most of the money is won or lost in how the tender is designed and how suppliers are compared.',
    steps: [
      ['Fix the rules before bids arrive', 'Decide your criteria, weights and award rule first, and tell suppliers. If the rules move after bids come in, suppliers learn to hold back their best price.'],
      ['Compare suppliers on one price', 'Turn every difference, from delivery risk to the engineering time a supplier needs from you, into money. The cheapest quote is often not the cheapest supplier.'],
      ['Choose the format on purpose', 'Sealed bids, reverse auctions and negotiated rounds reward different behaviour. Pick the one that fits the number of suppliers and how well they know the market.'],
      ['Prepare the one-to-one', 'With a sole or incumbent supplier, power comes from your alternatives and theirs. Map both, list what you can trade, and plan your first three moves.'],
    ],
    outro: 'Each course in the track takes one of these and lets you run it yourself, with real numbers.',
  },
  sales: {
    h2: 'Sales negotiation: how to hold your price without losing the deal',
    intro: 'Most margin is lost in the last ten minutes of a deal, when the buyer asks for "a bit better" and the seller gives it away to close.',
    steps: [
      ['Anchor with a reason', 'Lead with your full price and the value behind it. A number with a reason is far harder to push down than a number on its own.'],
      ['Treat "can you do better?" as a script', 'It is a free question for the buyer. Answer with a reason for your price, or with a trade, not a discount.'],
      ['Trade for something you value', 'If you move, move for a longer term, a bigger order, faster payment or a reference. Never cut the price for nothing.'],
      ['Know when you are in a tender', 'In a sealed bid or e-auction the rules are different: you bid against rivals, not the buyer. Shade your bid to the format, and know your floor before it starts.'],
    ],
  },
  managers: {
    h2: 'Negotiation skills for managers: four situations you will face this year',
    intro: 'Managing is mostly negotiating: with your team, your peers and your own boss. These are the situations that come up most, and the move that works in each.',
    steps: [
      ['The outside offer', 'Before you match it, ask what would make them stay besides money. Title, scope, flexibility and a dated pay review often matter as much as the number.'],
      ['The pay review', 'Agree the criteria before the conversation, not during it. People accept a smaller rise when the rules were clear and fair in advance.'],
      ['The incentive that backfires', 'Before you set a target, ask what the easiest way to hit it is. If the easiest way is gaming it, that is what you will get.'],
      ['The budget fight', 'Go into cross-team negotiations knowing what the other team needs, not just what it is asking for. Most deadlocks break when you trade on different priorities.'],
    ],
  },
  property: {
    h2: 'Property negotiation tips for buyers, sellers and landlords',
    intro: 'Property prices are big enough that a single better move is worth thousands. These are the moves that matter most when buying, selling or renting out.',
    steps: [
      ['The asking price is an anchor', 'It is the seller\'s first offer, not the value. Make your offer from comparable sales and your own budget, and give a reason for it.'],
      ['Being a safe buyer is worth money', 'Sellers fear a sale falling through. A buyer with a mortgage agreed, no chain and a flexible date can win with a lower offer.'],
      ['Price the risk in competing offers', 'When comparing offers, discount each one by the chance it collapses and what that would cost you. The highest offer is not always the best one.'],
      ['Set your auction limit at home', 'Count the deposit, fees and repairs, write your limit down and stop there. At an auction, the winner is often the bidder who valued it most optimistically.'],
      ['Landlords: a good tenant is an asset', 'An empty month and a new tenant cost real money. A modest rise or a longer tenancy with someone reliable often beats a bigger rise and a risk of a gap.'],
    ],
  },
  founders: {
    h2: 'Negotiation for founders: fundraising, equity and first customers',
    intro: 'Early-stage negotiations shape a company for years, and founders usually do them with little practice. These are the principles that hold up.',
    steps: [
      ['Run a real process', 'One investor sets your terms; two or three in parallel set a market. Line up conversations so term sheets can arrive close together.'],
      ['Use true deadlines only', 'A real competing offer with a real expiry is your strongest position. A bluffed deadline can end the conversation, because investors talk.'],
      ['Agree equity before you need to', 'Discuss what each co-founder will put in and for how long, and use vesting so shares are earned over time. Do it while you still agree on everything.'],
      ['Do not discount your first big customer into a loss', 'A large buyer knows you want the logo. Trade price for things that cost them little: a case study, a reference, a longer term.'],
    ],
    outro: 'This is negotiation advice, not legal advice. Use a lawyer for the clauses in a term sheet.',
  },
  freelancers: {
    h2: 'How to negotiate as a freelancer: rates, discounts and scope',
    intro: 'Freelancers lose more money to small concessions than to bad clients. A discount here and an extra round there add up to months of unpaid work a year.',
    steps: [
      ['Quote from your number, not their budget', 'Work out the rate you need, then quote a little above it. If you ask for the client\'s budget first, you start negotiating around their anchor.'],
      ['Trade instead of discounting', 'When asked for 10% off, offer the discount in return for something: the whole project booked up front, faster payment, or a smaller scope.'],
      ['Price changes before they happen', 'Agree a price for extra rounds or extra features at the start. Scope creep is much easier to handle when the price of "one more thing" is already agreed.'],
      ['Raise rates with new clients first', 'New clients have nothing to compare your price with. Once they pay the higher rate, give existing clients notice with a date.'],
    ],
  },
  students: {
    h2: 'Why game theory is worth learning as a student',
    intro: 'Game theory is the study of decisions when other people\'s choices matter too. That covers most of what comes after university: interviews, salaries, teams and markets.',
    steps: [
      ['It makes interviews easier', 'Case interviews and commercial roles often test strategic thinking. Being able to reason about competitors, incentives and pricing stands out.'],
      ['It pays off at your first offer', 'Graduates often accept the first salary they are offered. Knowing how anchoring and alternatives work makes a polite counter-offer feel normal.'],
      ['It helps with group work', 'Why nobody does the group project is a classic game. Understanding it shows you how to set up a team so effort is visible and shared.'],
    ],
  },
};

// Track landing pages (/for/<slug>), built by tools/build-track-pages.js. One per audience, each selling a bundle.
// Claims stay honest: no invented testimonials, numbers or urgency. Keywords from Google Suggest (no volumes).
module.exports = [
  {
    slug: 'procurement', bundle: 'procurement-track', piece: 'rook', main: true,
    title: 'Procurement Negotiation Training Online | Gambit',
    description: 'Procurement negotiation training for buyers and category managers: tender design, supplier evaluation, auctions and negotiation. Six courses, one price.',
    eyebrow: 'For procurement professionals',
    h1: 'Procurement negotiation training that <em>moves the numbers</em>',
    sub: 'Run tenders suppliers can\'t game, compare unequal suppliers on one price, and walk into every negotiation with a plan. Six interactive courses built from the trainings large companies pay consultancies for.',
    proof: ['6 courses', 'About 12 hours', '6 certificates', 'First lesson free'],
    pains: [
      { h: 'Suppliers hold back their best price', p: 'If your award rules change after the bids arrive, suppliers learn to wait. You\'ll learn to fix the rules first, so the first offer is the best one.' },
      { h: 'Scorecards hide the real cost', p: 'A supplier scoring 82/100 can still be the expensive one. You\'ll turn every difference into money and compare suppliers on one True Price.' },
      { h: 'One-to-one talks drift', p: 'With a sole supplier there\'s no auction to lean on. You\'ll know your walk-away point, your levers and your next three moves before you sit down.' }
    ],
    path: [
      { id: 'foundations', why: 'The free warm-up: payoffs, Nash equilibrium and thinking backwards.' },
      { id: 'procurement', why: 'Run a Rules-First Tender: decide first, then let suppliers bid.' },
      { id: 'true-price', why: 'Compare unequal suppliers with credits, charges and whole-life cost.' },
      { id: 'auctions', why: 'Pick the right auction format and stop the winner\'s curse biting you later.' },
      { id: 'negotiation', why: 'Where bargaining power comes from when there\'s only one supplier.' },
      { id: 'game-plan', why: 'Prepare and run a big renegotiation, from fact sheet to final offer.' },
      { id: 'advanced-auctions', why: 'Reserve prices, strong favourites, collusion and long contracts.' }
    ],
    demo: {
      label: 'Try it: 30 seconds',
      q: 'Three suppliers quote for the same contract. A quotes £100k but needs £12k of your engineers\' time. B quotes £106k, ready to go. C quotes £97k, but a late delivery would cost you about £10k on average. Who is really cheapest?',
      options: [
        { t: 'Supplier A: lowest number after C', why: 'A is £100k plus £12k of your own engineering time: £112k. The dearest of the three.' },
        { t: 'Supplier B: £106k, nothing to add', ok: true, why: 'Right. A is really £112k and C £107k once you price the late-delivery risk. B has the lowest True Price. That\'s Course 7 in one question.' },
        { t: 'Supplier C: the lowest quote', why: 'C\'s £97k becomes about £107k once you price the delivery risk. Cheapest quote, not cheapest supplier.' }
      ]
    },
    forYou: ['Buyers and category managers running tenders or renegotiations', 'Procurement leads who want their team to stop leaving money on the table', 'Anyone preparing for a senior procurement role and wanting a sharper commercial toolkit'],
    team: true,
    faq: [
      ['Is this a CIPS qualification?', 'No. Gambit gives you a certificate of completion for each course, which you can log as CPD and add to your LinkedIn profile. It sits well alongside a CIPS qualification: CIPS teaches the process, Gambit teaches the strategy.'],
      ['How is it different from other procurement training?', 'Every lesson starts with a game you play: you run the auction, price the suppliers, make the offer. The ideas come from game theory, explained in plain English with worked numbers, and the cases are procurement cases.'],
      ['Can I train my whole team?', 'Yes. Email hello@gambitschool.com with your team size and we\'ll set up seats, a company invoice and progress reporting.'],
      ['How long does it take?', 'Each course is about two hours, self-paced, in short lessons. The whole track is about 12 hours, and you can stop after any lesson.'],
      ['What if I only want one course?', 'Every course can be bought on its own for £9.89. The track is the better deal if you plan to take three or more.']
    ],
    close: { h: 'Your next tender could be the one that <em>pays for this</em>', p: 'Start with the free lesson. If it doesn\'t change how you think about your next negotiation, you\'ve lost ten minutes.' },
    related: ['sales', 'students']
  },
  {
    slug: 'sales', bundle: 'sales-track', piece: 'knight',
    title: 'Sales Negotiation Training Online, With Certificate | Gambit',
    description: 'Sales negotiation training for account managers and bid teams: anchoring, bargaining power, preparation and bidding in tenders. Five courses, one price.',
    eyebrow: 'For sales and account managers',
    h1: 'Sales negotiation training for people who <em>hate discounting</em>',
    sub: 'See the deal the way the buyer\'s team sees it. Learn where your power comes from, how to anchor, how to bid in a tender without giving away margin, and how to close without a last-minute discount.',
    proof: ['5 courses', 'About 10 hours', '5 certificates', 'First lesson free'],
    pains: [
      { h: 'Discounts leak out at the end', p: 'The last-minute "can you do a bit better?" is a tactic. You\'ll learn the playbook behind it and how to hold your price with a reason.' },
      { h: 'Tenders feel like a lottery', p: 'Sealed bids, e-auctions and best-and-final rounds each reward a different bid. You\'ll learn how much to shade and when to stop.' },
      { h: 'Key accounts run the show', p: 'A big client feels all-powerful. You\'ll map both sides\' alternatives and find the trades that cost you little and are worth a lot to them.' }
    ],
    path: [
      { id: 'foundations', why: 'The free warm-up: how the other side thinks, in payoffs and moves.' },
      { id: 'negotiation', why: 'Where power comes from in a one-to-one deal, and how to shift it.' },
      { id: 'psychology', why: 'Anchors, framing and decoys: set the number before they do.' },
      { id: 'auctions', why: 'How to bid in sealed tenders and e-auctions without leaving margin behind.' },
      { id: 'game-plan', why: 'Prepare a key-account negotiation step by step, then run it.' },
      { id: 'strategy', why: 'Commitments, credible threats and signals for long-term accounts.' }
    ],
    demo: {
      label: 'Try it: 30 seconds',
      q: 'A buyer asks you to name your price first. You think £50,000 is fair and you have no idea of their budget. What do you open with?',
      options: [
        { t: '"£50,000." Fair and simple.', why: 'A round number at your target tells them there\'s room to move, and you\'ve no room left to give.' },
        { t: '"What budget do you have in mind?"', why: 'Fine if they answer, but most buyers won\'t, and you\'ve handed them the first move.' },
        { t: '"£57,400, based on the scope we agreed."', ok: true, why: 'Right. An ambitious, precise number with a reason is the strongest anchor: it pulls the final price up and sounds calculated, not invented. That\'s Course 4 in one question.' }
      ]
    },
    forYou: ['Account managers and key account managers', 'Bid and proposal teams answering tenders', 'Founders and freelancers who negotiate their own prices'],
    team: true,
    faq: [
      ['Is this only for B2B sales?', 'It\'s strongest for B2B, where you face professional buyers and tenders. The negotiation and psychology courses work for any deal, including your own salary.'],
      ['Why learn the buyer\'s side?', 'Because they have trained for it. Several lessons show you the buyer\'s playbook from the inside, so you recognise the moves when they come.'],
      ['Can my sales team take it together?', 'Yes. Email hello@gambitschool.com with your team size and we\'ll set up seats, invoicing and progress reporting.'],
      ['How long does it take?', 'About two hours per course in short, interactive lessons. The track is about 10 hours, self-paced.'],
      ['Do I get a certificate?', 'Yes, one for each course you complete and pass, with a verification ID you can share on LinkedIn.']
    ],
    close: { h: 'Protect your margin in the <em>next</em> negotiation', p: 'Play the first lesson free. No card, no account needed to start.' },
    related: ['procurement', 'students']
  },
  {
    slug: 'students', bundle: 'student-track', piece: 'pawn',
    title: 'Game Theory for Students: Courses & Certificates | Gambit',
    description: 'Game theory for students: learn strategic thinking, negotiation and auctions with interactive games, earn certificates for your CV and get ready for real work.',
    eyebrow: 'For students and graduates',
    h1: 'Game theory for students who want an <em>unfair advantage</em>',
    sub: 'Learn the strategic thinking that consultants, bankers and buyers use every day, by playing it. Earn certificates for your CV and LinkedIn, and walk into interviews with stories nobody else has.',
    proof: ['Free first course', '4 more for £24', 'Certificates for your CV', 'No maths needed'],
    pains: [
      { h: 'Every CV looks the same', p: 'Five certificates in strategy, negotiation and auctions say something a generic online course doesn\'t: you think in moves.' },
      { h: 'Case interviews reward structure', p: 'Game trees, payoff tables and "what will they do next?" are exactly how case interviewers want you to think out loud.' },
      { h: 'Your first salary is a negotiation', p: 'Most graduates accept the first offer. You\'ll know your walk-away point, your alternatives and how to ask for more without risking the job.' }
    ],
    path: [
      { id: 'foundations', why: 'Free: Nash equilibrium, game trees and the pirates\' treasure puzzle.' },
      { id: 'strategy', why: 'Commitment, credible threats and signals: the ideas behind real strategy.' },
      { id: 'negotiation', why: 'BATNA, ZOPA and bargaining power, ready for your first salary talk.' },
      { id: 'psychology', why: 'Anchors, framing and fairness: how real people actually decide.' },
      { id: 'auctions', why: 'How auctions work, from eBay to spectrum licences, by bidding in them.' }
    ],
    demo: {
      label: 'Try it: 30 seconds',
      q: 'Five pirates split 100 gold coins. The most senior proposes a split; if half or more agree it stands, otherwise he walks the plank and the next one proposes. Everyone is ruthless and clever. How many coins does the first pirate keep?',
      options: [
        { t: '20, an equal split', why: 'Fairness doesn\'t enter it here. Think backwards from the last two pirates.' },
        { t: '98', ok: true, why: 'Right. Working backwards, he only needs two votes, and two pirates who\'d get nothing later will take one coin each. That\'s backward induction, from the free course.' },
        { t: 'None, he always walks the plank', why: 'He survives comfortably. Solve it from the end: with two pirates left, the senior one keeps everything.' }
      ]
    },
    forYou: ['Economics, business and maths students', 'Graduates preparing for consulting, finance or commercial interviews', 'Anyone who wants to think more clearly about competition and negotiation'],
    team: false,
    faq: [
      ['Do I need to be good at maths?', 'No. Everything is explained in plain English with small, worked numbers. If you can compare two prices, you can do this.'],
      ['Will the certificates help my CV?', 'Each certificate has your name, the course and a verification ID, and you can add it to LinkedIn in one click. More useful still: you\'ll have concrete examples to talk about in interviews.'],
      ['How is this different from a university module?', 'It\'s shorter, practical and interactive. You play every game before learning its name, and the examples come from business, not textbooks.'],
      ['Is the first course really free?', 'Yes. Think Three Moves Ahead is free, certificate included. The student track adds four more courses for £24.'],
      ['How long does it take?', 'About two hours per course in short lessons you can do between lectures.']
    ],
    close: { h: 'Start thinking <em>three moves ahead</em>', p: 'The first course is free, with a certificate. Most people finish it in an afternoon.' },
    related: ['procurement', 'sales']
  },
  {
    slug: 'negotiation-skills', anchor: 'the everyday negotiation skills course', bundle: 'everyday-track', piece: 'queen',
    title: 'Negotiation Skills Course Online, With Certificate | Gambit',
    description: 'Online negotiation skills course for everyday life: salary, pay rises, rent, a house or a car. Three interactive courses with certificates. First lesson free.',
    eyebrow: 'For everyday negotiations',
    h1: 'A negotiation skills course for <em>real life</em>',
    sub: 'Your salary, a pay rise, the rent, a house, a car, a bill. The same few ideas decide how all of them end. Learn them by playing short games in your browser, then use them on Monday.',
    proof: ['3 courses', 'About 6 hours', '3 certificates', 'First lesson free'],
    pains: [
      { h: 'You take the first number', p: 'Most people accept the first offer, or haggle a little around it. You\'ll learn why the first number pulls everything towards it, and how to put yours down first.' },
      { h: 'You don\'t know when to walk away', p: 'Without a clear walk-away point you either cave or dig in. You\'ll work out your best alternative before you start, so you know exactly where your line is.' },
      { h: 'Asking feels awkward', p: 'Negotiating can feel rude, so people skip it and pay more. You\'ll get simple scripts and questions that make asking feel normal, for you and for them.' }
    ],
    path: [
      { id: 'foundations', why: 'The free warm-up: how to read the other side\'s incentives and think a move ahead.' },
      { id: 'negotiation', why: 'Where your power comes from: your best alternative, the zone of agreement and when to stop.' },
      { id: 'psychology', why: 'Anchoring, framing and the tactics people use on you, and how to answer each one.' },
      { id: 'game-plan', why: 'Turn it into a plan: your must-haves, what you\'ll trade and what you\'ll actually say.' }
    ],
    demo: {
      label: 'Try it: 30 seconds',
      q: 'You\'re buying a used car listed at £8,000. You\'d happily pay up to £7,500, and a similar car down the road is £7,200. The seller asks for your best offer. What do you say?',
      options: [
        { t: '£7,500, so they know you\'re serious', why: 'That hands over everything you were willing to pay, and it\'s more than the other car costs. Your real limit is £7,200, because that car is your best alternative.' },
        { t: '£6,800, and mention the £7,200 car', ok: true, why: 'Right. Open below your limit with a real reason. The other car sets your walk-away at £7,200, and naming it makes your number believable. That\'s the Bargaining Power course in one question.' },
        { t: 'Ask them to go first, then split the difference', why: 'Splitting the difference from their £8,000 lands around £7,600: above both your limit and the other car. Their number did the work for them.' }
      ]
    },
    forYou: ['Anyone about to negotiate a salary, a pay rise or a job offer', 'Renters and buyers who want a better price on a home or a car', 'People who hate haggling and want a calm, simple method that works'],
    faq: [
      ['Is there a free negotiation course?', 'Yes. The foundations course, Think Three Moves Ahead, is free with a certificate, and the first lesson of every paid course is free to play.'],
      ['Do I get a certificate?', 'Yes, one for each course you pass, which you can add to your CV or LinkedIn profile.'],
      ['Will this help me negotiate my salary?', 'Yes. Knowing your best alternative, setting the first number and holding your line are the core of any salary or pay rise conversation, and the courses practise each one. Our free guides cover salary and pay rises step by step.'],
      ['How long does it take?', 'Each course is about two hours in short lessons, so the track is about six hours. You can stop after any lesson.'],
      ['Do I need to know any maths or game theory?', 'No. Every idea is explained in plain English with worked examples, and you learn it by playing.']
    ],
    close: { h: 'Your next negotiation could <em>pay for this</em> many times over', p: 'Start with the free lesson. A single better answer to "what are you looking for?" is worth more than the whole track.' },
    related: ['freelancers', 'students', 'property'],
    guides: ['how-to-negotiate-salary-uk', 'how-to-ask-for-a-pay-rise', 'how-to-negotiate-rent-uk', 'how-to-negotiate-car-price', 'how-to-haggle', 'how-to-counter-a-job-offer-email', 'how-to-negotiate-house-price-uk', 'negotiation-tactics-and-counters', 'negotiation-mistakes', 'what-is-batna', 'anchoring-in-negotiation']
  },
  {
    slug: 'property', anchor: 'property negotiation training', bundle: 'property-track', piece: 'bishop',
    title: 'Property Negotiation Training and Auction Tips | Gambit',
    description: 'Property negotiation training: offer on a house, bid at a property auction, compare offers and negotiate rent. Five interactive courses, first lesson free.',
    eyebrow: 'For property buyers, landlords and agents',
    h1: 'Property negotiation, <em>played out</em> before you sign',
    sub: 'Offer on a house without overpaying, bid at auction without the winner\'s curse, and pick the offer that will actually complete. Five interactive courses on how property deals really get decided.',
    proof: ['5 courses', 'About 10 hours', '5 certificates', 'First lesson free'],
    pains: [
      { h: 'The asking price sets the deal', p: 'Asking prices are first offers, and they pull every bid towards them. You\'ll learn how anchors work and how to make an offer from your own numbers instead.' },
      { h: 'Auctions get away from you', p: 'In the room, people bid past the price they set at home. You\'ll learn how each auction format works, how much to bid and why the winner often overpays.' },
      { h: 'The highest offer isn\'t the best one', p: 'A chain, a mortgage not yet approved or a buyer who must sell first can all cost more than a lower offer. You\'ll put a price on that risk and compare offers on one number.' }
    ],
    path: [
      { id: 'foundations', why: 'The free warm-up: incentives, payoffs and thinking a move ahead.' },
      { id: 'negotiation', why: 'Your walk-away price, the zone of agreement and what happens when another buyer appears.' },
      { id: 'psychology', why: 'Asking prices as anchors, framing, and the tactics agents and sellers use.' },
      { id: 'auctions', why: 'English, sealed-bid and other formats, how much to bid, and the winner\'s curse.' },
      { id: 'true-price', why: 'Compare unequal offers on one price: chains, conditions, delays and whole-life cost.' },
      { id: 'game-plan', why: 'Prepare a big negotiation: the facts, the trades and the words you\'ll use.' }
    ],
    demo: {
      label: 'Try it: 30 seconds',
      q: 'You\'re selling a flat. Buyer A offers £310,000 but still has to sell their own home: say there\'s a one in three chance that falls through, costing you about £30,000 in delay, fees and a lower resale. Buyer B offers £302,000 in cash, ready to exchange. Which offer is worth more?',
      options: [
        { t: 'Buyer A: £8,000 more', why: 'Only if it completes. A one in three chance of losing £30,000 is worth about £10,000 on average, so A\'s offer is really worth about £300,000.' },
        { t: 'Buyer B: the cash offer', ok: true, why: 'Right. Price the risk: £310,000 minus about £10,000 of expected cost is roughly £300,000, below B\'s certain £302,000. That\'s the True Price course in one question.' },
        { t: 'It\'s a coin toss', why: 'It isn\'t. Once the risk has a price, the two offers can be compared on one number, and B comes out ahead.' }
      ]
    },
    forYou: ['Home buyers and sellers who want a method, not a hunch', 'Landlords and investors negotiating rents, renewals and purchases', 'Estate agents and sales negotiators who want sharper negotiation skills'],
    team: true,
    faq: [
      ['Is this specific to UK property?', 'The ideas work in any market. The examples use pounds and UK terms like chains and exchange, and our free guides cover UK house prices and rent.'],
      ['Will this help at a property auction?', 'Yes. The auctions course covers how each format works, how much to bid against strong and weak rivals, and the winner\'s curse, using games where you bid yourself.'],
      ['Is it useful for estate agents?', 'Yes. Agents negotiate on both sides of every deal. The track sharpens how you read buyers and sellers, compare offers and hold a price. For a whole office, email hello@gambitschool.com.'],
      ['How long does it take?', 'About ten hours in short lessons, at your own pace.'],
      ['Do I get a certificate?', 'Yes, one for each course you pass.']
    ],
    close: { h: 'One better offer on a property <em>pays for this</em>', p: 'Start with the free lesson. Property prices make every percentage point worth thousands.' },
    related: ['negotiation-skills', 'procurement', 'founders'],
    guides: ['how-to-negotiate-house-price-uk', 'how-to-negotiate-rent-uk', 'auction-theory-explained', 'winners-curse', 'anchoring-in-negotiation', 'first-offer-in-negotiation', 'reservation-price', 'when-to-walk-away', 'what-is-batna']
  },
  {
    slug: 'founders', anchor: 'negotiation for founders', bundle: 'founder-track', piece: 'king',
    title: 'Negotiation for Founders: Fundraising and Equity | Gambit',
    description: 'Negotiation training for startup founders: term sheets, co-founder equity, hiring and first big customers. Four interactive courses, first lesson free.',
    eyebrow: 'For startup founders',
    h1: 'Negotiation for founders who <em>can\'t afford</em> to lose the deal',
    sub: 'Raise without giving away the company, split equity without breaking the team, and close your first big customers without discounting your future. Four interactive courses on the strategy behind startup deals.',
    proof: ['4 courses', 'About 8 hours', '4 certificates', 'First lesson free'],
    pains: [
      { h: 'One investor sets your terms', p: 'With a single term sheet you take what you\'re given. You\'ll learn how competition and deadlines change your power, and how to create both honestly.' },
      { h: 'Equity talks get personal', p: 'Co-founder and early-hire splits can sour a team for years. You\'ll learn to separate what people want from what they ask for, and grow the pie before you split it.' },
      { h: 'Big customers squeeze you', p: 'A large buyer knows you need the logo. You\'ll map both sides\' alternatives and find trades that cost you little and matter to them.' }
    ],
    path: [
      { id: 'foundations', why: 'The free warm-up: incentives, Nash equilibrium and backward induction.' },
      { id: 'strategy', why: 'Change the game: commitments, credible threats and signals investors believe.' },
      { id: 'negotiation', why: 'Your best alternative, the zone of agreement and how competition shifts power.' },
      { id: 'auctions', why: 'When several investors or buyers compete: run the process so the best one wins.' },
      { id: 'game-plan', why: 'Prepare a big negotiation, from the facts to the final offer.' }
    ],
    demo: {
      label: 'Try it: 30 seconds',
      q: 'Two funds want to lead your seed round. You\'d rather work with Fund A, but only Fund B has sent a term sheet, and it expires on Friday. What do you tell Fund A?',
      options: [
        { t: 'Nothing yet: wait for their term sheet', why: 'Fund A has no reason to hurry, and Friday may pass. Saying nothing throws away the one thing that gives you power: a real alternative with a clock on it.' },
        { t: 'You have a term sheet expiring Friday, and you\'d prefer them if they can move by then', ok: true, why: 'Right. A true alternative plus a real deadline is the strongest position you have, and saying they\'re your first choice gives them a reason to act. That\'s competition and clocks from the Bargaining Power course.' },
        { t: 'Sign with Fund B, then ask Fund A to beat it', why: 'Once you\'ve signed, there\'s nothing left to compete for. Your leverage disappears the moment you commit.' }
      ]
    },
    forYou: ['Founders raising a pre-seed, seed or Series A round', 'Co-founders working out equity, roles and vesting', 'Early teams negotiating hires, partnerships and first enterprise customers'],
    faq: [
      ['Does this cover term sheets?', 'It covers the negotiation behind them: alternatives, deadlines, competition between investors and credible commitments. It isn\'t legal advice on specific clauses, so use a lawyer for those.'],
      ['How should co-founders split equity?', 'There\'s no single right split, but there is a better way to agree one: separate what each person needs from what they ask for, and trade on differences in what you each value. The negotiation and strategy courses practise exactly that.'],
      ['How long does it take?', 'About eight hours in short lessons, which fits around a startup schedule.'],
      ['Can my whole team take it?', 'Yes. Email hello@gambitschool.com for seats and a company invoice.'],
      ['Do I get a certificate?', 'Yes, one for each course you pass.']
    ],
    close: { h: 'Your next round is the <em>biggest negotiation</em> you\'ll do this year', p: 'Start with the free lesson and see if it changes how you\'d handle your next investor call.' },
    team: true,
    related: ['sales', 'managers', 'property'],
    guides: ['what-is-batna', 'zopa-negotiation', 'game-theory-in-business', 'signalling-game-theory', 'integrative-vs-distributive-negotiation', 'game-of-chicken', 'negotiation-preparation-checklist', 'first-offer-in-negotiation', 'when-to-walk-away']
  },
  {
    slug: 'managers', anchor: 'negotiation skills for managers', bundle: 'manager-track', piece: 'knight',
    title: 'Negotiation Skills for Managers, With Certificate | Gambit',
    description: 'Negotiation skills training for managers and HR: pay and promotion talks, budgets, team conflicts and other teams. Four courses with certificates.',
    eyebrow: 'For managers and HR',
    h1: 'Negotiation skills for managers who <em>negotiate all day</em>',
    sub: 'Pay rises, promotions, budgets, deadlines, other teams. Managing is mostly negotiating, and nobody trains you for it. Four interactive courses on getting agreements that last.',
    proof: ['4 courses', 'About 8 hours', '4 certificates', 'First lesson free'],
    pains: [
      { h: 'Pay talks turn into stand-offs', p: 'A strong performer with an outside offer asks you to match it. You\'ll learn to find what else they value and build an offer that keeps them without breaking your budget.' },
      { h: 'Incentives backfire', p: 'Targets and bonuses can reward the wrong thing or set people against each other. You\'ll learn to read the game your team is actually playing and redesign it.' },
      { h: 'Other teams say no', p: 'Budgets, headcount and priorities are negotiated across the business. You\'ll prepare like a negotiator: interests, alternatives and trades before the meeting.' }
    ],
    path: [
      { id: 'foundations', why: 'The free warm-up: incentives, dilemmas and why good people make bad team choices.' },
      { id: 'strategy', why: 'Design the game: commitments, credible promises and incentives that work.' },
      { id: 'negotiation', why: 'Grow the pie before you split it, and know everyone\'s best alternative.' },
      { id: 'psychology', why: 'Fairness, framing and anchoring in pay and performance conversations.' },
      { id: 'game-plan', why: 'Prepare any important conversation: facts, must-haves, trades and scripts.' }
    ],
    demo: {
      label: 'Try it: 30 seconds',
      q: 'Your best engineer has an outside offer paying 15% more and asks you to match it. Your budget allows 8% now. What\'s your strongest first move?',
      options: [
        { t: 'Match the 15% straight away', why: 'You keep them this time, but you\'ve shown the whole team that outside offers are the way to a rise, and you\'re over budget.' },
        { t: 'Ask what matters to them besides pay, then build an offer around 8%', ok: true, why: 'Right. Title, scope, flexibility or a dated review can be worth a lot to them and cost you little. Grow the pie before you split it: that\'s the Bargaining Power course in one question.' },
        { t: 'Say the budget is fixed, take it or leave it', why: 'A flat no makes the outside offer their best alternative. You\'re likely to lose them over a gap you could have bridged.' }
      ]
    },
    forYou: ['New and experienced managers handling pay, promotions and performance', 'HR and people teams running pay reviews and difficult conversations', 'Project and team leads negotiating budgets, scope and deadlines'],
    team: true,
    faq: [
      ['Why do managers need negotiation skills?', 'Because most of the job is agreement: with your team on goals and pay, with other departments on resources, and with your own boss on priorities. Better negotiators get agreements that hold.'],
      ['Is this suitable for HR?', 'Yes. Pay reviews, offers and difficult conversations are negotiations, and the psychology course covers fairness and framing, which shape how people react to them.'],
      ['Can I train my whole team?', 'Yes. Email hello@gambitschool.com with your team size for seats, a company invoice and progress reporting.'],
      ['How long does it take?', 'About eight hours in short lessons, self-paced.'],
      ['Do I get a certificate?', 'Yes, one for each course you pass, which you can log as CPD.']
    ],
    close: { h: 'Better agreements, <em>fewer fights</em>', p: 'Start with the free lesson. If it doesn\'t change how you run your next pay conversation, you\'ve lost ten minutes.' },
    related: ['sales', 'founders', 'negotiation-skills'],
    guides: ['negotiating-with-difficult-people', 'negotiation-styles', 'integrative-vs-distributive-negotiation', 'how-to-ask-for-a-pay-rise', 'negotiation-preparation-checklist', 'public-goods-game', 'stag-hunt', 'tit-for-tat-strategy', 'what-is-batna']
  },
  {
    slug: 'freelancers', anchor: 'negotiation for freelancers', bundle: 'freelancer-track', piece: 'pawn',
    title: 'How to Negotiate as a Freelancer: Rates and Scope | Gambit',
    description: 'Negotiation training for freelancers: set and raise your rates, handle discount requests and stop scope creep. Four courses, first lesson free.',
    eyebrow: 'For freelancers and consultants',
    h1: 'How to negotiate as a freelancer without <em>cutting your rate</em>',
    sub: 'Quote with confidence, answer "can you do it cheaper?", stop scope creep and raise your rates without losing clients. Four interactive courses on the negotiations every freelancer faces.',
    proof: ['4 courses', 'About 8 hours', '4 certificates', 'First lesson free'],
    pains: [
      { h: 'Clients push for discounts', p: 'Every discount lowers the anchor for the next project. You\'ll learn to trade instead of cut: a concession only in return for something you value.' },
      { h: 'Scope creeps, price doesn\'t', p: '"Just one more thing" adds up. You\'ll learn to price changes up front so extra work comes with extra pay, without souring the relationship.' },
      { h: 'Raising rates feels risky', p: 'You fear losing clients, so you never ask. You\'ll learn when you have the power to raise, how to frame it and what your walk-away really is.' }
    ],
    path: [
      { id: 'foundations', why: 'The free warm-up: incentives, payoffs and thinking a move ahead.' },
      { id: 'negotiation', why: 'Your best alternative, the zone of agreement and pricing when you\'re one of several bidders.' },
      { id: 'psychology', why: 'Anchoring your quote, framing your rate and answering common client tactics.' },
      { id: 'auctions', why: 'Competitive pitches are sealed bids: how much to shade your quote, and when winning means you priced too low.' },
      { id: 'game-plan', why: 'Prepare a big pitch or renewal, from the facts to the words you\'ll use.' }
    ],
    demo: {
      label: 'Try it: 30 seconds',
      q: 'A client wants a 20-day project at your £600 day rate but asks for 10% off. Which answer costs you least?',
      options: [
        { t: 'Agree to £540 a day', why: 'You lose £1,200 now, and £540 becomes the anchor for every future project with this client, and anyone they refer.' },
        { t: 'Keep £600, but take 10% off if they book all 20 days upfront and pay in 14 days', ok: true, why: 'Right. Never give a concession without getting one. Your headline rate stays intact, and you get certainty and cash flow in return. That\'s trading from the Bargaining Power course.' },
        { t: 'Refuse any change and say it\'s non-negotiable', why: 'Sometimes right, but a flat no ignores trades that cost you little. A smart trade keeps the rate and the client.' }
      ]
    },
    forYou: ['Freelancers in design, writing, development, marketing and more', 'Independent consultants and contractors pricing day rates and projects', 'Anyone about to raise their rates or renegotiate a retainer'],
    faq: [
      ['How do I negotiate a freelance rate?', 'Know your walk-away first, quote from your own number rather than the client\'s budget, and trade any concession for something you value, like a bigger booking or faster payment. Our free guide on raising freelance rates goes step by step.'],
      ['How do I handle "can you do it cheaper?"', 'Ask what would make it work for them, then offer a smaller scope or a trade instead of a lower rate. The psychology course covers this and other common tactics.'],
      ['How long does it take?', 'About eight hours in short lessons, so you can fit it between client work.'],
      ['Is it tax deductible?', 'Training that maintains or improves skills for your existing work is often an allowable business expense in the UK. Check with your accountant for your situation.'],
      ['Do I get a certificate?', 'Yes, one for each course you pass.']
    ],
    close: { h: 'One held rate <em>pays for this</em>', p: 'Start with the free lesson. Keeping £60 a day on one 20-day project is £1,200.' },
    related: ['negotiation-skills', 'sales', 'founders'],
    guides: ['how-to-raise-freelance-rates', 'anchoring-in-negotiation', 'first-offer-in-negotiation', 'reservation-price', 'when-to-walk-away', 'negotiation-tactics-and-counters', 'what-is-batna', 'schelling-focal-point']
  }

];

// Finance timelines. Each stage: title, one-line summary, detail, who does what, and an icon key.
// Plain English, no rates, no speed promises. Timescales vary deal by deal.

export const TIMELINES = [
  {
    slug: 'bridging', name: 'Bridging', product: '/products/bridging-finance', productName: 'bridging loans', ptype: 'bridging-finance',
    intro: 'A bridge buys you time to act fast, add value and move on.',
    stages: [
      { icon: 'find', t: 'You find the deal', s: 'An auction lot, a below-market buy or a chain to break.', d: 'Send it over before you commit. We look at the price, the property and how you plan to get out.', you: 'Share the details and your plan', us: 'Test the numbers and the exit' },
      { icon: 'plan', t: 'Terms in principle', s: 'We match the deal to lenders and agree terms in principle.', d: 'You see the loan, the costs and the conditions in writing before you pay anything. Terms in principle are not a formal offer.', you: 'Decide if the terms work for you', us: 'Shortlist lenders and agree terms' },
      { icon: 'check', t: 'Valuation and legals', s: 'The lender values the property and both solicitors get to work.', d: 'This is where most delays happen, so we chase the valuer, the lender and the solicitors every step of the way.', you: 'Pay the valuation and instruct a solicitor', us: 'Chase every party, every day' },
      { icon: 'key', t: 'Funds released', s: 'The lender releases the money and you complete.', d: 'Interest is usually added to the loan, held back at the start or paid monthly. You will know which before you sign.', you: 'Sign and complete', us: 'Check the offer and the completion figures' },
      { icon: 'build', t: 'Add value', s: 'Refurbish, convert, get planning or let the property.', d: 'Whatever the plan, we keep in touch and keep an eye on the dates on your loan.', you: 'Run the works or the letting', us: 'Track your term and next steps' },
      { icon: 'exit', t: 'The exit', s: 'Refinance onto a longer-term mortgage, or sell.', d: 'We start lining up your refinance on day one, not in the last month of the bridge.', you: 'Choose refinance or sale', us: 'Arrange the refinance and repay the bridge' },
    ],
  },
  {
    slug: 'auction', name: 'Auction', product: '/products/auction-finance', productName: 'auction finance', ptype: 'auction-finance',
    intro: 'At auction the deadline is fixed the moment the hammer falls, so the finance has to be ready first.',
    stages: [
      { icon: 'find', t: 'Pick your lot', s: 'You find a lot you want to bid on.', d: 'Read the legal pack before you bid. Send us the lot and we check it is something lenders will fund.', you: 'Get the legal pack', us: 'Check the lot works for lenders' },
      { icon: 'plan', t: 'Terms before you bid', s: 'We agree terms in principle, so you know what you can borrow.', d: 'It helps you set a sensible maximum bid. Terms in principle are not a formal offer and depend on valuation and the lender\'s checks.', you: 'Set your maximum bid', us: 'Line up a lender and terms' },
      { icon: 'gavel', t: 'Win the lot', s: 'The hammer falls and you are legally committed.', d: 'You usually pay a deposit on the day, and the legal pack sets the completion deadline. Check it before you bid.', you: 'Pay the deposit and send the contract', us: 'Start the application straight away' },
      { icon: 'check', t: 'Valuation and legals', s: 'The valuer and solicitors work to the auction deadline.', d: 'We chase every party daily, because missing an auction deadline can cost you your deposit.', you: 'Have your solicitor ready', us: 'Chase the valuer, lender and solicitors' },
      { icon: 'key', t: 'Complete on time', s: 'The lender releases the funds and you complete.', d: 'We check the completion figures with your solicitor so nothing holds up the money on the day.', you: 'Sign and complete', us: 'Check the offer and the figures' },
      { icon: 'exit', t: 'Next move', s: 'Refurbish, refinance onto a mortgage, or sell.', d: 'Most auction bridges are short-term, so we start planning your exit as soon as you win the lot.', you: 'Run your plan for the property', us: 'Line up the refinance or track the sale' },
    ],
  },
  {
    slug: 'refurbishment', name: 'Refurbishment', product: '/products/refurbishment-finance', productName: 'refurbishment finance', ptype: 'refurbishment-finance',
    intro: 'Refurbishment finance can fund the purchase and the works, then you refinance on the improved value.',
    stages: [
      { icon: 'find', t: 'Find the property', s: 'A property that needs work and has room to add value.', d: 'Send us the price, the condition and what you plan to do. We tell you straight if the numbers work.', you: 'Share the deal and your plans', us: 'Test the numbers and the exit' },
      { icon: 'plans', t: 'Plan and price the works', s: 'A schedule of works with costs, line by line.', d: 'Lenders treat light works (kitchens, bathrooms, decoration) differently from heavy works (structural changes, extensions, conversions).', you: 'Prepare the schedule and quotes', us: 'Match the works to the right lenders' },
      { icon: 'check', t: 'Valuation now and after', s: 'The valuer gives a value today and once the works are done.', d: 'The value after works shapes how much you can borrow and your refinance, so the schedule needs to be realistic.', you: 'Give the valuer access', us: 'Brief the valuer and chase the report' },
      { icon: 'key', t: 'Complete and start', s: 'The lender releases the purchase funds and you complete.', d: 'Some lenders release part of the works money at the start. Many release it in stages as the work is done.', you: 'Complete and get started', us: 'Check the offer and the completion figures' },
      { icon: 'build', t: 'Works funded in stages', s: 'Works money is released as each stage is finished.', d: 'Many lenders pay in arrears after a monitoring visit, so plan your cash flow for each stage.', you: 'Run the works', us: 'Arrange each release of funds' },
      { icon: 'exit', t: 'The exit', s: 'Refinance on the new value, or sell.', d: 'We start lining up your refinance early, so it is ready when the works are signed off.', you: 'Choose refinance or sale', us: 'Arrange the refinance and repay the loan' },
    ],
  },
  {
    slug: 'development', name: 'Development', product: '/products/development-finance', productName: 'development finance', ptype: 'development-finance',
    intro: 'Development finance is released in stages as you build, checked by a monitoring surveyor.',
    stages: [
      { icon: 'plans', t: 'Site and planning', s: 'The site, the planning permission and your team.', d: 'Lenders look at the planning, the build costs, your experience and your contractor before anything else.', you: 'Share plans, costs and your team', us: 'Test the scheme and the numbers' },
      { icon: 'plan', t: 'Appraisal and terms', s: 'We present the scheme to lenders and agree terms in principle.', d: 'Terms set how much of the costs and the end value the lender will fund. They are not a formal offer.', you: 'Decide if the terms work for you', us: 'Shortlist lenders and agree terms' },
      { icon: 'survey', t: 'Valuation and monitoring', s: 'A valuer and the lender\'s monitoring surveyor review the scheme.', d: 'The monitoring surveyor checks the costs and the programme before the loan starts and at every stage after.', you: 'Provide drawings, costs and contracts', us: 'Chase reports and answer queries' },
      { icon: 'key', t: 'Site funded', s: 'The loan completes and the first funds are released.', d: 'Depending on the lender, the first release can cover part of the land cost as well as early works.', you: 'Complete and start on site', us: 'Check the offer and the first release' },
      { icon: 'draw', t: 'Drawdowns as you build', s: 'Funds are released in stages as the build progresses.', d: 'Each release usually follows a monitoring visit, so keep your programme and paperwork up to date.', you: 'Build and request each drawdown', us: 'Keep each release moving' },
      { icon: 'exit', t: 'The exit', s: 'Sell the units, or refinance onto a development exit or term loan.', d: 'We plan the exit from the start, and can arrange exit finance so you are not forced to sell in a hurry.', you: 'Sell or let the units', us: 'Arrange the exit finance' },
    ],
  },
  {
    slug: 'btl', name: 'Buy-to-let', product: '/products/btl-mortgages', productName: 'buy-to-let mortgages', ptype: 'btl-mortgages',
    intro: 'A buy-to-let mortgage is based mainly on the rent the property earns.',
    stages: [
      { icon: 'find', t: 'Find the property', s: 'A rental, or one you already own and want to refinance.', d: 'Tell us the price or value, the expected rent and whether you are buying personally or through a company.', you: 'Share the property and the rent', us: 'Check the rent covers the loan' },
      { icon: 'tenant', t: 'Rent and affordability', s: 'Lenders test the rent against the mortgage payment.', d: 'They use a stress test called the rental cover, or ICR. It varies between lenders and between personal and company buyers.', you: 'Confirm your income and ownership plans', us: 'Find lenders whose tests your deal meets' },
      { icon: 'plan', t: 'Agreement and application', s: 'An agreement in principle, then a full application.', d: 'You get our recommendation and costs in writing before anything is submitted.', you: 'Send your documents', us: 'Package and submit the application' },
      { icon: 'check', t: 'Valuation and offer', s: 'The lender values the property and its rent, then makes an offer.', d: 'If the valuation or rent comes in lower, we look at the options with you straight away.', you: 'Give the valuer access', us: 'Chase the valuation and the offer' },
      { icon: 'key', t: 'Complete and let', s: 'Your solicitor completes and the property is let.', d: 'We stay in touch through completion, so you know where things stand.', you: 'Complete and find tenants', us: 'Check the completion figures' },
      { icon: 'cycle', t: 'Review before it ends', s: 'We review your mortgage before the initial rate ends.', d: 'That gives you time to switch, remortgage or release equity for the next purchase.', you: 'Tell us your plans', us: 'Review the market for you' },
    ],
  },
  {
    slug: 'hmo', name: 'HMO', product: '/products/hmo-mortgages', productName: 'HMO mortgages', ptype: 'hmo-mortgages',
    intro: 'HMO lending looks at licensing, room rents and your experience, not just the property.',
    stages: [
      { icon: 'find', t: 'Find the property', s: 'An existing HMO, or a house you plan to convert.', d: 'Tell us the number of rooms, the rents and whether it is already licensed.', you: 'Share the property and the rooms', us: 'Check it works for HMO lenders' },
      { icon: 'licence', t: 'Licensing and planning', s: 'Check the licence, the planning position and the room sizes.', d: 'An Article 4 direction can mean you need planning permission to convert. Your council sets the licence rules.', you: 'Confirm licence and planning', us: 'Match lenders to the set-up' },
      { icon: 'tenant', t: 'Room rents and the numbers', s: 'Lenders look at the rent per room and your experience.', d: 'Some lenders want previous landlord or HMO experience. Others will lend to first-time HMO owners.', you: 'Share rents and your experience', us: 'Find the right lender for your profile' },
      { icon: 'check', t: 'Valuation basis', s: 'The valuer gives a bricks-and-mortar value, an investment value, or both.', d: 'An investment value is based on the income and can be higher for a well-run HMO. Not every lender uses it.', you: 'Give the valuer access and the rent roll', us: 'Brief the valuer and chase the report' },
      { icon: 'key', t: 'Complete and let', s: 'The mortgage completes and the rooms are let.', d: 'If you are converting, a bridge or refurbishment loan often comes first.', you: 'Complete and let the rooms', us: 'Check the offer and the figures' },
      { icon: 'exit', t: 'Refinance on the new value', s: 'Once it is converted and let, refinance on the new value.', d: 'We review your HMO mortgage before the initial rate ends, or when you are ready to release equity.', you: 'Tell us when it is let', us: 'Arrange the refinance' },
    ],
  },
  {
    slug: 'commercial', name: 'Commercial', product: '/products/commercial-finance', productName: 'commercial mortgages', ptype: 'commercial-finance',
    intro: 'Commercial lending looks at the property, the lease and the income behind it.',
    stages: [
      { icon: 'office', t: 'The property and its use', s: 'Shop, office, industrial or mixed-use.', d: 'Tell us whether you will run your own business from it or let it to tenants.', you: 'Share the property and its use', us: 'Check which lenders fit' },
      { icon: 'tenant', t: 'Lease and income', s: 'Lenders look at the lease, the tenant or your trading accounts.', d: 'For let property, the lease length and the tenant matter. For your own business, it is your accounts.', you: 'Send leases or accounts', us: 'Present the income to lenders' },
      { icon: 'plan', t: 'Terms in principle', s: 'We agree terms in principle with the right lender.', d: 'You see the loan, costs and conditions in writing first. Terms in principle are not a formal offer.', you: 'Decide if the terms work for you', us: 'Shortlist lenders and agree terms' },
      { icon: 'check', t: 'Valuation and legals', s: 'A commercial valuation and the legal work.', d: 'Commercial legal work often takes longer, so we keep every party moving.', you: 'Instruct a solicitor', us: 'Chase the valuer and the solicitors' },
      { icon: 'key', t: 'Complete', s: 'The lender releases the funds and you complete.', d: 'We check the completion figures with your solicitor before the day.', you: 'Sign and complete', us: 'Check the offer and the figures' },
      { icon: 'cycle', t: 'Review and grow', s: 'We review the loan before the initial rate or term ends.', d: 'That is also the time to look at releasing equity for your next purchase.', you: 'Tell us your plans', us: 'Review the market for you' },
    ],
  },
];

export const TIMELINE_FOR_PRODUCT = Object.fromEntries(TIMELINES.map((t) => [t.ptype, t.slug]));

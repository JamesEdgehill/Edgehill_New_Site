// Finance timelines. Each stage: title, one-line summary, detail, who does what, and an icon key.
// Plain English, no rates, no speed promises. Timescales vary deal by deal.

export const TIMELINES = [
  {
    slug: 'bridging',
    name: 'Bridging loan',
    product: '/products/bridging-finance',
    calc: '/calculators',
    live: true,
    intro: 'A bridge buys you time to act fast, add value and move on. This is how one runs with us, from the deal you find to the day you refinance or sell.',
    stages: [
      { icon: 'find', t: 'You find the deal', s: 'An auction lot, a below-market buy or a chain to break.', d: 'Send it over before you commit. We look at the price, the property and how you plan to get out.', you: 'Share the details and your plan', us: 'Test the numbers and the exit' },
      { icon: 'plan', t: 'Terms in principle', s: 'We match the deal to lenders and agree terms in principle.', d: 'You see the loan, the costs and the conditions in writing before you pay anything. Terms in principle are not a formal offer.', you: 'Decide if the terms work for you', us: 'Shortlist lenders and agree terms' },
      { icon: 'check', t: 'Valuation and legals', s: 'The lender values the property and both solicitors get to work.', d: 'This is where most delays happen, so we chase the valuer, the lender and the solicitors every step of the way.', you: 'Pay the valuation and instruct a solicitor', us: 'Chase every party, every day' },
      { icon: 'key', t: 'Funds released', s: 'The lender releases the money and you complete.', d: 'Interest is usually added to the loan, held back at the start or paid monthly. You will know which before you sign.', you: 'Sign and complete', us: 'Check the offer and the completion figures' },
      { icon: 'build', t: 'Add value', s: 'Refurbish, convert, get planning or let the property.', d: 'Whatever the plan, we keep in touch and keep an eye on the dates on your loan.', you: 'Run the works or the letting', us: 'Track your term and next steps' },
      { icon: 'exit', t: 'The exit', s: 'Refinance onto a longer-term mortgage, or sell.', d: 'We start lining up your refinance on day one, not in the last month of the bridge.', you: 'Choose refinance or sale', us: 'Arrange the refinance and repay the bridge' },
    ],
  },
  { slug: 'refurbishment', name: 'Refurbishment', live: false },
  { slug: 'development', name: 'Development', live: false },
  { slug: 'auction', name: 'Auction', live: false },
  { slug: 'btl-refinance', name: 'Buy-to-let refinance', live: false },
];

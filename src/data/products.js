// Product pages. Every figure here is in the compliance sign-off list.
// Rule: no rates, no LTV caps, no speed promises (James, 7 Dec 2026).

export const PRODUCTS = [
  {
    slug: 'auction-finance', name: 'Auction finance', short: 'Auction',
    line: 'Buy at auction with the money lined up before the hammer falls.',
    title: 'Finance that keeps up with an auction deadline',
    intro: [
      'Auctions usually give you 20 to 28 days to complete. A standard mortgage rarely moves that fast, so most investors use a bridging loan to buy, then refinance or sell.',
      'The key is having the funding agreed in principle before you bid. We look at the lot, the legal pack and your exit, then line up a lender who can work to the deadline.',
    ],
    who: [
      ['Investors buying unmortgageable lots', 'No kitchen, no bathroom or in poor condition'],
      ['Buyers of below market value lots', 'Buy well, refurbish, refinance'],
      ['Flippers', 'Light works and resale'],
      ['Mixed-use and unusual lots', 'Lenders who understand them'],
    ],
    how: [
      ['Send us the lot', 'Catalogue link, guide price and your plan for it.'],
      ['We read the legal pack with you', 'Special conditions, extra fees and anything a lender will query.'],
      ['Agreement in principle', 'We line up a lender before auction day, so you bid knowing which lender is ready. An agreement in principle is not a formal offer: the lender still needs a valuation and its usual checks.'],
      ['Win, then we run it', 'Valuation, legals and drawdown managed against the completion date.'],
    ],
    need: ['The lot number and legal pack', 'Your deposit and costs in place', 'Builder quotes if works are planned', 'Your exit: refinance or sale', 'ID and proof of address for each borrower'],
    looks: ['The legal pack, read before you bid', 'Your maximum bid worked out from end value, costs and finance', 'A clear exit', 'Your deposit and costs in place'],
    glance: [['Used for', 'Buying at auction'], ['Speed', 'Funding lined up before you bid'], ['Exit', 'Refinance or sale'], ['Borrower', 'Personal or limited company']],
    faqs: [
      ['Can I get finance arranged before the auction?', 'Yes, and you should. We can usually get agreement in principle on the lot before auction day, so you know which lender is lined up before you bid. It is not a formal offer: the loan still depends on the valuation and the lender checks.'],
      ['How do I work out my maximum bid?', 'Start with the end value, then take off your purchase costs, refurbishment, finance costs and the profit you need. Whatever is left is your ceiling. Never bid above it.'],
    ],
    related: ['refurbishment-finance', 'bridging-finance', 'btl-mortgages'],
  },
  {
    slug: 'bridging-finance', name: 'Bridging loans', short: 'Bridging',
    line: 'Short-term finance to buy fast, break a chain or unlock value, with the exit planned from day one.',
    title: 'Speed when a mortgage is too slow',
    intro: [
      'A bridging loan is short-term finance secured on property. It is used when you need to move faster than a mortgage allows, or when the property cannot be mortgaged yet.',
      'The most important part of any bridge is the exit. We plan how you will repay it, by refinance or sale, before you take it out.',
    ],
    who: [
      ['Investors buying quickly', 'Buy now, refinance later'],
      ['Chain breaks', 'Buy before you sell'],
      ['Below market value buyers', 'Lock in the discount'],
      ['Short lease flats', 'Fund the purchase and lease extension together'],
    ],
    how: [
      ['Tell us the deal', 'The property, the price, any works and how you plan to repay.'],
      ['Straight answer', 'Whether it works, what a lender will want and what it will cost over the full term.'],
      ['Terms and application', 'Indicative terms in writing, then we package and submit.'],
      ['Valuation to completion', 'We book the valuer, chase the legals and keep you updated until funds release.'],
    ],
    need: ['Property address and purchase price', 'Your exit plan and evidence it works', 'Schedule of works if you are refurbishing', 'Company details if buying through a company', 'ID, proof of address and bank statements'],
    looks: ['The property and its condition', 'Your exit, and evidence it works', 'Loan to value', 'Your experience and the deal numbers'],
    glance: [['Used for', 'Short-term purchases and chain breaks'], ['Interest', 'Retained, serviced or rolled up'], ['Exit', 'Refinance or sale'], ['Borrower', 'Personal or limited company']],
    faqs: [
      ['What is the real cost of a bridge?', 'It depends on how long you hold it, not just the headline rate. Ask for the cost at the minimum term and at the full term, including fees, before you commit.'],
      ['What is retained, serviced and rolled interest?', 'Retained interest is held back from the loan at the start. Serviced interest is paid monthly. Rolled interest is added to the loan and paid at the end. Each changes how much cash you receive on day one.'],
    ],
    related: ['auction-finance', 'refurbishment-finance', 'btl-mortgages'],
  },
  {
    slug: 'refurbishment-finance', name: 'Refurbishment finance', short: 'Refurbishment',
    line: 'Fund the purchase and the works, then refinance on the improved value.',
    title: 'Turn a tired property into a mortgageable one',
    intro: [
      'Refurbishment bridging funds the purchase and some or all of the works. Light refurbishment covers kitchens, bathrooms and decoration. Heavy refurbishment covers structural work, extensions and conversions.',
      'Works money is usually released in stages as each phase is completed and checked, so the order of works and your cash for the first phase matter.',
    ],
    who: [
      ['Light refurbishment', 'Cosmetic works and new kitchens or bathrooms'],
      ['Heavy refurbishment', 'Structural works and extensions'],
      ['HMO conversions', 'Adding rooms and licensing'],
      ['Flips', 'Buy, improve and sell'],
    ],
    how: [
      ['Send the deal and the works', 'Purchase price, schedule of works and the end value you expect.'],
      ['We check it stacks', 'End value against purchase, works, finance and your profit.'],
      ['Purchase funded, works in stages', 'The lender releases works money as each stage is signed off.'],
      ['Refinance or sell', 'We plan the exit before you start, so the bridge never becomes the problem.'],
    ],
    need: ['Itemised schedule of works and builder quotes', 'Comparables for the end value', 'Planning or building control where needed', 'Your experience with similar projects', 'ID, proof of address and bank statements'],
    looks: ['An itemised schedule of works and builder quotes', 'The end value, backed by comparables', 'Your experience with similar projects', 'Planning and building control where needed'],
    glance: [['Used for', 'Purchase plus works'], ['Works money', 'Released in stages'], ['Exit', 'Refinance or sale'], ['Key check', 'Schedule of works']],
    faqs: [
      ['How long a term should I choose?', 'Long enough for works, valuation and refinance, with room for delays. A term that is too short can force an expensive extension.'],
      ['Do I need to fund the first works myself?', 'Often yes. Many lenders release works money in arrears after each stage, so plan cash for the first phase.'],
    ],
    related: ['bridging-finance', 'btl-mortgages', 'hmo-mortgages'],
  },
  {
    slug: 'btl-mortgages', name: 'Buy-to-let mortgages', short: 'Buy-to-let',
    line: 'Personal and limited company buy-to-let, portfolio lending and refinancing off a bridge.',
    title: 'Long-term finance for rental property',
    intro: [
      'Buy-to-let mortgages are long-term loans for property you rent out. Many of our clients buy through a limited company, which opens up specialist lenders and different affordability rules.',
      'We also arrange the refinance out of a bridge, the most common next step after a refurbishment.',
    ],
    who: [
      ['Limited company landlords', 'SPVs and trading companies'],
      ['Portfolio landlords', 'Release equity for the next deal'],
      ['Investors leaving a bridge', 'Move from bridge to term'],
      ['First-time landlords', 'We tell you straight what is realistic'],
    ],
    how: [
      ['Tell us the property and rent', 'Value, rent, your plans and how you hold property today.'],
      ['We check the rental cover', 'Lenders test the rent against a stressed rate. Often that sets the loan, not the value.'],
      ['Application and valuation', 'Packaged, submitted and chased for you.'],
      ['Offer to completion', 'Legals managed through to drawdown.'],
    ],
    need: ['Property details and expected rent', 'Existing portfolio schedule if you have one', 'Company details and directors', 'Proof of deposit or equity', 'ID, proof of address and bank statements'],
    looks: ['Rental cover: rent against a stressed interest rate', 'Loan to value', 'Your portfolio and experience', 'Company structure and directors'],
    glance: [['Used for', 'Rental property'], ['Borrower', 'Personal or limited company'], ['Key check', 'Rental cover'], ['Often follows', 'A bridge or refurbishment']],
    faqs: [
      ['How long must I own a property before refinancing?', 'Many lenders want six months of ownership before lending on a higher value. Some will lend sooner, at a higher cost. We plan this before you buy.'],
      ['How does rental stress testing work?', 'Lenders check the rent covers the mortgage at a stressed interest rate, with a set margin. It often decides the maximum loan more than the value does.'],
    ],
    related: ['bridging-finance', 'hmo-mortgages', 'refurbishment-finance'],
  },
  {
    slug: 'hmo-mortgages', name: 'HMO mortgages', short: 'HMO',
    line: 'Finance for houses in multiple occupation, from small HMOs to large licensed properties.',
    title: 'Lending that understands multi-let',
    intro: [
      'HMO lending is specialist. The biggest question is how the property will be valued: as bricks and mortar, like a normal house, or commercially, based on its rental income.',
      'The gap between the two can be large enough to change whether a deal works, so we look at the valuation route before you buy.',
    ],
    who: [
      ['Small HMO landlords', 'Smaller shared houses'],
      ['Large HMO landlords', 'Larger licensed properties'],
      ['Converters', 'House to HMO with refurbishment finance'],
      ['Refinancers', 'Move to a commercial valuation where possible'],
    ],
    how: [
      ['Tell us the property', 'Rooms, rents, licence, planning and location.'],
      ['Valuation route first', 'We check whether a commercial valuation is realistic before anything else.'],
      ['Lender and valuer matched', 'Lenders and surveyors who value HMOs properly.'],
      ['Application to completion', 'Packaged, submitted and chased for you.'],
    ],
    need: ['Planning status or certificate of lawfulness', 'HMO licence and fire safety documents', 'Tenancy schedule and rental evidence', 'Floor plan with room sizes', 'ID, proof of address and bank statements'],
    looks: ['Planning status, including Article 4 areas', 'Licensing and fire safety', 'Layout, room sizes and amenities', 'Rental income and local yields'],
    glance: [['Used for', 'Multi-let property'], ['Valuation', 'Bricks and mortar or commercial'], ['Borrower', 'Personal or limited company'], ['Key check', 'Planning and licence']],
    faqs: [
      ['What decides a commercial valuation?', 'Mostly planning status, size, layout and the rental income. A commercial valuation works off rent and local yields, so lawful use and good evidence matter.'],
      ['Is a bigger HMO always better?', 'No. Durable, well-designed rooms that tenants stay in often beat squeezing in an extra room. Lenders and valuers look at quality and demand, not just room count.'],
    ],
    related: ['refurbishment-finance', 'btl-mortgages', 'commercial-finance'],
  },
  {
    slug: 'commercial-finance', name: 'Commercial mortgages', short: 'Commercial',
    line: 'For shops, offices, mixed-use buildings and trading businesses.',
    title: 'Finance for commercial and mixed-use property',
    intro: [
      'Commercial mortgages fund property used for business, or a mix of residential and commercial. Lenders look closely at the leases, the tenants and the income.',
      'A vacant commercial unit can limit what you can borrow. Securing a tenant first often improves the valuation and the terms.',
    ],
    who: [
      ['Mixed-use investors', 'Shop with flats above'],
      ['Commercial landlords', 'Let to business tenants'],
      ['Business owners', 'Buying your own premises'],
      ['Converters', 'Commercial to residential'],
    ],
    how: [
      ['Tell us the building and the income', 'Leases, tenants, use class and what you want to do.'],
      ['We look at it like a lender', 'Lease length, tenant strength and rent against local yields.'],
      ['Lender matched and terms agreed', 'Then packaged and submitted.'],
      ['Valuation and legals', 'Managed to completion.'],
    ],
    need: ['Leases and tenancy schedule', 'Rent roll and service charges', 'Business accounts if owner-occupied', 'Planning and use class', 'ID, proof of address and bank statements'],
    looks: ['Lease length and tenant strength', 'Rental income against local yields', 'Use class and planning', 'Condition and any vacant space'],
    glance: [['Used for', 'Commercial and mixed-use'], ['Valuation', 'Rent and local yield'], ['Borrower', 'Personal, company or trading business'], ['Key check', 'Leases and tenants']],
    faqs: [
      ['How is commercial property valued?', 'In simple terms, the rent divided by the local yield. A stronger tenant and a longer lease usually mean a better value.'],
      ['Can I borrow on a mixed-use building with an empty shop?', 'Sometimes, but the vacant space can reduce what lenders offer. Finding a tenant before refinancing often helps.'],
    ],
    related: ['development-finance', 'bridging-finance', 'btl-mortgages'],
  },
  {
    slug: 'development-finance', name: 'Development finance', short: 'Development',
    line: 'Ground-up schemes, conversions and blocks of flats, funded in stages as you build.',
    title: 'Funding that grows with your scheme',
    intro: [
      'Development finance funds the land or building and the construction costs, released in stages as the work is done. It is measured against the cost of the project and its gross development value: what it will be worth when finished.',
      'The strongest appraisals start with the end value, then work back through costs, finance and the profit you need, without trimming the profit to make a weak deal fit. One of our directors is a civil and structural engineer, so we read the drawings as well as the numbers.',
    ],
    who: [
      ['Ground-up developers', 'New build houses and flats'],
      ['Converters', 'Offices, barns and commercial to residential'],
      ['Block buyers', 'Including title splitting'],
      ['Land buyers', 'Conditional purchases and options'],
    ],
    how: [
      ['Send the appraisal', 'Site, planning, drawings, build costs and end values.'],
      ['We stress-test it', 'Costs, contingency, programme and exit, before a lender sees it.'],
      ['Facility agreed', 'Land or building funded, build costs released in stages against a monitoring surveyor.'],
      ['Build to exit', 'Drawdowns managed through to sale or refinance.'],
    ],
    need: ['Planning permission and drawings', 'Build cost plan and programme', 'Sales comparables for the end values', 'Your track record and professional team', 'ID, proof of address and bank statements'],
    looks: ['Loan to cost and loan to gross development value', 'Planning, drawings and build costs', 'Your track record and professional team', 'Contingency and a clear exit'],
    glance: [['Used for', 'New build and conversions'], ['Build money', 'Released in stages'], ['Exit', 'Sale or refinance'], ['Key check', 'Appraisal and team']],
    faqs: [
      ['What is loan to GDV?', 'The loan as a percentage of what the finished scheme will be worth. Each lender sets its own limit, and it often decides the size of the facility.'],
      ['Should I buy before planning is granted?', 'Often it is safer to buy conditional on planning, or use an option, so you are not holding land you cannot build on.'],
    ],
    related: ['refurbishment-finance', 'commercial-finance', 'bridging-finance'],
  },
];

export const STONES = ['#DCE5F5', '#BBDADC', '#9AD0C3', '#78C5A9', '#57BB90', '#36B077', '#108257'];
export const bySlug = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p]));

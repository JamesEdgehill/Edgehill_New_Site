// Calculator definitions: the fields shown on the page and how results are worked out.
// Every default is an EXAMPLE input for illustration, not a rate Edgehill offers.
import { calcBridging } from './bridging';
import { calcDevelopment } from './development';
import { calcBTL } from './btl';
import { calcPropertyTax } from './sdlt';
import { calcBrrHmo } from './brrHmo';
import { calcRefurbBridge } from './refurbBridge';

// show: 'field=value' hides the field unless that select has that value
export type Field =
  | { k: string; label: string; type: 'money' | 'pct' | 'num'; v: number; step?: number; hint?: string; show?: string }
  | { k: string; label: string; type: 'select'; v: string; options: [string, string][]; hint?: string; show?: string };

export type Row = [string, string, ('good' | 'bad' | 'key')?];
export interface Out { headline: [string, string][]; rows: Row[]; bar?: [string, number][]; note?: string; verdict?: [string, 'good' | 'bad'] }

export interface Calc { id: string; name: string; intro: string; product: string; fields: Field[]; run: (v: Record<string, any>) => Out }

const gbp = (n: number) => (n < 0 ? '-' : '') + '£' + Math.round(Math.abs(n)).toLocaleString('en-GB');
const pct = (n: number, d = 1) => n.toFixed(d) + '%';

export const CALCS: Calc[] = [
  {
    id: 'bridging', name: 'Bridging', product: 'bridging-finance',
    intro: 'See the true cost of a bridge over the full term, and how much cash you get on day one.',
    fields: [
      { k: 'price', label: 'Purchase price', type: 'money', v: 250000 },
      { k: 'ltv', label: 'Loan to value', type: 'pct', v: 70, step: 1 },
      { k: 'termMonths', label: 'Term (months)', type: 'num', v: 12 },
      { k: 'rateMonthlyPct', label: 'Interest rate (% a month)', type: 'pct', v: 0.85, step: 0.01, hint: 'Use the rate you have been quoted' },
      { k: 'arrangementPct', label: 'Arrangement fee', type: 'pct', v: 2, step: 0.1 },
      { k: 'exitPct', label: 'Exit fee', type: 'pct', v: 0, step: 0.1 },
      { k: 'otherFees', label: 'Other costs (valuation, legal, admin)', type: 'money', v: 3000 },
      { k: 'interestMethod', label: 'How interest is paid', type: 'select', v: 'Retained', options: [['Retained', 'Retained (held back at the start)'], ['Rolled', 'Rolled up (paid at the end)'], ['Serviced', 'Serviced (paid monthly)']] },
    ],
    run: (v) => {
      const r = calcBridging(v as any);
      return {
        headline: [['Total finance cost', gbp(r.totalFinanceCost)], ['Cash on day one', gbp(r.dayOneNet)], ['To repay at the end', gbp(r.redemption)]],
        rows: [['Gross loan', gbp(r.loan)], ['Interest over the term', gbp(r.interestTotal)], ...(v.interestMethod === 'Serviced' ? [['Monthly interest payment', gbp(r.monthlyPayment)] as Row] : []), ['Arrangement fee', gbp(r.arrFee)], ['Exit fee', gbp(r.exitFee)], ['Other costs', gbp(r.otherFees)]],
        bar: [['Interest', r.interestTotal], ['Arrangement fee', r.arrFee], ['Exit fee', r.exitFee], ['Other costs', r.otherFees]],
        note: 'Check the cost at the lender\'s minimum term as well as the full term. Many bridges charge a minimum number of months of interest.',
      };
    },
  },
  {
    id: 'refurb-bridge', name: 'Refurb bridge', product: 'refurbishment-finance',
    intro: 'Buy and do it up on a bridge: works, surveyor fees, finance cost, cash in and profit.',
    fields: [
      { k: 'refurbType', label: 'Type of refurb', type: 'select', v: 'heavy', options: [['light', 'Light refurb'], ['heavy', 'Heavy refurb']], hint: 'Light: you pay for the works. Heavy: the lender funds works in stages, usually for structural work, planning or building regs' },
      { k: 'price', label: 'Purchase price', type: 'money', v: 250000 },
      { k: 'buyingCosts', label: 'Stamp duty and buying costs', type: 'money', v: 15000, hint: 'Work out stamp duty on the Stamp duty tab' },
      { k: 'works', label: 'Build or works cost', type: 'money', v: 100000 },
      { k: 'contingencyPct', label: 'Contingency on the works', type: 'pct', v: 10, step: 1, hint: 'Paid by you if needed. 10% is a common allowance' },
      { k: 'gdv', label: 'Value after works (GDV)', type: 'money', v: 450000 },
      { k: 'ltv', label: 'Day-one loan to value', type: 'pct', v: 70, step: 1 },
      { k: 'worksFundedPct', label: 'Share of works the lender funds', type: 'pct', v: 100, step: 5, show: 'refurbType=heavy', hint: 'Paid in stages, after the work is done' },
      { k: 'ltgdvPct', label: 'Lender\'s loan to GDV limit', type: 'pct', v: 70, step: 1, show: 'refurbType=heavy' },
      { k: 'stages', label: 'Number of works stages', type: 'num', v: 4, show: 'refurbType=heavy' },
      { k: 'termMonths', label: 'Term (months)', type: 'num', v: 12 },
      { k: 'rateMonthlyPct', label: 'Interest rate (% a month)', type: 'pct', v: 0.9, step: 0.01, hint: 'Use the rate you have been quoted' },
      { k: 'arrangementPct', label: 'Arrangement fee', type: 'pct', v: 2, step: 0.1 },
      { k: 'exitPct', label: 'Exit fee', type: 'pct', v: 0, step: 0.1 },
      { k: 'valuationFee', label: 'Valuation fee', type: 'money', v: 0, hint: 'Leave at 0 for a typical fee for the value, or enter your quote' },
      { k: 'monitoringFee', label: 'Monitoring surveyor fees', type: 'money', v: 0, show: 'refurbType=heavy', hint: 'Leave at 0 for a typical fee for the works and stages, or enter your quote' },
      { k: 'drawdownFee', label: 'Lender fee per works stage', type: 'money', v: 150, show: 'refurbType=heavy' },
      { k: 'legalOther', label: 'Legal and other costs', type: 'money', v: 4000, hint: 'Your solicitor and the lender\'s, plus any admin fees' },
    ],
    run: (v) => {
      const r = calcRefurbBridge(v as any);
      const est = (b: boolean) => (b ? ' (typical, estimated)' : '');
      const rows: Row[] = [
        ['Day-one loan', gbp(r.dayOneLoan)],
        ...(r.heavy ? [['Works money from the lender', gbp(r.worksFunded)] as Row] : []),
        ['Works you pay for (including contingency)', gbp(r.worksYouFund)],
        ...(r.heavy && r.firstStageCash > 0 ? [['Cash to start the first stage, paid back at drawdown', gbp(r.firstStageCash)] as Row] : []),
        ['Arrangement fee (added to the loan)', gbp(r.arrFee)],
        ['Interest over the term (rolled up)', gbp(r.interest)],
        ['Exit fee', gbp(r.exitFee)],
        ['Valuation' + est(r.valuationEstimated), gbp(r.valuation)],
        ...(r.heavy ? [['Monitoring surveyor' + est(r.monitoringEstimated), gbp(r.monitoring)] as Row, ['Lender stage fees', gbp(r.drawdownFees)] as Row] : []),
        ['Legal and other costs', gbp(r.legalOther)],
        ['To repay at the end', gbp(r.redemption), 'key'],
        ...(r.heavy ? [['Loan to GDV', pct(r.ltgdv * 100)] as Row] : []),
        ['Total project cost', gbp(r.totalCost)],
        ['Margin on end value', pct(r.margin * 100)],
        ['Return on your cash', pct(r.returnOnCash * 100)],
      ];
      const verdict: [string, 'good' | 'bad'] = r.dayOneTooHigh
        ? ['The day-one loan alone goes over the lender\'s loan to GDV limit. Lower the day-one loan', 'bad']
        : r.capped
          ? [`The loan to GDV limit cuts the works money to ${gbp(r.worksFunded)}. You fund the other ${gbp(r.worksWanted - r.worksFunded)} yourself`, 'bad']
          : r.margin >= 0.2
            ? ['Margin of 20% or more on the end value', 'good']
            : ['Margin under 20% on the end value: little room if costs or timings slip', 'bad'];
      return {
        headline: [['Your cash in', gbp(r.cashIn)], ['Total finance cost', gbp(r.financeCost)], ['Profit if sold at the end value', gbp(r.profit)]],
        rows,
        bar: [['Purchase and buying costs', v.price + v.buyingCosts], ['Works', r.worksTotal], ['Finance and fees', r.financeCost], ['Profit', Math.max(0, r.profit)]],
        verdict,
        note: r.heavy
          ? 'Works money is paid in arrears: you pay for each stage first, then the lender pays it back once their surveyor signs it off. Interest on the works money is estimated on half of it being drawn over the term. Profit is before selling costs and tax.'
          : 'On a light refurb you pay for the works from your own cash, so the lender only lends against the purchase. Profit is before selling costs and tax.',
      };
    },
  },
  {
    id: 'development', name: 'Development', product: 'development-finance',
    intro: 'Stack a scheme: facility size, finance cost, profit and margin on GDV.',
    fields: [
      { k: 'gdv', label: 'End value (GDV)', type: 'money', v: 1200000 },
      { k: 'land', label: 'Land or building cost', type: 'money', v: 300000 },
      { k: 'build', label: 'Build cost', type: 'money', v: 500000 },
      { k: 'prof', label: 'Professional fees', type: 'money', v: 60000 },
      { k: 'contingencyPct', label: 'Contingency', type: 'pct', v: 10, step: 1 },
      { k: 'sales', label: 'Sales and legal costs', type: 'money', v: 25000 },
      { k: 'termMonths', label: 'Term (months)', type: 'num', v: 18 },
      { k: 'ratePaPct', label: 'Interest rate (% a year)', type: 'pct', v: 10, step: 0.1, hint: 'Use the rate you have been quoted' },
      { k: 'arrPct', label: 'Arrangement fee', type: 'pct', v: 2, step: 0.1 },
      { k: 'exitPct', label: 'Exit fee', type: 'pct', v: 1, step: 0.1 },
      { k: 'ltcPct', label: 'Lender\'s loan to cost limit', type: 'pct', v: 85, step: 1 },
      { k: 'ltgdvPct', label: 'Lender\'s loan to GDV limit', type: 'pct', v: 65, step: 1 },
    ],
    run: (v) => {
      const r = calcDevelopment(v as any);
      const m = r.marginOnGDV * 100;
      return {
        headline: [['Profit', gbp(r.profit)], ['Margin on GDV', pct(m)], ['Your cash in', gbp(r.equity)]],
        rows: [['Facility (including arrangement fee)', gbp(r.facility)], ['Interest (on average drawdown)', gbp(r.interest)], ['Lender fees', gbp(r.fees)], ['Total finance cost', gbp(r.financeTotal)], ['Total project cost', gbp(r.totalCost)], ['Return on your cash', pct(r.roce * 100)]],
        bar: [['Land', v.land], ['Build and fees', v.build + v.prof + (v.build + v.prof) * v.contingencyPct / 100], ['Finance', r.financeTotal], ['Sales', v.sales], ['Profit', Math.max(0, r.profit)]],
        verdict: m >= 20 ? ['Margin of 20% or more on GDV', 'good'] : ['Margin under 20% on GDV: worth a closer look at costs and price', 'bad'],
        note: 'Interest is estimated on half the facility being drawn on average, because build money is released in stages.',
      };
    },
  },
  {
    id: 'btl', name: 'Buy-to-let', product: 'btl-mortgages',
    intro: 'Monthly payment and the rental cover test lenders use to set the loan.',
    fields: [
      { k: 'value', label: 'Property value', type: 'money', v: 200000 },
      { k: 'ltv', label: 'Loan to value', type: 'pct', v: 75, step: 1 },
      { k: 'ratePaPct', label: 'Interest rate (% a year)', type: 'pct', v: 5.5, step: 0.05, hint: 'Use the rate you have been quoted' },
      { k: 'termYears', label: 'Term (years)', type: 'num', v: 25 },
      { k: 'repayment', label: 'Repayment type', type: 'select', v: 'InterestOnly', options: [['InterestOnly', 'Interest only'], ['Repayment', 'Capital and interest']] },
      { k: 'rent', label: 'Monthly rent', type: 'money', v: 1150 },
      { k: 'stressPct', label: 'Lender\'s stress rate (% a year)', type: 'pct', v: 5.5, step: 0.05 },
      { k: 'icrReq', label: 'Rental cover the lender needs', type: 'select', v: '1.25', options: [['1.25', '125% (often limited company)'], ['1.45', '145% (often personal, higher-rate taxpayer)']] },
      { k: 'fee', label: 'Lender fee', type: 'money', v: 1995 },
      { k: 'feeAdded', label: 'Add the fee to the loan?', type: 'select', v: 'yes', options: [['yes', 'Yes'], ['no', 'No']] },
    ],
    run: (v) => {
      const r = calcBTL({ ...v, feeAdded: v.feeAdded === 'yes' } as any);
      const need = parseFloat(v.icrReq);
      const pass = r.icr >= need;
      return {
        headline: [['Monthly payment', gbp(r.monthly)], ['Rental cover', pct(r.icr * 100, 0)], ['Loan', gbp(r.loan)]],
        rows: [['Monthly rent', gbp(v.rent)], ['Monthly cash after mortgage', gbp(v.rent - r.monthly)], ['Total interest over the term', gbp(r.totalInterest)], ['Rental cover needed', pct(need * 100, 0)]],
        verdict: pass ? ['Passes the rental cover test at these numbers', 'good'] : ['Fails the rental cover test: the loan may need to be smaller', 'bad'],
        note: 'Rental cover is the rent divided by the mortgage interest at the lender\'s stress rate. It often limits the loan more than the value does.',
      };
    },
  },
  {
    id: 'stamp-duty', name: 'Stamp duty', product: 'bridging-finance',
    intro: 'Stamp duty in England and Northern Ireland, LBTT in Scotland and LTT in Wales, plus a quick profit check.',
    fields: [
      { k: 'price', label: 'Purchase price', type: 'money', v: 250000 },
      { k: 'nation', label: 'Where is the property?', type: 'select', v: 'england', options: [['england', 'England or Northern Ireland'], ['scotland', 'Scotland'], ['wales', 'Wales']] },
      { k: 'buyerType', label: 'Who is buying?', type: 'select', v: 'additional', options: [['additional', 'Individual, additional property'], ['company', 'Limited company'], ['standard', 'Individual, only property']] },
      { k: 'nonResident', label: 'Non-UK resident? (England and NI only)', type: 'select', v: 'no', options: [['no', 'No'], ['yes', 'Yes']] },
      { k: 'refurb', label: 'Works budget (for the profit check)', type: 'money', v: 30000 },
      { k: 'sellPrice', label: 'Sale price or end value', type: 'money', v: 340000 },
      { k: 'other', label: 'Other costs (legal, finance)', type: 'money', v: 12000 },
    ],
    run: (v) => {
      const t = calcPropertyTax({ price: v.price, nation: v.nation, buyerType: v.buyerType, firstTimeBuyer: false, nonResident: v.nonResident === 'yes' && v.nation === 'england' });
      const name = v.nation === 'scotland' ? 'LBTT' : v.nation === 'wales' ? 'LTT' : 'Stamp duty';
      const costs = v.price + t.totalTax + v.refurb + v.other;
      const profit = v.sellPrice - costs;
      const margin = v.sellPrice > 0 ? (profit / v.sellPrice) * 100 : 0;
      const rows: Row[] = t.breakdown.map((b) => { const rr = Math.round(b.rate * 1000) / 10; return [`${pct(rr, rr % 1 ? 1 : 0)} on ${gbp(b.lower)} to ${b.upper === Infinity ? 'above' : gbp(b.upper)}`, gbp(b.taxDue)] as Row; });
      if (t.ads) rows.push(['Additional Dwelling Supplement (ADS)', gbp(t.ads)]);
      return {
        headline: [[name, gbp(t.totalTax)], ['Effective rate', pct(t.effectiveRate, 2)], ['Profit before tax', gbp(profit)]],
        rows: [...rows, ['Total costs in', gbp(costs), 'key'], ['Margin on sale price', pct(margin)]],
        verdict: margin >= 20 ? ['Margin of 20% or more on the sale price', 'good'] : ['Margin under 20%: little room if costs or timings slip', 'bad'],
        note: 'Rates checked December 2026. Reliefs and surcharges have conditions, so always confirm the figure with your solicitor.',
      };
    },
  },
  {
    id: 'brr-hmo', name: 'BRR HMO', product: 'hmo-mortgages',
    intro: 'Buy, refurbish, refinance an HMO: cash in, cash back out and monthly cashflow.',
    fields: [
      { k: 'purchasePrice', label: 'Purchase price', type: 'money', v: 180000 },
      { k: 'refurbCost', label: 'Refurbishment cost', type: 'money', v: 70000 },
      { k: 'numRooms', label: 'Number of rooms', type: 'num', v: 6 },
      { k: 'rentPerRoom', label: 'Rent per room (monthly)', type: 'money', v: 575 },
      { k: 'gdv', label: 'Value after works', type: 'money', v: 340000 },
      { k: 'bridgeLtvPct', label: 'Bridge loan to value', type: 'pct', v: 70, step: 1 },
      { k: 'bridgeRatePct', label: 'Bridge rate (% a month)', type: 'pct', v: 0.85, step: 0.01, hint: 'Use the rate you have been quoted' },
      { k: 'bridgeTermMonths', label: 'Bridge term (months)', type: 'num', v: 9 },
      { k: 'arrangementFeePct', label: 'Bridge arrangement fee', type: 'pct', v: 2, step: 0.1 },
      { k: 'brokerFee', label: 'Broker fee', type: 'money', v: 0 },
      { k: 'adminFee', label: 'Lender admin fee', type: 'money', v: 500 },
      { k: 'titleInsurance', label: 'Title insurance', type: 'money', v: 0 },
      { k: 'legalFees', label: 'Legal fees', type: 'money', v: 3000 },
      { k: 'hmoMortgageLtvPct', label: 'Mortgage loan to value', type: 'pct', v: 75, step: 1 },
      { k: 'hmoMortgageRatePct', label: 'Mortgage rate (% a year)', type: 'pct', v: 5.5, step: 0.05, hint: 'Use the rate you have been quoted' },
      { k: 'hmoStressRatePct', label: 'Lender\'s stress rate (% a year)', type: 'pct', v: 5.5, step: 0.05 },
      { k: 'icrRequirement', label: 'Rental cover needed', type: 'select', v: '1.25', options: [['1.25', '125%'], ['1.45', '145%']] },
    ],
    run: (v) => {
      const r = calcBrrHmo({ ...v, icrRequirement: parseFloat(v.icrRequirement) } as any);
      const left = -r.capitalRecycled;
      return {
        headline: [['Cash you put in', gbp(r.totalCapitalRequired)], [left > 0 ? 'Left in after refinance' : 'Pulled out after refinance', gbp(Math.abs(left))], ['Rent less mortgage, a month', gbp(r.monthlyCashflow)]],
        rows: [['Stamp duty (additional property, England)', gbp(r.stampDuty)], ['Bridge loan', gbp(r.grossBridgeLoan)], ['Bridge costs (interest and fees)', gbp(r.totalBridgeCost)], ['Total project cost', gbp(r.totalProjectCost)], ['Mortgage on refinance', gbp(r.hmoLoanAmount)], ['Monthly rent', gbp(r.monthlyRentalIncome)], ['Monthly mortgage (interest only)', gbp(r.hmoMonthlyPayment)], ['Gross yield on end value', pct(r.grossYield)], ['Rental cover', pct(r.icr * 100, 0)]],
        verdict: r.icrPass ? ['Passes the rental cover test at these numbers', 'good'] : ['Fails the rental cover test: the refinance may be smaller', 'bad'],
        note: 'Rent less mortgage is before bills, management, voids and repairs, which are large on an HMO. Assumes a commercial valuation at the value after works. Many HMOs are valued as a normal house instead, which changes everything. See our HMO valuation guide.',
      };
    },
  },
];

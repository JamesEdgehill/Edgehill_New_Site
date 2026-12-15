// ─── Refurbishment Bridging Calculator ───────────────────────────────────────
// Illustration only. Every default is an example input, not an Edgehill or lender rate.
//
// Light refurb: the lender advances a day-one loan against the purchase price.
//   You pay for the works yourself.
// Heavy refurb: the lender advances a day-one loan, then funds a share of the works
//   in stages, in arrears, after a monitoring surveyor signs off each stage.
//   The whole loan (day one + works + arrangement fee + rolled interest) is capped
//   by the lender's loan to GDV (end value) limit. If the cap bites, the works
//   money is reduced and you fund the difference.
//
// Interest: rolled up, simple monthly interest (the usual structure on refurb bridges).
//   Day-one loan: charged for the full term.
//   Works money: drawn evenly through the project, so on average half of it is
//   outstanding over the term.
// Arrangement fee: % of the day-one loan plus works money, added to the loan.
// Exit fee: % of the gross loan, paid at redemption.
//
// Surveyor fees, when left at 0, are estimated from typical UK market scales
// (researched Dec 2026, including VAT):
//   RICS valuation, on the higher of price and end value:
//     up to £250k £500 · up to £500k £700 · up to £1m £1,000 · above £1m 0.1% of value
//   Monitoring surveyor (heavy refurb only), by works cost:
//     up to £250k: initial report £500 + £300 a stage visit
//     up to £500k: initial report £750 + £400 a stage visit
//     above £500k: initial report £1,500 + £750 a stage visit
//   then + 20% VAT.

export interface RefurbInput {
  refurbType: 'light' | 'heavy';
  price: number;
  buyingCosts: number;
  works: number;
  contingencyPct: number;
  gdv: number;
  ltv: number;
  worksFundedPct: number;
  ltgdvPct: number;
  stages: number;
  termMonths: number;
  rateMonthlyPct: number;
  arrangementPct: number;
  exitPct: number;
  valuationFee: number;      // 0 = estimate
  monitoringFee: number;     // 0 = estimate
  drawdownFee: number;       // per stage, heavy only
  legalOther: number;
}

export interface RefurbResult {
  heavy: boolean;
  dayOneLoan: number;
  worksWanted: number;
  worksFunded: number;
  capped: boolean;
  dayOneTooHigh: boolean;
  worksTotal: number;        // works + contingency
  worksYouFund: number;
  firstStageCash: number;
  arrFee: number;
  interest: number;
  exitFee: number;
  valuation: number;
  valuationEstimated: boolean;
  monitoring: number;
  monitoringEstimated: boolean;
  drawdownFees: number;
  legalOther: number;
  grossLoan: number;
  redemption: number;
  ltgdv: number;
  financeCost: number;
  cashIn: number;
  totalCost: number;
  profit: number;
  margin: number;
  returnOnCash: number;
}

export function estimateValuation(value: number): number {
  if (value <= 0) return 0;
  if (value <= 250000) return 500;
  if (value <= 500000) return 700;
  if (value <= 1000000) return 1000;
  return Math.round(value * 0.001 / 50) * 50;
}

export function estimateMonitoring(works: number, stages: number): number {
  if (works <= 0) return 0;
  const n = Math.max(1, Math.round(stages));
  const [initial, visit] = works <= 250000 ? [500, 300] : works <= 500000 ? [750, 400] : [1500, 750];
  return Math.round((initial + visit * n) * 1.2);
}

export function calcRefurbBridge(v: RefurbInput): RefurbResult {
  const heavy = v.refurbType === 'heavy';
  const r = v.rateMonthlyPct / 100;
  const T = v.termMonths;
  const a = v.arrangementPct / 100;
  const worksTotal = v.works * (1 + v.contingencyPct / 100);
  const dayOneLoan = v.price * (v.ltv / 100);
  const worksWanted = heavy ? v.works * (v.worksFundedPct / 100) : 0;

  // Gross loan for a given works amount w:
  //   (dayOne + w)(1 + a) + r·T·(dayOne + w/2)
  const gross = (w: number) => (dayOneLoan + w) * (1 + a) + r * T * (dayOneLoan + w / 2);
  let worksFunded = worksWanted;
  let capped = false;
  let dayOneTooHigh = false;
  if (heavy && v.gdv > 0) {
    const cap = v.gdv * (v.ltgdvPct / 100);
    if (gross(worksFunded) > cap) {
      capped = true;
      const w = (cap - dayOneLoan * (1 + a + r * T)) / (1 + a + 0.5 * r * T);
      worksFunded = Math.max(0, Math.min(worksWanted, w));
      if (w < 0) dayOneTooHigh = true;
    }
  }

  const arrFee = (dayOneLoan + worksFunded) * a;
  const interest = r * T * (dayOneLoan + worksFunded / 2);
  const grossLoan = dayOneLoan + worksFunded + arrFee + interest;
  const exitFee = grossLoan * (v.exitPct / 100);
  const redemption = grossLoan + exitFee;

  const valuationEstimated = !v.valuationFee;
  const valuation = valuationEstimated ? estimateValuation(Math.max(v.price, v.gdv)) : v.valuationFee;
  const monitoringEstimated = heavy && !v.monitoringFee;
  const monitoring = heavy ? (monitoringEstimated ? estimateMonitoring(v.works, v.stages) : v.monitoringFee) : 0;
  const drawdownFees = heavy ? v.drawdownFee * Math.max(1, Math.round(v.stages)) : 0;

  const worksYouFund = Math.max(0, worksTotal - worksFunded);
  const firstStageCash = heavy && worksFunded > 0 ? worksFunded / Math.max(1, Math.round(v.stages)) : 0;

  // Cash in: everything you pay before the sale or refinance, less the day-one loan.
  // Works funded by the lender are paid back to you in arrears, so they are not your cash.
  const cashIn = v.price + v.buyingCosts + worksYouFund + valuation + monitoring + drawdownFees + v.legalOther - dayOneLoan;
  const financeCost = arrFee + interest + exitFee + valuation + monitoring + drawdownFees + v.legalOther;
  const totalCost = v.price + v.buyingCosts + worksTotal + financeCost;
  const profit = v.gdv - totalCost;
  const margin = v.gdv > 0 ? profit / v.gdv : 0;
  const returnOnCash = cashIn > 0 ? profit / cashIn : 0;
  const ltgdv = v.gdv > 0 ? grossLoan / v.gdv : 0;

  return {
    heavy, dayOneLoan, worksWanted, worksFunded, capped, dayOneTooHigh, worksTotal, worksYouFund, firstStageCash,
    arrFee, interest, exitFee, valuation, valuationEstimated, monitoring, monitoringEstimated, drawdownFees,
    legalOther: v.legalOther, grossLoan, redemption, ltgdv, financeCost, cashIn, totalCost, profit, margin, returnOnCash,
  };
}

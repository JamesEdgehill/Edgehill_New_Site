// ─── BRR HMO Bridging Finance Calculator ─────────────────────────────────────
// Buy-Refurbish-Refinance analysis for HMO deals with bridge-to-mortgage exit.
// All calculations are estimates only.

export interface BrrHmoInput {
  purchasePrice: number;
  refurbCost: number;
  numRooms: number;
  rentPerRoom: number;
  gdv: number;
  bridgeRatePct: number;      // % per month, e.g. 0.89
  bridgeLtvPct: number;       // e.g. 75
  bridgeTermMonths: number;   // e.g. 12
  arrangementFeePct: number;  // % of gross bridge loan, e.g. 2
  brokerFee: number;          // £ fixed
  adminFee: number;           // £ fixed
  titleInsurance: number;     // £ fixed
  legalFees: number;          // £ fixed
  hmoMortgageRatePct: number; // % p.a., e.g. 5.5
  hmoMortgageLtvPct: number;  // e.g. 75
  hmoStressRatePct: number;   // % p.a. for ICR test, e.g. 5.5
  icrRequirement: number;     // 1.25 personal / 1.45 ltd co
}

export interface BrrHmoResult {
  stampDuty: number;
  grossBridgeLoan: number;
  arrangementFee: number;
  interestOnBridge: number;
  totalFeesDeducted: number;
  dayOneNetLoan: number;
  totalCapitalRequired: number;
  totalProjectCost: number;
  monthlyRentalIncome: number;
  annualRentalIncome: number;
  hmoLoanAmount: number;
  hmoMonthlyPayment: number;
  icr: number;
  icrPass: boolean;
  capitalRecycled: number;
  monthlyCashflow: number;
  annualCashflow: number;
  grossYield: number;
  netYield: number;
  roce: number;
  totalBridgeCost: number;
}

// HRAD stamp duty bands for England as specified in brief
function calcHRADStampDuty(price: number): number {
  let tax = 0;
  if (price > 925000) tax += (price - 925000) * 0.15;
  if (price > 250000) tax += (Math.min(price, 925000) - 250000) * 0.10;
  if (price > 125000) tax += (Math.min(price, 250000) - 125000) * 0.07;
  tax += Math.min(price, 125000) * 0.05;
  return Math.round(tax);
}

export function calcBrrHmo(i: BrrHmoInput): BrrHmoResult {
  const stampDuty = calcHRADStampDuty(i.purchasePrice);

  const grossBridgeLoan = i.purchasePrice * i.bridgeLtvPct / 100;
  const arrangementFee = grossBridgeLoan * i.arrangementFeePct / 100;
  const interestOnBridge = grossBridgeLoan * (i.bridgeRatePct / 100) * i.bridgeTermMonths;
  const totalFeesDeducted = arrangementFee + i.brokerFee + i.adminFee + i.titleInsurance + interestOnBridge;
  const dayOneNetLoan = grossBridgeLoan - totalFeesDeducted;

  // Total cash the investor must bring to fund the deal
  const totalCapitalRequired = i.purchasePrice - dayOneNetLoan + i.refurbCost + stampDuty + i.legalFees;

  // All money that went into the project
  const totalProjectCost = i.purchasePrice + i.refurbCost + stampDuty + i.legalFees + totalFeesDeducted;

  const monthlyRentalIncome = i.numRooms * i.rentPerRoom;
  const annualRentalIncome = monthlyRentalIncome * 12;

  const hmoLoanAmount = i.gdv * i.hmoMortgageLtvPct / 100;
  const hmoMonthlyPayment = hmoLoanAmount * (i.hmoMortgageRatePct / 100) / 12;

  // ICR = annual rent / (loan * stress rate)
  const icr = hmoLoanAmount > 0
    ? annualRentalIncome / (hmoLoanAmount * i.hmoStressRatePct / 100)
    : 0;
  const icrPass = icr >= i.icrRequirement;

  const capitalRecycled = hmoLoanAmount - totalProjectCost;

  const monthlyCashflow = monthlyRentalIncome - hmoMonthlyPayment;
  const annualCashflow = monthlyCashflow * 12;

  const grossYield = i.gdv > 0 ? (annualRentalIncome / i.gdv) * 100 : 0;
  const netYield = i.gdv > 0 ? (annualCashflow / i.gdv) * 100 : 0;

  // ROCE uses total capital required as denominator
  const roce = totalCapitalRequired > 0 ? (annualCashflow / totalCapitalRequired) * 100 : 0;

  const totalBridgeCost = totalFeesDeducted;

  return {
    stampDuty,
    grossBridgeLoan,
    arrangementFee,
    interestOnBridge,
    totalFeesDeducted,
    dayOneNetLoan,
    totalCapitalRequired,
    totalProjectCost,
    monthlyRentalIncome,
    annualRentalIncome,
    hmoLoanAmount,
    hmoMonthlyPayment,
    icr,
    icrPass,
    capitalRecycled,
    monthlyCashflow,
    annualCashflow,
    grossYield,
    netYield,
    roce,
    totalBridgeCost,
  };
}

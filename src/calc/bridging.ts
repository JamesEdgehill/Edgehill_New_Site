// ─── Bridging Finance Calculator ─────────────────────────────────────────────
// Methodology: Simple Interest
//
// Core formulas:
//   LoanAmount       = Price × LTV
//   TotalInterest    = LoanAmount × (rate/100) × termMonths      (simple interest)
//   MonthlyInterest  = LoanAmount × (rate/100)
//
// Fee definitions:
//   arrFee    = arrangement fee (% of loan)
//   exitFee   = exit fee (% of loan)
//   otherFees = admin/broker costs (£)
//
// Interest method behaviour:
//   Retained  → ALL costs deducted upfront (interest + arr + exit + other)
//               dayOneNet  = loan − totalInterest − arrFee − exitFee − otherFees
//               redemption = loan  (nothing added at end)
//   Rolled Up → Fees deducted upfront; interest rolls into redemption
//               dayOneNet  = loan − arrFee − otherFees
//               redemption = loan + totalInterest  (fees NOT added to redemption)
//   Serviced  → Fees deducted upfront; interest paid monthly
//               dayOneNet  = loan − arrFee − otherFees
//               monthlyPayment = LoanAmount × rate  (paid each month, not in redemption)
//               redemption = loan  (nothing added at end)

export interface BridgingInput {
  price: number;
  ltv: number;
  termMonths: number;
  rateMonthlyPct: number;
  arrangementPct: number;
  exitPct: number;
  otherFees: number;
  interestMethod: 'Retained' | 'Serviced' | 'Rolled';
}

export interface BridgingResult {
  loan: number;
  interestTotal: number;
  monthlyPayment: number;   // Serviced: interest per month; 0 for other methods
  arrFee: number;
  exitFee: number;
  otherFees: number;        // passed through for transparent display
  dayOneNet: number;
  redemption: number;
  totalFinanceCost: number; // all costs: interest + arr + exit + other
}

export function calcBridging(input: BridgingInput): BridgingResult {
  const {
    price,
    ltv,
    termMonths,
    rateMonthlyPct,
    arrangementPct,
    exitPct,
    otherFees,
    interestMethod,
  } = input;

  // Guard — clamp to safe values so no NaN/negative leaks into outputs
  const safeLtv     = Math.max(0, Math.min(100, ltv      ?? 75));
  const safeRate    = Math.max(0, rateMonthlyPct          ?? 0);
  const safeTerm    = Math.max(0, termMonths              ?? 0);
  const safeOther   = Math.max(0, otherFees               ?? 0);
  const safeArrPct  = Math.max(0, arrangementPct          ?? 0);
  const safeExitPct = Math.max(0, exitPct                 ?? 0);

  // ── Core ─────────────────────────────────────────────────────────────────
  const loan         = price * (safeLtv / 100);
  const i            = safeRate / 100;
  const interestTotal  = loan * i * safeTerm;   // simple interest over full term
  const monthlyPayment = loan * i;              // used in Serviced method display

  // ── Fees ─────────────────────────────────────────────────────────────────
  const arrFee  = loan * (safeArrPct  / 100);   // upfront — deducted day 1
  const exitFee = loan * (safeExitPct / 100);   // deferred — paid at redemption

  // ── Interest method ───────────────────────────────────────────────────────
  let dayOneNet: number;
  let redemption: number;

  switch (interestMethod) {
    case 'Retained':
      // All costs (interest + arr + exit + other) deducted from day-1 advance
      // Nothing added at redemption — borrower repays gross loan only
      dayOneNet  = loan - interestTotal - arrFee - safeOther;
      redemption = loan + exitFee;   // exit fee is paid when the loan is repaid
      break;

    case 'Serviced':
      // Arr fee + other costs deducted upfront; interest paid monthly
      // Redemption = gross loan only (interest already paid monthly, no fees added)
      dayOneNet  = loan - arrFee - safeOther;
      redemption = loan + exitFee;   // exit fee is paid when the loan is repaid
      break;

    case 'Rolled':
      // Arr fee + other costs deducted upfront; interest rolls to redemption
      // Redemption = gross loan + interest + exit fee
      dayOneNet  = loan - arrFee - safeOther;
      redemption = loan + interestTotal + exitFee;
      break;

    default:
      dayOneNet  = loan - arrFee - safeOther;
      redemption = loan;
  }

  // ── Total finance cost ────────────────────────────────────────────────────
  const totalFinanceCost = interestTotal + arrFee + exitFee + safeOther;

  // ── Round to nearest pound at output — never during intermediate steps ────
  const r = Math.round;
  return {
    loan:             r(loan),
    interestTotal:    r(interestTotal),
    monthlyPayment:   r(monthlyPayment),
    arrFee:           r(arrFee),
    exitFee:          r(exitFee),
    otherFees:        r(safeOther),
    dayOneNet:        r(dayOneNet),
    redemption:       r(redemption),
    totalFinanceCost: r(totalFinanceCost),
  };
}

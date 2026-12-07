export interface BTLInput {
  value: number;
  ltv?: number;
  loan?: number;
  ratePaPct: number;
  termYears: number;
  repayment: 'InterestOnly' | 'Repayment';
  rent: number;
  stressPct: number;
  fee: number;
  feeAdded: boolean;
}

export interface BTLResult {
  loan: number;
  monthly: number;
  icr: number;
  totalInterest: number;
}

export function calcBTL(input: BTLInput): BTLResult {
  // Calculate loan amount
  const baseLoan = input.loan || (input.value * (input.ltv || 75) / 100);
  const loan = input.feeAdded ? baseLoan + input.fee : baseLoan;
  
  // Calculate monthly interest rate
  const monthlyRate = input.ratePaPct / 100 / 12;
  const totalMonths = input.termYears * 12;
  
  let monthly: number;
  let totalInterest: number;
  
  if (input.repayment === 'InterestOnly') {
    monthly = loan * monthlyRate;
    totalInterest = monthly * totalMonths;
  } else {
    // Repayment mortgage calculation
    if (monthlyRate === 0) {
      monthly = loan / totalMonths;
      totalInterest = 0;
    } else {
      monthly = loan * monthlyRate * Math.pow(1 + monthlyRate, totalMonths) / 
                (Math.pow(1 + monthlyRate, totalMonths) - 1);
      totalInterest = (monthly * totalMonths) - loan;
    }
  }
  
  // Calculate Interest Coverage Ratio using stress rate
  const stressMonthlyRate = input.stressPct / 100 / 12;
  const stressPayment = loan * stressMonthlyRate;
  const icr = stressPayment > 0 ? input.rent / stressPayment : 0;
  
  return {
    loan,
    monthly,
    icr,
    totalInterest
  };
}

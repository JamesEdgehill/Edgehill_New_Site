export interface DevelopmentInput {
  gdv: number;
  land: number;
  build: number;
  prof: number;
  contingencyPct: number;
  sales: number;
  termMonths: number;
  ratePaPct: number;
  arrPct: number;
  exitPct: number;
  ltcPct: number;
  ltgdvPct: number;
}

export interface DevelopmentResult {
  facility: number;
  interest: number;
  fees: number;
  financeTotal: number;
  totalCost: number;
  profit: number;
  marginOnGDV: number;
  roce: number;
  equity: number;
}

export function calcDevelopment(input: DevelopmentInput): DevelopmentResult {
  // Calculate contingency
  const contingency = (input.build + input.prof) * (input.contingencyPct / 100);
  
  // Calculate eligible costs
  const eligibleCost = input.land + input.build + input.prof + contingency;
  
  // Calculate facility based on LTC and LTGDV caps
  const ltcFacility = eligibleCost * (input.ltcPct / 100);
  const ltgdvFacility = input.gdv * (input.ltgdvPct / 100);
  const baseFacility = Math.min(ltcFacility, ltgdvFacility);
  
  // Add fees to facility
  const arrFee = baseFacility * (input.arrPct / 100);
  const exitFee = baseFacility * (input.exitPct / 100);
  const facility = baseFacility + arrFee;
  
  // Calculate interest (on average utilization of 50%)
  const interest = (facility * 0.5) * (input.ratePaPct / 100) * (input.termMonths / 12);
  
  // Calculate total costs
  const financeTotal = interest + arrFee + exitFee;
  const totalCost = input.land + input.build + input.prof + contingency + input.sales + financeTotal;
  
  // Calculate profit and returns
  const profit = input.gdv - totalCost;
  const marginOnGDV = profit / input.gdv;
  
  // Estimate equity injection
  const equity = totalCost - facility;
  const roce = equity > 0 ? profit / equity : 0;
  
  return {
    facility,
    interest,
    fees: arrFee + exitFee,
    financeTotal,
    totalCost,
    profit,
    marginOnGDV,
    roce,
    equity
  };
}

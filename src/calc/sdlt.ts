// ─── Property Transaction Tax Calculator ────────────────────────────────────
// England & NI : SDLT  (post-1 Apr 2025 rates)
// Scotland      : LBTT + ADS  (current bands; ADS 8% from 5 Dec 2024)
// Wales         : LTT  (main and higher-rate tables from 10 Oct 2022 / 11 Dec 2024)
//
// Methodology: progressive bands  →  Σ max(0, min(P, upper) − lower) × rate
// Internal calculations are unrounded; rounding applied only on final output fields.

export type Nation    = 'england' | 'scotland' | 'wales';
export type BuyerType = 'standard' | 'additional' | 'company';

export interface PropertyTaxInput {
  price:          number;
  nation:         Nation;
  buyerType:      BuyerType;
  firstTimeBuyer: boolean;
  nonResident?:   boolean;   // England/NI only; adds +2pp on all bands
}

export interface TaxBand {
  lower: number;
  upper: number;   // use Infinity for the unbounded final band
  rate:  number;   // as a decimal, e.g. 0.05 = 5%
}

export interface BandResult {
  lower:         number;
  upper:         number;
  rate:          number;
  taxableAmount: number;
  taxDue:        number;
}

export interface PropertyTaxResult {
  totalTax:      number;
  lbtt?:         number;   // Scotland: base LBTT before ADS
  ads?:          number;   // Scotland: Additional Dwelling Supplement
  breakdown:     BandResult[];
  effectiveRate: number;   // percentage, e.g. 1.6 means 1.6%
}

// ─── Progressive-band engine ──────────────────────────────────────────────────
function applyBands(
  price: number,
  bands: TaxBand[],
): { breakdown: BandResult[]; total: number } {
  let total = 0;
  const breakdown: BandResult[] = [];

  for (const band of bands) {
    if (price <= band.lower) break;
    const taxableAmount = Math.min(price, band.upper) - band.lower;
    if (taxableAmount <= 0) continue;
    const taxDue = taxableAmount * band.rate;
    total += taxDue;
    breakdown.push({ lower: band.lower, upper: band.upper, rate: band.rate, taxableAmount, taxDue });
  }

  return { breakdown, total };
}

// ─── ENGLAND & NORTHERN IRELAND — SDLT ───────────────────────────────────────
// Post-1 April 2025 standard residential rates
const SDLT_STANDARD: TaxBand[] = [
  { lower: 0,           upper: 125_000,   rate: 0.00 },
  { lower: 125_000,     upper: 250_000,   rate: 0.02 },
  { lower: 250_000,     upper: 925_000,   rate: 0.05 },
  { lower: 925_000,     upper: 1_500_000, rate: 0.10 },
  { lower: 1_500_000,   upper: Infinity,  rate: 0.12 },
];

// Higher Rates for Additional Dwellings (HRAD): standard bands + 5pp each
const SDLT_HRAD: TaxBand[] = SDLT_STANDARD.map(b => ({ ...b, rate: b.rate + 0.05 }));

// First-time buyer relief bands (only when price ≤ £500,000)
const SDLT_FTB: TaxBand[] = [
  { lower: 0,       upper: 300_000, rate: 0.00 },
  { lower: 300_000, upper: 500_000, rate: 0.05 },
];

function calcEnglandSDLT(input: PropertyTaxInput): PropertyTaxResult {
  const { price, buyerType, firstTimeBuyer, nonResident } = input;
  // Higher rates do not apply to purchases under £40,000
  const isHRAD = (buyerType === 'additional' || buyerType === 'company') && price >= 40_000;
  const nrSurcharge = nonResident ? 0.02 : 0;

  let bands: TaxBand[];
  if (!isHRAD && firstTimeBuyer && price <= 500_000) {
    // FTB relief: 0% to £300k, 5% to £500k
    bands = SDLT_FTB;
  } else if (isHRAD) {
    bands = SDLT_HRAD;
  } else {
    bands = SDLT_STANDARD;
  }

  // Non-resident surcharge: +2pp on every band
  if (nrSurcharge > 0) {
    bands = bands.map(b => ({ ...b, rate: b.rate + nrSurcharge }));
  }

  const { breakdown, total } = applyBands(price, bands);
  return {
    totalTax:      Math.round(total),
    breakdown,
    effectiveRate: price > 0 ? (total / price) * 100 : 0,
  };
}

// ─── SCOTLAND — LBTT + ADS ────────────────────────────────────────────────────
const LBTT_STANDARD: TaxBand[] = [
  { lower: 0,         upper: 145_000,   rate: 0.00 },
  { lower: 145_000,   upper: 250_000,   rate: 0.02 },
  { lower: 250_000,   upper: 325_000,   rate: 0.05 },
  { lower: 325_000,   upper: 750_000,   rate: 0.10 },
  { lower: 750_000,   upper: Infinity,  rate: 0.12 },
];

// First-time buyer relief: nil-rate band extended to £175,000
const LBTT_FTB: TaxBand[] = [
  { lower: 0,         upper: 175_000,   rate: 0.00 },
  { lower: 175_000,   upper: 250_000,   rate: 0.02 },
  { lower: 250_000,   upper: 325_000,   rate: 0.05 },
  { lower: 325_000,   upper: 750_000,   rate: 0.10 },
  { lower: 750_000,   upper: Infinity,  rate: 0.12 },
];

const ADS_RATE = 0.08; // 8% flat on full price (from 5 Dec 2024)

function calcScotlandLBTT(input: PropertyTaxInput): PropertyTaxResult {
  const { price, buyerType, firstTimeBuyer } = input;
  const isADS = (buyerType === 'additional' || buyerType === 'company') && price >= 40_000;
  const isFTB = firstTimeBuyer && !isADS;

  const bands = isFTB ? LBTT_FTB : LBTT_STANDARD;
  const { breakdown, total: lbttRaw } = applyBands(price, bands);

  const lbtt    = Math.round(lbttRaw);
  const ads     = isADS ? Math.round(price * ADS_RATE) : 0;
  const totalTax = lbtt + ads;

  return {
    totalTax,
    lbtt,
    ads,
    breakdown,
    effectiveRate: price > 0 ? (totalTax / price) * 100 : 0,
  };
}

// ─── WALES — LTT ─────────────────────────────────────────────────────────────
// Main residential rates (from 10 Oct 2022)
const LTT_MAIN: TaxBand[] = [
  { lower: 0,           upper: 225_000,   rate: 0.00  },
  { lower: 225_000,     upper: 400_000,   rate: 0.06  },
  { lower: 400_000,     upper: 750_000,   rate: 0.075 },
  { lower: 750_000,     upper: 1_500_000, rate: 0.10  },
  { lower: 1_500_000,   upper: Infinity,  rate: 0.12  },
];

// Higher residential rates (from 11 Dec 2024)
const LTT_HIGHER: TaxBand[] = [
  { lower: 0,           upper: 180_000,   rate: 0.05  },
  { lower: 180_000,     upper: 250_000,   rate: 0.085 },
  { lower: 250_000,     upper: 400_000,   rate: 0.10  },
  { lower: 400_000,     upper: 750_000,   rate: 0.125 },
  { lower: 750_000,     upper: 1_500_000, rate: 0.15  },
  { lower: 1_500_000,   upper: Infinity,  rate: 0.17  },
];

function calcWalesLTT(input: PropertyTaxInput): PropertyTaxResult {
  const { price, buyerType } = input;
  const isHigher = (buyerType === 'additional' || buyerType === 'company') && price >= 40_000;
  const bands = isHigher ? LTT_HIGHER : LTT_MAIN;
  const { breakdown, total } = applyBands(price, bands);
  return {
    totalTax:      Math.round(total),
    breakdown,
    effectiveRate: price > 0 ? (total / price) * 100 : 0,
  };
}

// ─── Main dispatch ────────────────────────────────────────────────────────────
export function calcPropertyTax(input: PropertyTaxInput): PropertyTaxResult {
  switch (input.nation) {
    case 'scotland': return calcScotlandLBTT(input);
    case 'wales':    return calcWalesLTT(input);
    default:         return calcEnglandSDLT(input);
  }
}

// ─── Legacy wrapper — keeps old call sites working ───────────────────────────
export function calcSDLT(
  price:          number,
  buyerType:      BuyerType,
  firstTimeBuyer: boolean = false,
): number {
  return calcPropertyTax({ price, nation: 'england', buyerType, firstTimeBuyer }).totalTax;
}

// ─── Profit assessment (unchanged) ───────────────────────────────────────────
export interface SdltBand {
  upTo: number | null;
  rate: number;
}

export interface SDLTConfig {
  standardBands: SdltBand[];
  additionalPropertySurcharge: number;
  companySurcharge: number;
  firstTimeBuyerThreshold: number;
}

export interface ProfitAssessmentInput {
  purchase:   number;
  refurb:     number;
  other:      number;
  sellPrice:  number;
  buyingPct:  number;
  sellingPct: number;
  sdlt:       number;
}

export interface ProfitAssessmentResult {
  totalCosts:   number;
  profit:       number;
  profitMargin: number;
}

export function profitAssessment(input: ProfitAssessmentInput): ProfitAssessmentResult {
  const buyingCosts  = input.purchase  * (input.buyingPct  / 100);
  const sellingCosts = input.sellPrice * (input.sellingPct / 100);
  const totalCosts   = input.purchase + input.sdlt + input.refurb + input.other + buyingCosts + sellingCosts;
  const profit       = input.sellPrice - totalCosts;
  const profitMargin = input.sellPrice > 0 ? (profit / input.sellPrice) * 100 : 0;
  return { totalCosts, profit, profitMargin };
}

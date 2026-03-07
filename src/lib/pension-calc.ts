// OMERS 2025/2026 baseline figures
export const BASELINE = {
  assets: 106, // $106B
  fundedRatio: 0.99, // 99%
  realDiscountRate: 0.037, // 3.70%
  liabilities: 106 / 0.99, // ~$107.07B
  annualContributions: 5.5, // ~$5.5B estimated annual contributions
};

export interface ProjectionYear {
  year: number;
  assets: number;
  liabilities: number;
  fundedRatio: number;
}

export function calculateProjection(
  marketReturn: number, // e.g. 0.07 for 7%
  inflationRate: number, // e.g. 0.02 for 2%
  contributionLevel: number, // multiplier, 1.0 = baseline
  years: number = 20
): ProjectionYear[] {
  const results: ProjectionYear[] = [];
  let assets = BASELINE.assets;
  let liabilities = BASELINE.liabilities;

  const currentYear = 2025;
  const contributions = BASELINE.annualContributions * contributionLevel;
  // Benefit payments grow with inflation
  let benefitPayments = 4.8; // ~$4.8B estimated annual benefit payments

  for (let i = 0; i <= years; i++) {
    const fundedRatio = assets / liabilities;
    results.push({
      year: currentYear + i,
      assets: Math.round(assets * 100) / 100,
      liabilities: Math.round(liabilities * 100) / 100,
      fundedRatio: Math.round(fundedRatio * 10000) / 10000,
    });

    if (i < years) {
      // Assets grow by market return, plus contributions, minus benefit payments
      assets = assets * (1 + marketReturn) + contributions - benefitPayments;
      // Liabilities grow by the real discount rate + inflation
      liabilities = liabilities * (1 + BASELINE.realDiscountRate + inflationRate);
      // Benefit payments grow with inflation
      benefitPayments = benefitPayments * (1 + inflationRate);
    }
  }

  return results;
}

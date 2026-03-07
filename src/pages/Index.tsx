import { useState, useMemo } from "react";
import { calculateProjection, BASELINE } from "@/lib/pension-calc";
import PensionSlider from "@/components/PensionSlider";
import ProjectionChart from "@/components/ProjectionChart";
import FundedRatioGauge from "@/components/FundedRatioGauge";
import { TrendingUp, Shield, BarChart3 } from "lucide-react";

const Index = () => {
  const [marketReturn, setMarketReturn] = useState(0.07);
  const [inflationRate, setInflationRate] = useState(0.02);
  const [contributionLevel, setContributionLevel] = useState(1.0);

  const projection = useMemo(
    () => calculateProjection(marketReturn, inflationRate, contributionLevel),
    [marketReturn, inflationRate, contributionLevel]
  );

  const finalYear = projection[projection.length - 1];
  const midYear = projection[10];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="bg-primary px-6 py-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3">
            <Shield className="h-7 w-7 text-primary-foreground/80" />
            <span className="text-lg font-bold tracking-wide text-primary-foreground">
              OMERS
            </span>
          </div>
        </div>
      </header>

      <section className="bg-primary px-6 pb-16 pt-10">
        <div className="mx-auto max-w-6xl">
          <p className="omers-section-label mb-3 text-primary-foreground/60">
            Actuarial Simulator
          </p>
          <h1 className="mb-4 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-5xl">
            The Pension
            <br />
            Health-Check
          </h1>
          <p className="max-w-xl text-lg text-primary-foreground/70">
            Play Chief Investment Officer. Adjust market assumptions and see how
            they impact OMERS' funded status over the next 20 years.
          </p>
          <div className="mt-8 flex gap-8">
            {[
              { value: `$${BASELINE.assets}B`, label: "Net Assets" },
              { value: `${(BASELINE.fundedRatio * 100).toFixed(0)}%`, label: "Funded Ratio" },
              { value: `${(BASELINE.realDiscountRate * 100).toFixed(2)}%`, label: "Discount Rate" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-primary-foreground">
                  {stat.value}
                </div>
                <div className="text-xs font-medium uppercase tracking-wider text-primary-foreground/50">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto -mt-8 max-w-6xl px-6 pb-20">
        <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
          {/* Controls Panel */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
            <div className="mb-6 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-accent" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                Assumptions
              </h2>
            </div>

            <div className="space-y-8">
              <PensionSlider
                label="Annual Market Return"
                value={marketReturn}
                onChange={setMarketReturn}
                min={-0.05}
                max={0.15}
                step={0.005}
                formatValue={(v) => `${(v * 100).toFixed(1)}%`}
                description="Expected average annual investment return"
              />

              <PensionSlider
                label="Inflation Rate"
                value={inflationRate}
                onChange={setInflationRate}
                min={0}
                max={0.08}
                step={0.005}
                formatValue={(v) => `${(v * 100).toFixed(1)}%`}
                description="Drives liability growth and benefit costs"
              />

              <PensionSlider
                label="Contribution Level"
                value={contributionLevel}
                onChange={setContributionLevel}
                min={0.5}
                max={1.5}
                step={0.05}
                formatValue={(v) => `${(v * 100).toFixed(0)}%`}
                description="Percentage of baseline contributions ($5.5B/yr)"
              />
            </div>

            <div className="mt-8 rounded-lg bg-secondary p-4">
              <p className="text-xs font-medium text-muted-foreground">
                Long-term math over short-term hype. This simulator uses real
                OMERS 2025 baseline figures to project future funded status.
              </p>
            </div>
          </div>

          {/* Chart + Results */}
          <div className="space-y-6">
            {/* Funded Ratio Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
                <FundedRatioGauge
                  ratio={midYear.fundedRatio}
                  year={midYear.year}
                />
              </div>
              <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
                <FundedRatioGauge
                  ratio={finalYear.fundedRatio}
                  year={finalYear.year}
                />
              </div>
            </div>

            {/* Chart */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <div className="mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-accent" />
                <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  20-Year Projection
                </h2>
              </div>
              <ProjectionChart data={projection} />
            </div>

            {/* Data Summary */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-foreground">
                Key Milestones
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      <th className="pb-3 pr-4">Year</th>
                      <th className="pb-3 pr-4">Assets</th>
                      <th className="pb-3 pr-4">Liabilities</th>
                      <th className="pb-3">Funded Ratio</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projection
                      .filter((_, i) => i % 5 === 0)
                      .map((row) => (
                        <tr
                          key={row.year}
                          className="border-b border-border/50"
                        >
                          <td className="py-3 pr-4 font-medium">{row.year}</td>
                          <td className="py-3 pr-4">${row.assets.toFixed(1)}B</td>
                          <td className="py-3 pr-4">${row.liabilities.toFixed(1)}B</td>
                          <td className="py-3">
                            <span
                              className={`font-semibold ${
                                row.fundedRatio >= 1
                                  ? "text-omers-success"
                                  : row.fundedRatio >= 0.9
                                  ? "text-omers-warning"
                                  : "text-omers-danger"
                              }`}
                            >
                              {(row.fundedRatio * 100).toFixed(1)}%
                            </span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary px-6 py-8">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs text-muted-foreground">
            This is a simulation tool for educational purposes only. It does not
            represent official OMERS projections or investment advice. Baseline
            data sourced from OMERS 2025 Annual Report.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

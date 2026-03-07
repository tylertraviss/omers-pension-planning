interface FundedRatioGaugeProps {
  ratio: number; // e.g. 0.99
  year: number;
}

const FundedRatioGauge = ({ ratio, year }: FundedRatioGaugeProps) => {
  const percentage = ratio * 100;
  const isHealthy = percentage >= 100;
  const isWarning = percentage >= 90 && percentage < 100;
  const isDanger = percentage < 90;

  const statusColor = isHealthy
    ? "text-omers-success"
    : isWarning
    ? "text-omers-warning"
    : "text-omers-danger";

  const statusBg = isHealthy
    ? "bg-omers-success/10"
    : isWarning
    ? "bg-omers-warning/10"
    : "bg-omers-danger/10";

  const statusLabel = isHealthy
    ? "Fully Funded"
    : isWarning
    ? "Watch"
    : "Underfunded";

  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-xs font-medium text-muted-foreground">
        Projected {year}
      </span>
      <span className={`text-5xl font-bold tracking-tight ${statusColor}`}>
        {percentage.toFixed(1)}%
      </span>
      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusBg} ${statusColor}`}
      >
        {statusLabel}
      </span>
    </div>
  );
};

export default FundedRatioGauge;

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  AreaChart,
} from "recharts";
import type { ProjectionYear } from "@/lib/pension-calc";

interface ProjectionChartProps {
  data: ProjectionYear[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
      <p className="mb-2 text-sm font-semibold text-foreground">Year {label}</p>
      {payload.map((entry: any) => (
        <p key={entry.name} className="text-sm" style={{ color: entry.color }}>
          {entry.name}: ${entry.value.toFixed(1)}B
        </p>
      ))}
      {payload[0] && payload[1] && (
        <p className="mt-1 border-t border-border pt-1 text-sm font-medium text-foreground">
          Funded Ratio: {((payload[0].value / payload[1].value) * 100).toFixed(1)}%
        </p>
      )}
    </div>
  );
};

const ProjectionChart = ({ data }: ProjectionChartProps) => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
        <defs>
          <linearGradient id="assetsGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(200, 80%, 40%)" stopOpacity={0.3} />
            <stop offset="100%" stopColor="hsl(200, 80%, 40%)" stopOpacity={0.05} />
          </linearGradient>
          <linearGradient id="liabilitiesGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(207, 100%, 15%)" stopOpacity={0.2} />
            <stop offset="100%" stopColor="hsl(207, 100%, 15%)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 20%, 90%)" />
        <XAxis
          dataKey="year"
          tick={{ fontSize: 12, fill: "hsl(210, 10%, 45%)" }}
          tickLine={false}
          axisLine={{ stroke: "hsl(210, 20%, 90%)" }}
        />
        <YAxis
          tick={{ fontSize: 12, fill: "hsl(210, 10%, 45%)" }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `$${v}B`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: 13, paddingTop: 16 }}
        />
        <Area
          type="monotone"
          dataKey="assets"
          name="Assets"
          stroke="hsl(200, 80%, 40%)"
          strokeWidth={2.5}
          fill="url(#assetsGradient)"
        />
        <Area
          type="monotone"
          dataKey="liabilities"
          name="Liabilities"
          stroke="hsl(207, 100%, 15%)"
          strokeWidth={2.5}
          strokeDasharray="6 3"
          fill="url(#liabilitiesGradient)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default ProjectionChart;

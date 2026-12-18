import { Area, CartesianGrid, ComposedChart, Line, XAxis, YAxis } from "recharts";
import { Card } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { regression, signed, withTrend } from "@/lib/series";

export default function TrendChart({
  title,
  subtitle,
  rows,
  color = "#0f766e",
  formatValue = (v) => v,
  trendUnit = "",
  domain,
  headline,
  height = 130,
}) {
  const reg = regression(rows);
  const data = withTrend(rows);
  const config = {
    value: { label: title, color },
    trend: { label: "Linear trend", color: "#94a3b8" },
  };

  return (
    <Card className="group flex flex-col overflow-hidden p-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">{title}</p>
          {subtitle ? <p className="truncate text-[9.5px] text-muted-foreground">{subtitle}</p> : null}
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-border/70 bg-muted/40 px-1.5 py-0.5 text-[9px] font-medium text-muted-foreground transition-colors duration-200 group-hover:border-white group-hover:bg-white/90">
          {signed(reg.slope, 2)} {trendUnit}/mo · R² {reg.r2.toFixed(2)}
        </span>
      </div>

      {headline ? (
        <p className="mt-0.5 text-lg font-semibold leading-none tabular-nums tracking-tight">{headline}</p>
      ) : null}

      <ChartContainer config={config} className="mt-1.5 aspect-auto w-full" style={{ height }}>
        <ComposedChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={4} tick={{ fontSize: 9 }} interval={1} />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={38}
            domain={domain ?? ["dataMin - 1", "dataMax + 1"]}
            tick={{ fontSize: 9 }}
            tickFormatter={formatValue}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="line" formatter={(v) => formatValue(v)} />}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="var(--color-value)"
            strokeWidth={1.8}
            fill="var(--color-value)"
            fillOpacity={0.09}
            dot={false}
            activeDot={{ r: 3 }}
          />
          <Line
            type="monotone"
            dataKey="trend"
            stroke="var(--color-trend)"
            strokeDasharray="5 4"
            strokeWidth={1.4}
            dot={false}
            activeDot={false}
          />
        </ComposedChart>
      </ChartContainer>
    </Card>
  );
}

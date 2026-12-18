import { Bar, CartesianGrid, ComposedChart, ReferenceLine, XAxis, YAxis } from "recharts";
import { Card } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export default function BarTrendChart({
  title,
  subtitle,
  rows,
  color = "#0f766e",
  formatValue = (v) => v,
  domain,
  target,
  targetLabel,
  headline,
  height = 130,
}) {
  const config = { value: { label: title, color } };

  return (
    <Card className="group flex flex-col overflow-hidden p-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">{title}</p>
          {subtitle ? <p className="truncate text-[9.5px] text-muted-foreground">{subtitle}</p> : null}
        </div>
        {target != null ? (
          <span className="shrink-0 whitespace-nowrap rounded-full border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[9px] font-medium text-amber-700">
            {targetLabel ?? `Target ${formatValue(target)}`}
          </span>
        ) : null}
      </div>

      {headline ? (
        <p className="mt-0.5 text-lg font-semibold leading-none tabular-nums tracking-tight">{headline}</p>
      ) : null}

      <ChartContainer config={config} className="mt-1.5 aspect-auto w-full" style={{ height }}>
        <ComposedChart data={rows} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={4} tick={{ fontSize: 9 }} interval={1} />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={38}
            domain={domain}
            tick={{ fontSize: 9 }}
            tickFormatter={formatValue}
          />
          <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" formatter={(v) => formatValue(v)} />} />
          <Bar dataKey="value" fill="var(--color-value)" radius={[3, 3, 0, 0]} maxBarSize={18} />
          {target != null ? <ReferenceLine y={target} stroke="#b45309" strokeDasharray="5 4" strokeWidth={1.3} /> : null}
        </ComposedChart>
      </ChartContainer>
    </Card>
  );
}

import { Cell, Pie, PieChart } from "recharts";
import { Card } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { PIE_COLORS } from "@/lib/series";

export default function MixDonut({ title, subtitle, data, centerLabel, centerValue }) {
  const config = Object.fromEntries(
    data.map((d, i) => [d.name, { label: d.name, color: PIE_COLORS[i % PIE_COLORS.length] }]),
  );

  return (
    <Card className="flex flex-col p-5">
      <p className="text-sm font-semibold tracking-tight text-foreground">{title}</p>
      {subtitle ? <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p> : null}

      <div className="mt-2 flex flex-1 flex-col items-center gap-4 sm:flex-row">
        <div className="relative w-[150px] shrink-0">
          <ChartContainer config={config} className="aspect-square w-full">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius="62%"
                outerRadius="96%"
                paddingAngle={1.5}
                stroke="hsl(var(--card))"
                strokeWidth={2}
              >
                {data.map((entry, i) => (
                  <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-semibold leading-none">{centerValue}</span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{centerLabel}</span>
          </div>
        </div>

        <ul className="grid w-full grid-cols-1 gap-1.5 text-xs sm:grid-cols-2 lg:grid-cols-1">
          {data.map((entry, i) => (
            <li key={entry.name} className="flex items-center justify-between gap-2">
              <span className="flex min-w-0 items-center gap-1.5">
                <span
                  className="h-2 w-2 shrink-0 rounded-[2px]"
                  style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }}
                />
                <span className="truncate text-muted-foreground">{entry.name}</span>
              </span>
              <span className="font-medium tabular-nums">{entry.share.toFixed(1)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

import { Line, LineChart } from "recharts";
import { ChartContainer } from "@/components/ui/chart";
import { regression, money, signed } from "@/lib/series";
import { cn } from "@/lib/utils";

export default function UnitSparkCard({ unit, selected, onSelect }) {
  const reg = regression(unit.revenue);
  const latest = unit.revenue[unit.revenue.length - 1].value;
  const color = reg.slope >= 0 ? "#0f766e" : "#b45309";
  const config = { value: { label: "Revenue", color } };

  return (
    <button
      type="button"
      onClick={() => onSelect(unit.name)}
      className={cn(
        "w-full rounded-xl border bg-card p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm",
        selected ? "border-foreground/30 ring-1 ring-foreground/10" : "border-border/70",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium leading-tight">{unit.name}</p>
          <p className="truncate text-[11px] text-muted-foreground">
            Tier {unit.tier} · {unit.country}
          </p>
        </div>
        <span
          className={cn(
            "shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums",
            reg.slope >= 0 ? "bg-teal-50 text-teal-700" : "bg-amber-50 text-amber-700",
          )}
        >
          {signed(reg.slope, 2)}
        </span>
      </div>

      <ChartContainer config={config} className="mt-2 aspect-auto h-[46px] w-full">
        <LineChart data={unit.revenue} margin={{ top: 4, right: 2, bottom: 4, left: 2 }}>
          <Line type="monotone" dataKey="value" stroke="var(--color-value)" strokeWidth={1.75} dot={false} />
        </LineChart>
      </ChartContainer>

      <div className="mt-1 flex items-baseline justify-between">
        <span className="text-sm font-semibold tabular-nums">{money(latest)}</span>
        <span className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">latest month</span>
      </div>
    </button>
  );
}

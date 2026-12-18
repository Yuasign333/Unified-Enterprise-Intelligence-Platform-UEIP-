import { Card } from "@/components/ui/card";
import { KPI_DEFS } from "@/lib/data";
import { unitKpiValues } from "@/lib/ops";

export default function KpiDefinitions({ unit, className }) {
  const values = unitKpiValues(unit);
  return (
    <Card className={className ? `shrink-0 overflow-hidden p-3 ${className}` : "shrink-0 overflow-hidden p-3"}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[11.5px] font-semibold tracking-tight">KPI definitions &amp; targets</p>
        <p className="truncate text-[9.5px] text-muted-foreground">Group Data Dictionary</p>
      </div>
      <table className="mt-1 w-full text-[9.5px]">
        <thead>
          <tr className="text-left text-[8.5px] uppercase tracking-wide text-muted-foreground">
            <th className="pb-0.5 font-medium">KPI</th>
            <th className="pb-0.5 text-right font-medium">Target</th>
            <th className="pb-0.5 text-right font-medium">{unit.name}</th>
          </tr>
        </thead>
        <tbody>
          {KPI_DEFS.map((def) => {
            const v = values[def.key];
            const ok = v !== null && (def.dir === "min" ? v >= def.target : v <= def.target);
            return (
              <tr
                key={def.key}
                className="border-t border-border/60 transition-colors duration-200 hover:bg-white/80"
                title={def.formula}
              >
                <td className="py-0.5 pr-2 font-medium">{def.label}</td>
                <td className="py-0.5 text-right tabular-nums text-muted-foreground">
                  {def.dir === "min" ? "≥" : "≤"}
                  {def.target}%
                </td>
                <td
                  className={`py-0.5 text-right font-semibold tabular-nums ${
                    v === null ? "text-muted-foreground/70" : ok ? "" : "text-orange-600"
                  }`}
                >
                  {v === null ? "N/A" : `${v.toFixed(1)}%`}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Card>
  );
}

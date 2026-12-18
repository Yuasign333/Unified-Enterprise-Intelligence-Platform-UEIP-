import KpiCard from "@/components/dash/KpiCard";
import { KPI_DEFS } from "@/lib/data";
import { kpiStat } from "@/lib/ops";
import { groupSeries, signed } from "@/lib/series";

const FIELD = { otif: "otd", scrap: "scrap", churn: "churn", margin: "margin" };

export default function KpiStrip() {
  return (
    <div className="grid shrink-0 grid-cols-2 gap-2.5 lg:grid-cols-4">
      {KPI_DEFS.map((def) => {
        const rows = groupSeries.map((m) => ({ month: m.month, value: m[FIELD[def.key]] }));
        const stat = kpiStat(rows, def);
        const dec = def.key === "scrap" ? 2 : 1;
        return (
          <KpiCard
            key={def.key}
            label={def.label}
            scope={def.scope}
            value={`${stat.value.toFixed(dec)}%`}
            targetText={`${def.dir === "min" ? "target ≥" : "target ≤"}${def.target}%`}
            onTarget={stat.onTarget}
            trend={stat.slope >= 0 ? "up" : "down"}
            note={`Fitted trend ${signed(stat.slope, 2)} pts/mo · ${stat.improving ? "improving" : "worsening"}`}
          />
        );
      })}
    </div>
  );
}

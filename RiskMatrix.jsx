import { Card } from "@/components/ui/card";
import { RISK_LABEL, riskCols, subsidiaries } from "@/lib/data";
import { cn } from "@/lib/utils";

const CELL = {
  L: "bg-emerald-400",
  M: "bg-yellow-300",
  C: "bg-orange-400",
  H: "bg-red-500",
};

export default function RiskMatrix({ className }) {
  return (
    <Card className={cn("flex flex-col overflow-hidden p-3", className)}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[11.5px] font-semibold tracking-tight">Subsidiary risk heatmap</p>
        <p className="truncate text-[9.5px] text-muted-foreground">3 dimensions each</p>
      </div>

      <div className="mt-2">
        <div className="grid grid-cols-[62px_repeat(3,minmax(0,1fr))] gap-1 pb-1 text-center text-[8.5px] uppercase leading-tight tracking-wide text-muted-foreground">
          <span />
          {riskCols.map((col) => (
            <span key={col}>{col}</span>
          ))}
        </div>
        {subsidiaries.map((unit) => (
          <div key={unit.name} className="mb-1 grid grid-cols-[62px_repeat(3,minmax(0,1fr))] items-center gap-1">
            <span className="truncate text-[10px] font-medium">{unit.name}</span>
            {unit.risk.map((level, i) => (
              <span
                key={`${unit.name}-${i}`}
                title={`${unit.name} · ${riskCols[i]}: ${RISK_LABEL[level]}`}
                className={cn(
                  "h-4 rounded transition-transform duration-200 ease-out hover:scale-110 hover:shadow-[0_4px_12px_-6px_rgba(15,42,74,0.6)]",
                  CELL[level],
                )}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-center gap-3 pt-2 text-[9px] text-muted-foreground">
        {Object.entries(RISK_LABEL).map(([key, label]) => (
          <span key={key} className="inline-flex items-center gap-1">
            <span className={cn("h-2 w-2 rounded-full", CELL[key])} />
            {label}
          </span>
        ))}
      </div>
    </Card>
  );
}

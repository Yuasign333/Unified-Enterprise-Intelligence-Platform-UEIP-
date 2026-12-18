import { Card } from "@/components/ui/card";
import { subsidiaries } from "@/lib/data";
import { cn } from "@/lib/utils";

const DOT = { fresh: "bg-emerald-500", aging: "bg-orange-400", stale: "bg-red-500" };

export default function FreshnessCard({ className }) {
  return (
    <Card className={cn("overflow-hidden p-3", className)}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[11.5px] font-semibold tracking-tight">Data freshness</p>
        <p className="truncate text-[9.5px] text-muted-foreground">Age of latest approved figure</p>
      </div>
      <ul className="mt-1.5 grid grid-cols-2 gap-x-3 gap-y-1">
        {subsidiaries.map((unit) => (
          <li key={unit.name} className="flex items-center justify-between gap-1 text-[10px]">
            <span className="inline-flex min-w-0 items-center gap-1">
              <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", DOT[unit.freshState])} />
              <span className="truncate">{unit.name}</span>
            </span>
            <span className="shrink-0 tabular-nums text-muted-foreground">{unit.fresh}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

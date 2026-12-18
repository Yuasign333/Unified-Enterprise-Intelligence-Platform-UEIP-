import { ArrowDown, ArrowUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function KpiCard({ label, scope, value, targetText, onTarget, trend, note }) {
  const Arrow = trend === "up" ? ArrowUp : ArrowDown;
  return (
    <Card className="p-3">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">{label}</p>
        <Arrow className={cn("h-3.5 w-3.5 shrink-0", onTarget ? "text-emerald-600" : "text-orange-500")} />
      </div>
      <div className="mt-1 flex items-end justify-between gap-2">
        <p className="text-2xl font-semibold leading-none tabular-nums tracking-tight">{value}</p>
        <span
          className={cn(
            "shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide",
            onTarget ? "bg-emerald-50 text-emerald-700" : "bg-orange-50 text-orange-700",
          )}
        >
          {onTarget ? "On target" : "Off target"}
        </span>
      </div>
      <p className="mt-1 truncate text-[10px] text-muted-foreground">
        {scope} · {targetText}
      </p>
      {note ? <p className="mt-1 border-t border-border/60 pt-1 text-[9.5px] leading-tight text-muted-foreground">{note}</p> : null}
    </Card>
  );
}

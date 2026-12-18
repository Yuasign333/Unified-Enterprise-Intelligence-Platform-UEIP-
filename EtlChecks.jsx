import { Card } from "@/components/ui/card";
import { ETL_CHECKS } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function EtlChecks({ unit }) {
  const held = unit.etl.includes("held");
  return (
    <Card className="shrink-0 overflow-hidden p-3">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[11.5px] font-semibold tracking-tight">Local data pipeline</p>
        <p className="truncate text-[9.5px] text-muted-foreground">Checks C1 to C4</p>
      </div>
      <div className="mt-1.5 grid grid-cols-4 gap-1">
        {ETL_CHECKS.map(([id, name, rule], i) => {
          const ok = unit.etl[i] === "pass";
          return (
            <div
              key={id}
              title={rule}
              className={cn(
                "rounded border px-1.5 py-1 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-sm",
                ok ? "border-emerald-200 bg-emerald-50 hover:border-emerald-300" : "border-orange-200 bg-orange-50 hover:border-orange-300",
              )}
            >
              <p className="truncate text-[9px] font-semibold">
                {id} {name}
              </p>
              <p className={cn("text-[8.5px] font-medium", ok ? "text-emerald-700" : "text-orange-700")}>
                {ok ? "Pass" : "Held"}
              </p>
            </div>
          );
        })}
      </div>
      <p className="mt-1.5 text-[9px] leading-snug text-muted-foreground">
        {held
          ? `Held locally, data owner alerted. Last approved figure (${unit.fresh} old) stays on the dashboard.`
          : "All checks passed. Prepared data moves to the DOAC sharing check (D1 to D7) below."}
      </p>
    </Card>
  );
}

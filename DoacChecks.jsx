import { Check, Minus, ShieldAlert } from "lucide-react";
import { Card } from "@/components/ui/card";
import { DOAC_CHECKS, DOAC_RESULTS, ETL_CHECKS } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function DoacChecks({ unit, className }) {
  const results = DOAC_RESULTS[unit.name] ?? [];
  const heldIndex = results.indexOf("held");
  // A batch held at the ETL checks never reaches MDM, the semantic layer or the sharing check.
  const heldEtlIndex = (unit.etl ?? []).indexOf("held");
  const notEvaluated = heldEtlIndex !== -1;
  const cleared = heldIndex === -1 && !notEvaluated;

  return (
    <Card className={cn("shrink-0 overflow-hidden p-3", className)}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[11.5px] font-semibold tracking-tight">
          Sharing check · DOAC <span className="font-normal text-muted-foreground">D1–D7</span>
        </p>
        <span
          className={cn(
            "shrink-0 rounded-full px-1.5 py-0.5 text-[8.5px] font-semibold uppercase tracking-wide",
            notEvaluated
              ? "bg-muted text-muted-foreground"
              : cleared
                ? "bg-emerald-500/12 text-emerald-700"
                : "bg-orange-500/12 text-orange-700",
          )}
        >
          {notEvaluated ? "Not evaluated" : cleared ? "Rules satisfied" : "Rules not satisfied"}
        </span>
      </div>

      <div className="mt-1.5 grid grid-cols-2 gap-1">
        {DOAC_CHECKS.map(([id, name, rule], i) => {
          const ok = !notEvaluated && results[i] === "pass";
          return (
            <div
              key={id}
              title={`${name} — ${rule}`}
              className={cn(
                "flex items-center gap-1 rounded-lg border px-1.5 py-0.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm",
                notEvaluated
                  ? "border-border/70 bg-muted/40 text-muted-foreground"
                  : ok
                    ? "border-emerald-200/80 bg-emerald-50/70 hover:border-emerald-300"
                    : "border-orange-200/80 bg-orange-50/70 hover:border-orange-300",
              )}
            >
              <span className="shrink-0 text-[8.5px] font-semibold tabular-nums text-muted-foreground">{id}</span>
              <span className="min-w-0 flex-1 truncate text-[9px] font-medium leading-tight">{name}</span>
              {notEvaluated ? (
                <Minus className="h-2.5 w-2.5 shrink-0 text-muted-foreground/60" />
              ) : ok ? (
                <Check className="h-2.5 w-2.5 shrink-0 text-emerald-600" />
              ) : (
                <ShieldAlert className="h-2.5 w-2.5 shrink-0 text-orange-600" />
              )}
            </div>
          );
        })}
      </div>

      <p className="mt-1.5 text-[9px] leading-snug text-muted-foreground">
        {notEvaluated
          ? `New batch held at ETL (${ETL_CHECKS[heldEtlIndex][0]}). Not sent to MDM or sharing check. Last approved figures (${unit.fresh} old) remain on the group platform.`
          : cleared
            ? "Approved KPIs and summaries passed to the group platform. Read-only, no raw records."
            : `${DOAC_CHECKS[heldIndex][0]} (${DOAC_CHECKS[heldIndex][1]}) not satisfied. Held locally for authorized review; the last approved figure stays on the dashboard.`}
      </p>
    </Card>
  );
}

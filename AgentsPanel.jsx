import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function AgentsPanel({ unit, className }) {
  const connected = unit.agents.filter((a) => a[2] === "connected").length;
  const local = unit.agents.length - connected;

  return (
    <Card className={cn("flex min-h-0 flex-col overflow-hidden p-3", className)}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[11.5px] font-semibold tracking-tight">Agents &amp; autonomy</p>
        <p className="truncate text-[9.5px] text-muted-foreground">
          {connected} connected · {local} local
        </p>
      </div>

      {unit.agents.length === 0 ? (
        <p className="mt-1.5 text-[9.5px] leading-snug text-muted-foreground">
          No AI agents. Contributes approved KPIs and business summaries, and receives group signals on a plain
          dashboard. No change to existing routines.
        </p>
      ) : (
        <ul className="mt-1 min-h-0 divide-y divide-border/60 overflow-hidden">
          {unit.agents.map(([name, kind, mode]) => (
            <li
              key={name}
              className="flex items-start justify-between gap-2 rounded-md px-1 py-1.5 transition-colors duration-200 hover:bg-white/80"
            >
              <div className="min-w-0">
                <p className="truncate text-[10.5px] font-medium leading-snug">{name}</p>
                <p className="truncate text-[9px] text-muted-foreground" title={kind}>
                  {kind}
                </p>
              </div>
              <span
                className={cn(
                  "mt-0.5 shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wide",
                  mode === "connected" ? "bg-emerald-50 text-emerald-700" : "bg-muted text-muted-foreground",
                )}
              >
                {mode === "connected" ? "Connected" : "Local"}
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-2">
        <p className="text-[8.5px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">Guardrails</p>
        <ul className="mt-1 grid gap-0.5 text-[9px] leading-snug text-muted-foreground">
          <li className="flex gap-1.5">
            <span className="text-emerald-600">·</span> Reads approved KPIs and business summaries only
          </li>
          <li className="flex gap-1.5">
            <span className="text-emerald-600">·</span> Drafts actions, a person reviews every output
          </li>
          <li className="flex gap-1.5">
            <span className="text-orange-500">·</span> No write access to source systems
          </li>
        </ul>
      </div>
    </Card>
  );
}

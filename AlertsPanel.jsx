import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const DOT = {
  High: "bg-red-500",
  Caution: "bg-orange-400",
  Moderate: "bg-yellow-400",
  Info: "bg-sky-500",
};

const CHIP = {
  Sent: "bg-[#0f2a4a]/10 text-[#0f2a4a]",
  Received: "bg-sky-500/10 text-sky-700",
  "Sent & received": "bg-violet-500/10 text-violet-700",
};

// Reasoning method the Manager Agent used for each alert (proposal R1 to R4).
const METHODS = {
  R1: { code: "R1", name: "Data analytics", note: "Trends and comparisons across approved measures", cls: "bg-emerald-500/10 text-emerald-700" },
  R2: { code: "R2", name: "Rules and search", note: "Deterministic matching and sharing checks", cls: "bg-sky-500/10 text-sky-700" },
  R3: { code: "R3", name: "Uncertainty", note: "Forecasts and probabilities, not certainties", cls: "bg-amber-500/10 text-amber-700" },
  R4: { code: "R4", name: "Competitive", note: "How others may respond, for example bids", cls: "bg-violet-500/10 text-violet-700" },
};

export default function AlertsPanel({ title, subtitle, alerts, unitName, className, action, status }) {
  const sent = alerts.filter((a) => a.direction?.toLowerCase().includes("sent")).length;
  const received = alerts.filter((a) => a.direction?.toLowerCase().includes("received")).length;

  return (
    <Card className={cn("flex min-h-0 flex-col overflow-hidden p-3", className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="min-w-0 text-[11.5px] font-semibold tracking-tight">{title}</p>
        <div className="flex shrink-0 items-center gap-1.5">
          {subtitle ? <p className="truncate text-[9.5px] text-muted-foreground">{subtitle}</p> : null}
          {action}
        </div>
      </div>

      {status}

      {unitName ? (
        <p className="mt-0.5 text-[9px] text-muted-foreground">
          {alerts.length} routed to {unitName} · {sent} sent · {received} received
        </p>
      ) : null}

      <ul className="mt-1.5 min-h-0 flex-1 space-y-1.5 overflow-hidden">
        {alerts.length === 0 ? (
          <li className="text-[10px] text-muted-foreground">No alerts routed here.</li>
        ) : null}
        {alerts.map((alert) => {
          const others = unitName ? (alert.solo ? [] : alert.to.filter((name) => name !== unitName)) : alert.to;
          const method = METHODS[alert.method] ?? METHODS.R1;
          return (
            <li
              key={alert.title}
              className="rounded-xl border border-white/70 bg-white/55 px-2 py-1.5 shadow-[0_1px_2px_rgba(15,42,74,0.05)] transition-[transform,box-shadow,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-white hover:bg-white/90 hover:shadow-[0_10px_22px_-14px_rgba(15,42,74,0.55)]"
            >
              <div className="flex items-start justify-between gap-1.5">
                <div className="flex min-w-0 items-start gap-1.5">
                  <span className={cn("mt-1 h-1.5 w-1.5 shrink-0 rounded-full", DOT[alert.level] ?? DOT.Info)} />
                  <p className="text-[10.5px] font-semibold leading-snug">{alert.title}</p>
                </div>
                {alert.direction ? (
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wide",
                      CHIP[alert.direction] ?? CHIP.Received,
                    )}
                  >
                    {alert.direction}
                  </span>
                ) : null}
              </div>
              <p className="mt-0.5 text-[9px] leading-snug text-muted-foreground">
                Source: {alert.source}
                {alert.source.startsWith("Manager Agent") ? null : " → Manager Agent"}{" "}
                {method ? (
                  <span
                    title={`${method.code} ${method.name} — ${method.note}`}
                    className={cn(
                      "inline-block cursor-help rounded-full px-1.5 py-0.5 align-middle text-[8px] font-semibold tracking-wide",
                      method.cls,
                    )}
                  >
                    {method.code} {method.name}
                  </span>
                ) : null}{" "}
                <span className="text-[8.5px]">· {alert.age}</span>
              </p>
              <p className="mt-0.5 max-h-[2.6em] overflow-hidden text-[9.5px] leading-snug text-muted-foreground">
                {alert.reason}
              </p>
              <p className="mt-0.5 truncate text-[8.5px] font-semibold uppercase tracking-wide text-muted-foreground">
                {alert.board ? "Board" : "Receiving"} ·{" "}
                {others.length === 0 ? "this unit only" : others.join(", ")}
              </p>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

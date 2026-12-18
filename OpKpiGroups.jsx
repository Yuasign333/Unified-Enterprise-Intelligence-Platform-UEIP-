import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function OpKpiGroups({ groups, className }) {
  return (
    <Card className={cn("flex min-h-0 flex-col overflow-hidden p-3", className)}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[11.5px] font-semibold tracking-tight">Measures behind each Board KPI</p>
        <p className="truncate text-[9.5px] text-muted-foreground">unit view</p>
      </div>
      <div className="mt-1.5 min-h-0 flex-1 space-y-1.5 overflow-hidden">
        {groups.map((group) => (
          <div
            key={group.dim}
            className="rounded-md bg-muted/50 px-2 py-1.5 transition-colors duration-200 hover:bg-white/80"
          >
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-foreground">{group.dim}</p>
              <p className="truncate text-[8.5px] text-muted-foreground">read with {group.reads}</p>
            </div>
            <div className="mt-1 grid grid-cols-2 gap-1">
              {group.items.map((item) => (
                <div key={item.label}>
                  <p className="truncate text-[8.5px] leading-tight text-muted-foreground">{item.label}</p>
                  {item.value === null ? (
                    <p className="text-[9.5px] font-medium leading-tight text-muted-foreground/70">N/A</p>
                  ) : (
                    <p
                      className={cn(
                        "text-[13px] font-semibold leading-tight tabular-nums",
                        item.good ? "text-foreground" : "text-orange-600",
                      )}
                    >
                      {item.value}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

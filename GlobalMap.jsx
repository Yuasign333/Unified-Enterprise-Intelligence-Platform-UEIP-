import { Suspense, lazy } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";

const GlobalMapInner = lazy(() => import("@/components/dash/GlobalMapInner"));

const LEGEND = [
  ["#0f2a4a", "Headquarters"],
  ["#c9a227", "Operating country"],
  ["#dc2626", "Risk alert"],
];

export default function GlobalMap() {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold tracking-tight">Global presence · 14 countries</p>
        <p className="text-[11px] text-muted-foreground">9 HQs · 5 further operating countries</p>
      </div>
      <div className="mt-3 overflow-hidden rounded-lg border border-border/60 bg-muted/40" style={{ height: 210 }}>
        <ClientOnly fallback={<div className="h-full w-full animate-pulse bg-muted" />}>
          <Suspense fallback={<div className="h-full w-full animate-pulse bg-muted" />}>
            <GlobalMapInner />
          </Suspense>
        </ClientOnly>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] text-muted-foreground">
        {LEGEND.map(([color, label]) => (
          <span key={label} className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
            {label}
          </span>
        ))}
      </div>
    </Card>
  );
}

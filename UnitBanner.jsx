import { Lock, Radio, ShieldCheck } from "lucide-react";

export default function UnitBanner({ unit }) {
  const connected = unit.agents.filter((a) => a[2] === "connected").length;
  return (
    <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-2xl bg-gradient-to-r from-[#0f2a4a] via-[#16406c] to-[#0f2a4a] px-3 py-2 text-white shadow-[0_12px_32px_-20px_rgba(15,42,74,0.9)] ring-1 ring-white/15">
      <div className="flex min-w-0 items-baseline gap-2">
        <p className="text-[14px] font-semibold leading-none tracking-tight">{unit.name}</p>
        <p className="truncate text-[10px] text-white/70">
          {unit.sector} · {unit.country} · Tier {unit.tier}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-1.5 text-[9px]">
        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5">
          <Radio className="h-2.5 w-2.5 text-emerald-400" />
          {unit.ingest} · {unit.fresh}
        </span>
        <span className="rounded-full bg-white/10 px-2 py-0.5">
          {unit.agents.length === 0
            ? "No AI agents · summaries only"
            : `${unit.agents.length} ${unit.agents.length === 1 ? "agent" : "agents"} · ${connected} connected`}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5">
          <ShieldCheck className="h-2.5 w-2.5 text-sky-300" />
          Connection point · read-only
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5">
          <Lock className="h-2.5 w-2.5" />
          Raw data stays local
        </span>
      </div>
    </div>
  );
}

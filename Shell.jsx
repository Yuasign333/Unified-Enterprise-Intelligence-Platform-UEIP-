import React from "react";
import { Link } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { cn } from "@/lib/utils";

const TABS = [
  { to: "/", label: "Executive", key: "exec" },
  { to: "/operational", label: "Operational", key: "ops" },
];

export default function Shell({ title, subtitle, active, children }) {
  const { user, logout } = useAuth();

  return (
    <div className="relative flex min-h-screen flex-col bg-[linear-gradient(135deg,#eef3fb_0%,#ffffff_42%,#eaf1fa_100%)] text-foreground lg:h-screen lg:min-h-0 lg:overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-[#c9a227]/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-1/4 h-80 w-80 rounded-full bg-[#0f2a4a]/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#0f766e]/10 blur-3xl" />

      <header className="relative z-10 shrink-0 border-b border-white/70 bg-white/55 backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4 px-4 py-2">
          <div className="flex min-w-0 items-center gap-3">
            <svg viewBox="0 0 40 40" className="h-7 w-7 shrink-0" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
                return (
                  <circle
                    key={i}
                    cx={20 + 14 * Math.cos(a)}
                    cy={20 + 14 * Math.sin(a)}
                    r={3.6}
                    fill={i === 2 ? "#c9a227" : "#0f2a4a"}
                  />
                );
              })}
            </svg>
            <div className="shrink-0">
              <p className="text-[13px] font-bold leading-none tracking-[0.2em] text-[#0f2a4a]">CORVANE</p>
              <p className="mt-0.5 text-[8px] uppercase leading-none tracking-[0.14em] text-muted-foreground">
                Global Holdings
              </p>
            </div>
            <span className="hidden h-8 w-px bg-border/70 sm:block" />
            <div className="hidden min-w-0 sm:block">
              <h1 className="truncate text-[13px] font-semibold leading-tight tracking-tight">{title}</h1>
              <p className="truncate text-[10px] leading-tight text-muted-foreground">{subtitle}</p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden rounded-full border border-white/80 bg-white/60 px-2 py-0.5 text-[9px] uppercase tracking-[0.1em] text-muted-foreground backdrop-blur-xl xl:inline">
              Illustrative · trailing 12 months
            </span>
            <nav className="flex rounded-full border border-white/80 bg-white/60 p-0.5 shadow-[0_1px_2px_rgba(15,42,74,0.06)] backdrop-blur-xl">
              {TABS.map((tab) => (
                <Link
                  key={tab.key}
                  to={tab.to}
                  className={cn(
                    "rounded-full px-3 py-1 text-[11px] font-medium transition-all duration-200 ease-out",
                    active === tab.key
                      ? "bg-[#0f2a4a] text-white shadow-[0_6px_16px_-8px_rgba(15,42,74,0.9)]"
                      : "text-muted-foreground hover:bg-white/80 hover:text-foreground",
                  )}
                >
                  {tab.label}
                </Link>
              ))}
            </nav>
            {user ? (
              <button
                type="button"
                onClick={() => logout()}
                title="Sign out"
                className="grid h-7 w-7 place-items-center rounded-full border border-white/80 bg-white/60 text-muted-foreground backdrop-blur-xl transition-all duration-200 hover:-translate-y-px hover:bg-white hover:text-foreground hover:shadow-sm active:scale-95"
              >
                <LogOut className="h-3 w-3" />
              </button>
            ) : null}
          </div>
        </div>
      </header>

      <main className="relative z-10 flex flex-col gap-2.5 px-4 py-2.5 lg:min-h-0 lg:flex-1 lg:overflow-hidden">
        {children}
      </main>

      <div className="hidden shrink-0 items-center justify-between px-4 pb-1.5 text-[9px] text-muted-foreground lg:flex">
        <span>
          Dashboards advise; subsidiaries decide; the Board makes final decisions. Six of the 15 existing AI agents
          connect to UEIP; the other nine keep operating locally.
        </span>
        <span className="shrink-0">Signals only, never raw data.</span>
      </div>
    </div>
  );
}

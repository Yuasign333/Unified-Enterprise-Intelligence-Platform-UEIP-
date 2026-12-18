import { cn } from "@/lib/utils";

const TONE = {
  checking: "border-sky-200/80 bg-sky-50/80 text-sky-900",
  matched: "border-emerald-200/80 bg-emerald-50/80 text-emerald-900",
  deferred: "border-amber-200/80 bg-amber-50/80 text-amber-900",
};

const TEXT = {
  checking: "Request sent to Manager Agent. Checking sharing rules...",
  matched: "Matched: approved information found.",
  deferred: "No permitted match. Deferred, please clarify.",
};

export default function RequestStatus({ request, className }) {
  if (!request) return null;

  return (
    <div
      className={cn(
        "mt-1.5 rounded-lg border px-2 py-1 text-[9px] font-medium leading-snug",
        TONE[request.status] ?? TONE.checking,
        className,
      )}
    >
      {TEXT[request.status] ?? TEXT.checking}
    </div>
  );
}

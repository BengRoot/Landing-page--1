export function PrecisionCoreVisual() {
  const steps = [
    {
      badge: "01",
      title: "Client Brief",
      detail: "4 action items extracted",
      status: "Ready",
    },
    {
      badge: "02",
      title: "AI Writer",
      detail: "Proposal draft generated",
      status: "Draft",
    },
    {
      badge: "03",
      title: "Smart Tasks",
      detail: "3 high-priority items queued",
      status: "Synced",
    },
  ];

  return (
    <div className="relative flex w-full items-center justify-center py-4">
      {/* Subtle ambient glow behind the card */}
      <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#7C5CFF]/15 blur-3xl" />

      {/* Main frosted workspace card */}
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#111318]/90 p-5 shadow-2xl backdrop-blur-xl">
        {/* Top bar */}
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9EA3AE]">
              Nexa Workspace
            </span>
          </div>
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7C5CFF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7C5CFF]" />
            Live Sync
          </span>
        </div>

        {/* Mock keyboard-first command bar */}
        <div className="mb-4 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
          <span className="text-xs text-[#9EA3AE]">
            Search briefs, drafts, or tasks…
          </span>
          <kbd className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-[#F6F5F1]">
            ⌘K
          </kbd>
        </div>

        {/* 3-step live workflow rows */}
        <div className="space-y-2.5">
          {steps.map((step) => (
            <div
              key={step.badge}
              className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-3 transition-colors hover:border-[#7C5CFF]/40 hover:bg-white/[0.05]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#7C5CFF]/15 font-mono text-[10px] font-medium text-[#A996FF]">
                  {step.badge}
                </span>
                <div>
                  <p className="text-sm font-medium text-[#F6F5F1]">
                    {step.title}
                  </p>
                  <p className="text-xs text-[#9EA3AE]">{step.detail}</p>
                </div>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-[#C8CBD2]">
                {step.status}
              </span>
            </div>
          ))}
        </div>

        {/* Subtle bottom footer */}
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#9EA3AE]">
          <span>3 MODULES CONNECTED</span>
          <span>DEMO MODE</span>
        </div>
      </div>
    </div>
  );
}
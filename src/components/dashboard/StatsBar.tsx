interface StatsBarProps {
  pendingTasks: number;
  ideas: number;
  blockers: number;
}

export function StatsBar({ pendingTasks, ideas, blockers }: StatsBarProps) {
  return (
    <div className="mb-8 grid grid-cols-3 gap-3">
      <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-center">
        <div className="text-2xl font-bold text-zinc-100">{pendingTasks}</div>
        <div className="text-xs text-zinc-500">Pending Tasks</div>
      </div>
      <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-center">
        <div className="text-2xl font-bold text-zinc-100">{ideas}</div>
        <div className="text-xs text-zinc-500">Ideas</div>
      </div>
      <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-center">
        <div className="text-2xl font-bold text-zinc-100">{blockers}</div>
        <div className="text-xs text-zinc-500">Blockers</div>
      </div>
    </div>
  );
}

import { Thought, ThoughtType } from "@/types";
import { ThoughtCard } from "./ThoughtCard";
import { EmptyState } from "@/components/ui/EmptyState";

const sectionConfig: Record<ThoughtType, { icon: string; label: string; emptyMessage: string }> = {
  task: { icon: "✓", label: "Tasks", emptyMessage: "No tasks yet. Add one above!" },
  idea: { icon: "💡", label: "Ideas", emptyMessage: "No ideas captured yet." },
  blocker: { icon: "⚠", label: "Blockers", emptyMessage: "No blockers — smooth sailing!" },
};

interface CategorySectionProps {
  type: ThoughtType;
  thoughts: Thought[];
  onToggle: (id: string) => void;
}

export function CategorySection({ type, thoughts, onToggle }: CategorySectionProps) {
  const config = sectionConfig[type];

  return (
    <section className="mb-8">
      <div className="mb-3 flex items-center gap-2">
        <span className="text-lg">{config.icon}</span>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
          {config.label}
        </h2>
        <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400">
          {thoughts.length}
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {thoughts.length === 0 ? (
          <EmptyState message={config.emptyMessage} />
        ) : (
          thoughts.map((thought) => (
            <ThoughtCard key={thought.id} thought={thought} onToggle={onToggle} />
          ))
        )}
      </div>
    </section>
  );
}

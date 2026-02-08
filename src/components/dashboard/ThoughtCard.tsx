import { cn } from "@/lib/utils";
import { Thought } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Checkbox } from "@/components/ui/Checkbox";

interface ThoughtCardProps {
  thought: Thought;
  onToggle: (id: string) => void;
}

export function ThoughtCard({ thought, onToggle }: ThoughtCardProps) {
  return (
    <div
      className={cn(
        "group flex items-start gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3 transition-colors hover:border-zinc-700",
        thought.completed && "opacity-50"
      )}
    >
      <div className="pt-0.5">
        <Checkbox
          checked={thought.completed}
          onChange={() => onToggle(thought.id)}
        />
      </div>
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "text-sm text-zinc-200",
            thought.completed && "line-through text-zinc-500"
          )}
        >
          {thought.text}
        </p>
        <div className="mt-1.5 flex items-center gap-2">
          <Badge priority={thought.priority} />
          <span className="text-xs text-zinc-600">{thought.category}</span>
        </div>
      </div>
    </div>
  );
}

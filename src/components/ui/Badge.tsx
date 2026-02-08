import { cn } from "@/lib/utils";
import { Priority } from "@/types";

const priorityStyles: Record<Priority, string> = {
  high: "bg-red-500/15 text-red-400 ring-red-500/20",
  medium: "bg-amber-500/15 text-amber-400 ring-amber-500/20",
  low: "bg-zinc-500/15 text-zinc-400 ring-zinc-500/20",
};

export function Badge({ priority }: { priority: Priority }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset",
        priorityStyles[priority]
      )}
    >
      {priority}
    </span>
  );
}

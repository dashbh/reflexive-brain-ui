"use client";

import { Header } from "@/components/dashboard/Header";
import { ThoughtInput } from "@/components/dashboard/ThoughtInput";
import { StatsBar } from "@/components/dashboard/StatsBar";
import { CategorySection } from "@/components/dashboard/CategorySection";
import { useThoughts } from "@/hooks/useThoughts";

export default function Home() {
  const { tasks, ideas, blockers, pendingTasks, toggleComplete, addThought } =
    useThoughts();

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <Header />
      <ThoughtInput onAdd={addThought} />
      <StatsBar
        pendingTasks={pendingTasks}
        ideas={ideas.length}
        blockers={blockers.length}
      />
      <CategorySection type="task" thoughts={tasks} onToggle={toggleComplete} />
      <CategorySection type="idea" thoughts={ideas} onToggle={toggleComplete} />
      <CategorySection
        type="blocker"
        thoughts={blockers}
        onToggle={toggleComplete}
      />
    </main>
  );
}

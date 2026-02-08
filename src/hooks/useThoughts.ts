"use client";

import { useState } from "react";
import { Thought, Priority } from "@/types";
import { mockThoughts } from "@/data/mockThoughts";

const priorityOrder: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

function sortThoughts(thoughts: Thought[]) {
  return [...thoughts].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });
}

export function useThoughts() {
  const [thoughts, setThoughts] = useState<Thought[]>(mockThoughts);

  const toggleComplete = (id: string) => {
    setThoughts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const addThought = (text: string) => {
    const newThought: Thought = {
      id: Date.now().toString(),
      text,
      type: "task",
      priority: "medium",
      category: "Inbox",
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setThoughts((prev) => [newThought, ...prev]);
  };

  const tasks = sortThoughts(thoughts.filter((t) => t.type === "task"));
  const ideas = sortThoughts(thoughts.filter((t) => t.type === "idea"));
  const blockers = sortThoughts(thoughts.filter((t) => t.type === "blocker"));

  const pendingTasks = tasks.filter((t) => !t.completed).length;

  return { tasks, ideas, blockers, pendingTasks, toggleComplete, addThought };
}

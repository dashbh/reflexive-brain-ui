export type ThoughtType = "task" | "idea" | "blocker";
export type Priority = "high" | "medium" | "low";

export interface Thought {
  id: string;
  text: string;
  type: ThoughtType;
  priority: Priority;
  category: string;
  completed: boolean;
  createdAt: string;
}

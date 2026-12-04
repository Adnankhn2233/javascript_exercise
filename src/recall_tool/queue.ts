import { compareAsc } from "date-fns";
import type { Stage } from "./stages";

export type Priority = "A" | "B" | "C";

export type Episode = {
  id: string;
  stage: Stage;
  priority: Priority;
  nextDate: Date;
};

export type QueueGroup = "Priority A recalls" | "Priority B recalls" | "Priority C recalls";

// Queue order lives in one place. A new group is one new entry here.
export const groupOrder: QueueGroup[] = [
  "Priority A recalls",
  "Priority B recalls",
  "Priority C recalls",
];

// Record forces every priority to have a group. TypeScript errors if one is missing.
const recallGroupByPriority: Record<Priority, QueueGroup> = {
  A: "Priority A recalls",
  B: "Priority B recalls",
  C: "Priority C recalls",
};

export function groupOf(episode: Episode): QueueGroup | null {
  if (episode.stage === "Recall due") {
    return recallGroupByPriority[episode.priority];
  }
  // TODO: waiting on SPEC (inquiries, confirmations, hot follow-ups, check-ins)
  return null;
}

// Episodes with no group yet go after every real group, so none are dropped.
function groupPosition(episode: Episode): number {
  const group = groupOf(episode);
  if (group === null) {
    return groupOrder.length;
  }
  return groupOrder.indexOf(group);
}

export function sortQueue(episodes: Episode[]): Episode[] {
  return [...episodes].sort((a, b) => {
    const byGroup = groupPosition(a) - groupPosition(b);
    if (byGroup !== 0) {
      return byGroup;
    }
    return compareAsc(a.nextDate, b.nextDate);
  });
}

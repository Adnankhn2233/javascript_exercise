import { describe, it, expect } from "vitest";
import { TZDate } from "@date-fns/tz";
import { groupOf, sortQueue } from "../src/recall_tool/queue";
import type { Episode, Priority } from "../src/recall_tool/queue";
import type { Stage } from "../src/recall_tool/stages";

// December 2026 dates in Karachi (month is 0-based, so 11 = December)
const day = (m: number, d: number) => new TZDate(2026, m, d, 0, 0, "Asia/Karachi");

function makeEpisode(id: string, stage: Stage, priority: Priority, nextDate: Date): Episode {
  return { id, stage, priority, nextDate };
}

// Compare the order of ids only, so test failures are easy to read
const ids = (episodes: Episode[]) => episodes.map((e) => e.id);

describe("groupOf", () => {
  it("puts a Priority A recall in the A group", () => {
    expect(groupOf(makeEpisode("e1", "Recall due", "A", day(11, 5)))).toBe("Priority A recalls");
  });

  it("puts a Priority B recall in the B group", () => {
    expect(groupOf(makeEpisode("e1", "Recall due", "B", day(11, 5)))).toBe("Priority B recalls");
  });

  it("puts a Priority C recall in the C group", () => {
    expect(groupOf(makeEpisode("e1", "Recall due", "C", day(11, 5)))).toBe("Priority C recalls");
  });

  it("returns null for a stage with no group yet", () => {
    expect(groupOf(makeEpisode("e1", "Inquiry", "A", day(11, 5)))).toBeNull();
  });

  it("does not treat priority A on a non-recall stage as a recall", () => {
    expect(groupOf(makeEpisode("e1", "In progress", "A", day(11, 5)))).toBeNull();
  });
});

describe("sortQueue", () => {
  it("sorts one group oldest next date first", () => {
    const list = [
      makeEpisode("late", "Recall due", "A", day(11, 10)),
      makeEpisode("early", "Recall due", "A", day(11, 3)),
      makeEpisode("middle", "Recall due", "A", day(11, 7)),
    ];
    expect(ids(sortQueue(list))).toEqual(["early", "middle", "late"]);
  });

  it("orders groups A, then B, then C, with dates ordered inside each group", () => {
    const list = [
      makeEpisode("c1", "Recall due", "C", day(11, 1)),
      makeEpisode("a-late", "Recall due", "A", day(11, 9)),
      makeEpisode("b1", "Recall due", "B", day(11, 5)),
      makeEpisode("a-early", "Recall due", "A", day(11, 2)),
    ];
    expect(ids(sortQueue(list))).toEqual(["a-early", "a-late", "b1", "c1"]);
  });

  it("orders dates correctly across a year boundary", () => {
    const list = [
      makeEpisode("january", "Recall due", "B", new TZDate(2027, 0, 2, 0, 0, "Asia/Karachi")),
      makeEpisode("december", "Recall due", "B", day(11, 30)),
    ];
    expect(ids(sortQueue(list))).toEqual(["december", "january"]);
  });

  it("keeps the original order when group and date are the same", () => {
    const list = [
      makeEpisode("first", "Recall due", "A", day(11, 5)),
      makeEpisode("second", "Recall due", "A", day(11, 5)),
      makeEpisode("third", "Recall due", "A", day(11, 5)),
    ];
    expect(ids(sortQueue(list))).toEqual(["first", "second", "third"]);
  });

  it("returns an empty list for an empty list", () => {
    expect(sortQueue([])).toEqual([]);
  });

  it("does not change the original list", () => {
    const original = [
      makeEpisode("late", "Recall due", "A", day(11, 10)),
      makeEpisode("early", "Recall due", "A", day(11, 3)),
    ];
    const result = sortQueue(original);

    expect(ids(original)).toEqual(["late", "early"]);
    expect(result).not.toBe(original);
  });

  it("puts episodes with no group after every real group and does not drop them", () => {
    const list = [
      makeEpisode("inquiry", "Inquiry", "A", day(11, 1)),
      makeEpisode("c1", "Recall due", "C", day(11, 20)),
      makeEpisode("a1", "Recall due", "A", day(11, 15)),
    ];
    const result = sortQueue(list);

    expect(result).toHaveLength(3);
    expect(ids(result)).toEqual(["a1", "c1", "inquiry"]);
  });

  it("sorts episodes with no group by date among themselves", () => {
    const list = [
      makeEpisode("inquiry-late", "Inquiry", "A", day(11, 9)),
      makeEpisode("recall", "Recall due", "C", day(11, 20)),
      makeEpisode("inquiry-early", "Inquiry", "A", day(11, 2)),
    ];
    expect(ids(sortQueue(list))).toEqual(["recall", "inquiry-early", "inquiry-late"]);
  });
});

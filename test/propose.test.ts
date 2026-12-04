import { describe, it, expect } from "vitest";
import { format } from "date-fns";
import { TZDate } from "@date-fns/tz";
import { proposeNextDate } from "../src/recall_tool/propose";

const now = new TZDate(2026, 11, 2, 9, 0, "Asia/Karachi"); // 2 Dec 2026, 09:00
const day = (m: number, d: number) => new TZDate(2026, m, d, 0, 0, "Asia/Karachi");
const show = (date: Date) => format(date, "yyyy-MM-dd");

describe("proposeNextDate", () => {
  describe("Inquiry cadence (0, 1, 3, 7 days)", () => {
    const anchor = day(11, 10); // 10 Dec, in the future

    it("step 0 proposes the anchor day", () => {
      expect(show(proposeNextDate("Inquiry", 0, anchor, now))).toBe("2026-12-10");
    });
    it("step 1 proposes anchor + 1", () => {
      expect(show(proposeNextDate("Inquiry", 1, anchor, now))).toBe("2026-12-11");
    });
    it("step 2 proposes anchor + 3", () => {
      expect(show(proposeNextDate("Inquiry", 2, anchor, now))).toBe("2026-12-13");
    });
    it("step 3 proposes anchor + 7", () => {
      expect(show(proposeNextDate("Inquiry", 3, anchor, now))).toBe("2026-12-17");
    });
  });

  describe("Recall A (0, 7, 14, 44, 74, 104)", () => {
    const anchor = day(11, 10); // 10 Dec

    it("step 0 proposes the due date", () => {
      expect(show(proposeNextDate("Recall A", 0, anchor, now))).toBe("2026-12-10");
    });
    it("step 1 proposes due + 7", () => {
      expect(show(proposeNextDate("Recall A", 1, anchor, now))).toBe("2026-12-17");
    });
    it("step 2 proposes due + 14", () => {
      expect(show(proposeNextDate("Recall A", 2, anchor, now))).toBe("2026-12-24");
    });
    it("step 3 proposes due + 44", () => {
      expect(show(proposeNextDate("Recall A", 3, anchor, now))).toBe("2027-01-23");
    });
    it("step 4 proposes due + 74", () => {
      expect(show(proposeNextDate("Recall A", 4, anchor, now))).toBe("2027-02-22");
    });
    it("step 5 proposes due + 104", () => {
      expect(show(proposeNextDate("Recall A", 5, anchor, now))).toBe("2027-03-24");
    });
    it("throws after the last step", () => {
      expect(() => proposeNextDate("Recall A", 6, anchor, now)).toThrow();
    });
  });

  describe("Recall B (-7, 0, 14)", () => {
    const anchor = day(11, 10); // 10 Dec

    it("step 0 proposes 7 days before due", () => {
      expect(show(proposeNextDate("Recall B", 0, anchor, now))).toBe("2026-12-03");
    });
    it("step 1 proposes the due date", () => {
      expect(show(proposeNextDate("Recall B", 1, anchor, now))).toBe("2026-12-10");
    });
    it("step 2 proposes due + 14", () => {
      expect(show(proposeNextDate("Recall B", 2, anchor, now))).toBe("2026-12-24");
    });
    it("proposes tomorrow when the 7-days-before date is already past", () => {
      // due 5 Dec, so step 0 is 28 Nov, before today (2 Dec)
      expect(show(proposeNextDate("Recall B", 0, day(11, 5), now))).toBe("2026-12-03");
    });
    it("throws after the last step", () => {
      expect(() => proposeNextDate("Recall B", 3, anchor, now)).toThrow();
    });
  });

  describe("Recall C (0, 21)", () => {
    const anchor = day(11, 10); // 10 Dec

    it("step 0 proposes the due date", () => {
      expect(show(proposeNextDate("Recall C", 0, anchor, now))).toBe("2026-12-10");
    });
    it("step 1 proposes due + 21", () => {
      expect(show(proposeNextDate("Recall C", 1, anchor, now))).toBe("2026-12-31");
    });
    it("throws after the last step", () => {
      expect(() => proposeNextDate("Recall C", 2, anchor, now)).toThrow();
    });
  });

  describe("SPEC step 6 example", () => {
    it("RCT crown, due 15 Dec, proposes 22 Dec", () => {
      // RCT crown is a Recall A; day 7 is the second touch, so step 1
      expect(show(proposeNextDate("Recall A", 1, day(11, 15), now))).toBe("2026-12-22");
    });
  });

  describe("past dates", () => {
    it("proposes tomorrow when the date is already past", () => {
      // 20 Nov + 7 days = 27 Nov, before 2 Dec
      expect(show(proposeNextDate("Inquiry", 3, day(10, 20), now))).toBe("2026-12-03");
    });
    it("proposes tomorrow when the date was yesterday", () => {
      expect(show(proposeNextDate("Inquiry", 0, day(11, 1), now))).toBe("2026-12-03");
    });
    it("keeps today when the date is today", () => {
      expect(show(proposeNextDate("Inquiry", 0, day(11, 2), now))).toBe("2026-12-02");
    });
    it("keeps today even late in the day", () => {
      const late = new TZDate(2026, 11, 2, 23, 30, "Asia/Karachi");
      expect(show(proposeNextDate("Inquiry", 0, day(11, 2), late))).toBe("2026-12-02");
    });
  });

  describe("bad input", () => {
    it("throws for a step that does not exist", () => {
      expect(() => proposeNextDate("Inquiry", 99, day(11, 10), now)).toThrow();
    });
  });
});

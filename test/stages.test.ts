import { describe, it, expect } from "vitest";
import { canMove } from "../src/recall_tool/stages";
import { Stage, allowed } from "../src/recall_tool/stages";

const allStages: Stage[] = [
  "Inquiry",
  "Consult booked",
  "Consult done",
  "In progress",
  "Completed",
  "Alumni",
  "No-show",
  "Paused",
  "Stalled",
  "Recall due",
  "Lost",
];

const openStages: Stage[] = [
  "Inquiry",
  "Consult booked",
  "Consult done",
  "In progress",
  "Completed",
  "No-show",
  "Stalled",
  "Recall due",
]; // Typed from the SPEC table (rows 2 to 19), not copied from the allowed table
const specMoves: [Stage, Stage][] = [
  ["Inquiry", "Consult booked"], // 2
  ["Inquiry", "Lost"], // 3
  ["Consult booked", "Consult done"], // 4
  ["Consult booked", "No-show"], // 5
  ["Consult done", "In progress"], // 6
  ["Consult done", "Lost"], // 7
  ["In progress", "Completed"], // 8
  ["In progress", "No-show"], // 9
  ["In progress", "Stalled"], // 10
  ["No-show", "Consult booked"], // 11
  ["No-show", "In progress"], // 11
  ["No-show", "Lost"], // 12
  ["Stalled", "In progress"], // 13
  ["Stalled", "Lost"], // 14
  ["Completed", "Alumni"], // 15
  ["Recall due", "In progress"], // 17
  ["Recall due", "Lost"], // 18
  ["Lost", "Inquiry"], // 19
  ["Lost", "Consult booked"], // 19
];

// Rows 20 and 21: every open stage <-> Paused
for (const s of openStages) {
  specMoves.push([s, "Paused"]);
  specMoves.push(["Paused", s]);
}

describe("canMove", () => {
  describe("allowed moves", () => {
    it("allows Inquiry to Consult booked", () => {
      expect(canMove("Inquiry", "Consult booked")).toBe(true);
    });
    it("allows Consult booked to No-show", () => {
      expect(canMove("Consult booked", "No-show")).toBe(true);
    });
    it("allows Consult done to In progress", () => {
      expect(canMove("Consult done", "In progress")).toBe(true);
    });
    it("allows In progress to Stalled", () => {
      expect(canMove("In progress", "Stalled")).toBe(true);
    });
    it("allows No-show to In progress", () => {
      expect(canMove("No-show", "In progress")).toBe(true);
    });
    it("allows Stalled to Lost", () => {
      expect(canMove("Stalled", "Lost")).toBe(true);
    });
    it("allows Completed to Alumni", () => {
      expect(canMove("Completed", "Alumni")).toBe(true);
    });
    it("allows Lost to Inquiry", () => {
      expect(canMove("Lost", "Inquiry")).toBe(true);
    });
  });

  describe("refused moves", () => {
    it("refuses Inquiry to In progress (skips stages)", () => {
      expect(canMove("Inquiry", "In progress")).toBe(false);
    });
    it("refuses Consult booked to Lost", () => {
      expect(canMove("Consult booked", "Lost")).toBe(false);
    });
    it("refuses Consult done to Consult booked (backwards)", () => {
      expect(canMove("Consult done", "Consult booked")).toBe(false);
    });
    it("refuses In progress to Lost", () => {
      expect(canMove("In progress", "Lost")).toBe(false);
    });
    it("refuses Completed to In progress", () => {
      expect(canMove("Completed", "In progress")).toBe(false);
    });
    it("refuses Stalled to Consult booked", () => {
      expect(canMove("Stalled", "Consult booked")).toBe(false);
    });
    it("refuses Lost to Paused (Lost is not open)", () => {
      expect(canMove("Lost", "Paused")).toBe(false);
    });
    it("refuses Alumni to Inquiry (dead end)", () => {
      expect(canMove("Alumni", "Inquiry")).toBe(false);
    });
  });

  describe("rules", () => {
    it("never allows a stage to move to itself", () => {
      for (const s of allStages) {
        expect(canMove(s, s)).toBe(false);
      }
    });

    it("Alumni refuses every move", () => {
      for (const s of allStages) {
        expect(canMove("Alumni", s)).toBe(false);
      }
    });

    it("every open stage can move to Paused", () => {
      for (const s of openStages) {
        expect(canMove(s, "Paused")).toBe(true);
      }
    });

    it("Paused can move to every open stage", () => {
      for (const s of openStages) {
        expect(canMove("Paused", s)).toBe(true);
      }
    });

    it("only Completed reaches Alumni", () => {
      for (const s of allStages) {
        if (s !== "Completed") {
          expect(canMove(s, "Alumni")).toBe(false);
        }
      }
    });
  });

  describe("against the full SPEC list", () => {
    it("the SPEC list has 35 moves", () => {
      expect(specMoves.length).toBe(35);
    });

    it("allows every move in the SPEC list", () => {
      for (const [from, to] of specMoves) {
        expect(canMove(from, to)).toBe(true);
      }
    });

    it("refuses every move that is not in the SPEC list", () => {
      for (const from of allStages) {
        for (const to of allStages) {
          const inSpec = specMoves.some(([f, t]) => f === from && t === to);
          if (!inSpec) {
            expect(canMove(from, to)).toBe(false);
          }
        }
      }
    });

    it("the allowed table has the same number of moves", () => {
      expect(Object.values(allowed).flat().length).toBe(35);
    });
  });
});

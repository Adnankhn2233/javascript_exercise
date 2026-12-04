import { addDays, isBefore, startOfDay } from "date-fns";
import { TZDate } from "@date-fns/tz";

const CLINIC_TZ = "Asia/Karachi";

export type Cadence = "Inquiry" | "Recall A" | "Recall B" | "Recall C";

// Days after the anchor for each step. A cadence change is a one-line edit here.
export const offsets: Record<Cadence, number[]> = {
  Inquiry: [0, 1, 3, 7],
  "Recall A": [0, 7, 14, 44, 74, 104],
  "Recall B": [-7, 0, 14],
  "Recall C": [0, 21],
};

export function proposeNextDate(
  cadence: Cadence,
  step: number,
  anchor: Date,
  now: Date = new Date(), // tests pass a fixed value
): Date {
  const offset = offsets[cadence][step];
  if (offset === undefined) {
    throw new Error(`No step ${step} in cadence ${cadence}`);
  }

  const proposed = addDays(new TZDate(anchor, CLINIC_TZ), offset);
  const today = startOfDay(new TZDate(now, CLINIC_TZ));

  if (isBefore(startOfDay(proposed), today)) {
    return addDays(today, 1); // already past, so propose tomorrow
  }
  return proposed;
}

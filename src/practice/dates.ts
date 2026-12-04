import { addDays, format, isBefore, startOfDay } from "date-fns";
import { tz, TZDate } from "@date-fns/tz";
const current = new Date();
//console.log(current.getTime())// this will print the milliseconds of the time
// console.log(current.toLocaleDateString('en-GB'))
// console.log(current.toLocaleString("en-GB", {hour12: true}))
// console.log(current);
// console.log("Year: ",current.getFullYear());
// console.log("Month: ",current.getMonth()+1);
// console.log("Date: ",current.getDate());
// console.log("Day: ",current.getDay());
// console.log("Hours: ",current.getHours());
// console.log("Minutes: ",current.getMinutes());
// console.log("Seconds: ",current.getSeconds());
// console.log("Milli Seconds: ",current.getMilliseconds());
// console.log("Time Zone offset: ",current.getTimezoneOffset()/-60)

// console.log("ISO", current.toISOString())

// level 1

// const now = new Date();
// console.log("Date and time", now.toISOString())

// const now = new Date();
// const karachi = new TZDate(now ,"Asia/Karachi");
// const Europe = new TZDate(now ,"Europe/London");
// const America = new TZDate(now , "America/New_York");
// console.log(format(karachi,"yyyy-MM-dd HH:mm"));
// console.log(format(Europe,"yyyy-MM-dd HH:mm"));
// console.log(format(America,"yyyy-MM-dd HH:mm"));
// console.log(karachi.getTime())
// console.log(Europe.getTime())
// console.log(America.getTime())

// Level 2

// const now = new TZDate(2026, 11, 2, 2, 0, "Asia/Karachi")

// // console.log(format(now,"yyyy-MM-dd  HH:mm a"));
// // console.log(format(current.toISOString(),"yyyy-MM-dd HH:mm a"))

// function todayIn(zone : string, moment: Date): string{
//     const inZone = new TZDate(now, "Asia/karachi")

//     return format(inZone,"yyyy-MM-dd")
// }
// const moment = new TZDate(2026, 11, 2, 2, 0, "Asia Karachi")
// console.log("Karachi",todayIn("Asia/karachi",moment));
// console.log("UTC:",todayIn("UTC", moment))

// level 3 :

const CLINIC_TZ = "Asia/Karachi";

export function todayKarachi(now: Date): string {
  const wrapped = new TZDate(now, "Asia/Karachi");
  return format(wrapped, "yyyy-MM-dd");
}
console.log(todayKarachi);

export function plus7(date: Date): Date {
  return addDays(date, 7);
}
const a = new TZDate(2026, 11, 15, 0, 0, "Asia/Karachi");
const b = new TZDate(2026, 11, 28, 0, 0, "Asia/Karachi");

console.log(format(plus7(a), "yyyy-MM-dd")); // expect 2026-12-22
console.log(format(plus7(b), "yyyy-MM-dd")); // expect 2027-01-04

export function isPast(date: Date, now: Date): boolean {
  const day = startOfDay(new TZDate(date, CLINIC_TZ));
  const today = startOfDay(new TZDate(now, CLINIC_TZ));
  return isBefore(day, today);
}

const now = new TZDate(2026, 11, 2, 9, 0, "Asia/Karachi");

console.log(isPast(new TZDate(2026, 11, 1, 23, 0, "Asia/Karachi"), now)); // true
console.log(isPast(new TZDate(2026, 11, 2, 1, 0, "Asia/Karachi"), now)); // false (earlier today)
console.log(isPast(new TZDate(2026, 11, 3, 0, 0, "Asia/Karachi"), now)); // false

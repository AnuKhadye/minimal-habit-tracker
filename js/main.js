import { todayKey, dateToKey, addDays, daysBetween } from "./dates.js";
console.log(todayKey());
console.log(daysBetween("2026-08-15", "2026-08-19"));   // 4
console.log(daysBetween("2026-08-19", "2026-08-15"));   // -4
console.log(daysBetween("2025-12-31", "2026-01-01"));   // 1
console.log(daysBetween("2026-10-24", "2026-10-26"));   // 2  ← DST weekend
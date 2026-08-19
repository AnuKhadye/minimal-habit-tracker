console.log("app loaded")

import { dateToKey, addDays, keyToDate, todayKey, daysBetween } from "./dates.js";
console.log(dateToKey(new Date()));
console.log(dateToKey(addDays(new Date(), -1)));
console.log(dateToKey(new Date(2026, 0, 1)));
console.log(dateToKey(addDays(new Date(2026, 0, 1), -1)));


console.log(daysBetween("2026-08-15", "2026-08-19"));

console.log("app loaded")

import { dateToKey, addDays } from "./dates.js";
console.log(dateToKey(new Date()));
console.log(dateToKey(addDays(new Date(), -1)));
console.log(dateToKey(new Date(2026, 0, 1)));
console.log(dateToKey(addDays(new Date(2026, 0, 1), -1)));

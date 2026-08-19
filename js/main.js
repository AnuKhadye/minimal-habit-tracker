import { todayKey, dateToKey, addDays, daysBetween } from "./dates.js";
import { state, load, save } from "./store.js";

load();
window.debugState = state;
window.debugSave = save

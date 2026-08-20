import { todayKey, dateToKey, addDays, daysBetween } from "./dates.js";
import { state, load, save, addHabit } from "./store.js";
import { render } from "./render.js";

load();
if (state.habits.length === 0) {
    addHabit("Morning Run");
    addHabit("Water", 8);
    save();
}

render();
window.debugState = state;

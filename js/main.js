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

document.getElementById("habit-list").addEventListener("click", (e) => {
    const li = e.target.closest(".habit-item");
    if (!li) return;
    state.selectedHabitId = li.dataset.habitId;
    save();
    render();
});

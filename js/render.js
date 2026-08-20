import { state } from "./store.js";

const habitList = document.getElementById("habit-list");

export function render() {
    habitList.innerHTML = "";
    for (const habit of state.habits) {
        const li = document.createElement("li");
        li.className = "habit-item";
        li.textContent = habit.name;
        li.dataset.habitId = habit.id;
        if (habit.id === state.selectedHabitId) li.classList.add('selected');
        habitList.appendChild(li);
    }
}
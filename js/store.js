const STORAGE_KEY = "habit-tracker-v1";

export const state = {
    habits: [],
    completions: {},
    selectedHabitId: null
};

export function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function load() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
        Object.assign(state, JSON.parse(raw));
    } catch {
        console.warn("Corrupt saved data, starting fresh");
    }
}

export function addHabit(name, target = null) {
    const habit = {
        id: crypto.randomUUID(),
        name: name,
        target: target,
        createdAt: Date.now(),
    };
    state.habits.push(habit);
    return habit
}



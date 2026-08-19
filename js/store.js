const STORAGE_KEY = "habit-tracker-v1";

export const state = {
    habits: [],
    completions: {},
    selectedHabitsId: null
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




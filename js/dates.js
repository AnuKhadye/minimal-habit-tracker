export function dateToKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`
}


export function addDays(date, n) {
    const newDate = new Date(date);
    newDate.setDate(date.getDate() + n);
    return newDate;
}

export function todayKey() {
    return dateToKey(new Date());
}
const MS_PER_DAY = 86400000;

export function dateToKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`
}

export function keyToDate(key) {
    const date = key.split("-")
    const y = Number(date[0])
    const m = Number(date[1])
    const d = Number(date[2])
    return new Date(y, m - 1, d)
}

export function addDays(date, n) {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + n);
    return newDate;
}

export function todayKey() {
    return dateToKey(new Date());
}

export function daysBetween(key1, key2) {
    const date1 = keyToDate(key1)
    const date2 = keyToDate(key2)

    return Math.round((date2 - date1) / MS_PER_DAY);
}
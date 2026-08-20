# Habit Tracker — Milestones

A single-user habit tracker with a GitHub-contributions-style year grid.

**Stack:** vanilla JS (ES modules), plain CSS, localStorage behind a swappable storage adapter.

**Rules of engagement**
- Every evening ends in a working, committed state. Never stop mid-feature.
- Commit at every green checkpoint, not just at the end of the evening.
- If an evening overruns, cut scope — not quality.
- Out-of-scope ideas go in `IDEAS.md`, not into the code.

---

## Evening 1 — Foundations ✅

*Goal: no UI yet, but the app has a spine.*

- [x] Git repo initialised, `.gitignore`, skeleton committed
- [x] Folder structure and ES module wiring (`type="module"`, local server)
- [x] `dates.js` — `dateToKey`, `todayKey`, `addDays`, `keyToDate`, `daysBetween`
- [x] Data model decided: habits array, completions keyed by habit then day-key
- [x] `store.js` — state plus localStorage `load`/`save` behind an adapter boundary
- [x] Round-trip verified: data survives a refresh

**Done when:** you can add data from the console, refresh, and it is still there.

---

## Evening 2 — Habits on screen

*Goal: create, rename, delete habits, and tick today. No grid yet.*

- [ ] HTML structure for the two-column layout + base CSS (whitespace, type scale)
- [ ] `render.js` — a single `render()` that redraws the sidebar from `state`
- [ ] The one-way loop wired in `main.js`: **event → mutate → save → render**
- [ ] Create habit (name + optional target), with a unique `id`
- [ ] Select a habit (sets `selectedHabitId`, highlights the row)
- [ ] Rename and delete — delete must also remove that habit's completions
- [ ] Today card: toggle done / undone, or increment a count habit
- [ ] Empty state: something sensible when there are zero habits

**Done when:** you can add three habits, tick today on one, refresh, and everything is
exactly as you left it.

**You write yourself:** `toggleToday()`

---

## Evening 3 — The grid

*Goal: the centrepiece. Hardest evening — budget the whole of it.*

- [ ] Generate the 365 day-keys ending today (`addDays` + `dateToKey`)
- [ ] Work out the leading partial week — how many blank cells before day one
- [ ] CSS Grid: 7 rows, week columns, `grid-auto-flow: column`
- [ ] Intensity levels 0–4 from count vs target
- [ ] Month labels aligned above the correct columns
- [ ] Click a square to toggle that specific day
- [ ] Hover tooltip showing date and count

**Done when:** the grid matches the mockup, today's square is in the right place and
correct, and clicking any square updates it and persists.

**Decision point on arrival:** CSS Grid vs SVG vs table.

---

## Evening 4 — Streaks, accessibility, polish

*Goal: meet the v1 definition of done, and make it usable by everyone.*

- [ ] `currentStreak()` — handle "today not done yet" ≠ "streak broken" explicitly
- [ ] `longestStreak()` — walk the completed days, find the longest run
- [ ] Streak numbers in the header and beside each sidebar habit
- [ ] Keyboard: tab to grid squares, Enter/Space to toggle, visible focus ring
- [ ] `aria-label` per square ("2 of 3 on 19 August 2026")
- [ ] Colour-blind check — intensity distinguishable by lightness, not hue alone
- [ ] Light/dark mode
- [ ] `README.md`: what it is, how to run it, what you learned
- [ ] Final commit, merge to main

**Done when:** add a habit, tick days, see a correct year grid, see correct streaks,
close the tab, reopen — everything is still there. And you can do all of it without
a mouse.

---

## Evening 5 — Stretch (pick one)

*Only if evenings 1–4 finished cleanly. Each is self-contained by design.*

- [ ] **Supabase** — make `store.js` async, design the two tables, enable Row Level
      Security, handle failure states
- [ ] **React port** — rewrite the render layer only; state and dates carry across untouched
- [ ] **Deploy** — GitHub Pages or Netlify

---

## Explicitly out of scope for v1

Accounts/auth · mobile app · notifications · social features · habit categories ·
charts and analytics · multi-user · retroactive habit renaming history
# Minimal Habit Tracker

A single-user habit tracker whose main view is a GitHub-contributions-style grid:
one square per day, colour intensity showing how much was done that day.

Built as a learning project — vanilla JavaScript, plain CSS, no frameworks and no
build step.

## Features (v1)

- Create, rename and delete habits
- Simple toggle habits, or count habits with a daily target
- Contribution grid for the last 365 days
- Current streak and longest streak
- Data persists between sessions

## Stack

- **Frontend:** vanilla JS with ES modules
- **Styling:** plain CSS with custom properties
- **Storage:** `localStorage`, behind a small adapter so the backend can be swapped later

## Running locally

ES modules will not load from a `file://` path, so the folder has to be served over HTTP:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>. (VS Code's Live Server extension works just as well.)

## Project structure

```
index.html
css/style.css
js/
  dates.js    date helpers — local day keys, day arithmetic
  store.js    app state + persistence
  render.js   builds the DOM from state
  main.js     event wiring
```

## Design notes

**Days are strings, not timestamps.** A "day" here is a local calendar day, stored as
`"YYYY-MM-DD"` and always derived from local date parts. Using UTC (for example via
`toISOString()`) would push late-evening entries onto the following day during British
Summer Time.

**Completions are keyed for lookup, not iteration.** They are stored as
`{ habitId: { dayKey: count } }`, so painting 365 squares is 365 direct lookups rather
than 365 scans through an array.

**One-way data flow.** User event → mutate state → save → re-render. The DOM is always
rebuilt from state, so the screen can never disagree with the data.

## Out of scope for v1

Accounts and auth, mobile app, notifications, social features, habit categories,
analytics.
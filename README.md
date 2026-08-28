# Standup Tracker

A small React app for tracking a team's daily standup status.

## Bugs fixed

1. **Stale closure** (`src/App.jsx`, ticker `useEffect`) — `setSecondsSinceUpdate(secondsSinceUpdate + 1)` closed over the initial `secondsSinceUpdate` value forever because the effect's dependency array was empty, so the ticker stuck after one tick. Fixed with the functional updater form: `setSecondsSinceUpdate((prev) => prev + 1)`.
2. **Missing list key** (`src/App.jsx`, member list) — `members.map(...)` rendered each `<li>` with no `key`, so React tracked rows by index instead of identity, causing status/focus to stick to the wrong row after adding or removing a member. Fixed by adding `key={member.id}`.
3. **Narrow-screen layout bug** (`src/App.css`, `.header-bar`) — a hardcoded `width: 600px` plus `white-space: nowrap` overflowed/clipped on any viewport under 600px. Replaced with `flex-wrap: wrap` so the header reflows instead of breaking.
4. **Accessibility issue** (`src/App.jsx`, remove control) — the remove control was a `<div onClick>`, which isn't focusable or operable by keyboard and has no accessible name for a screen reader. Replaced with a real `<button aria-label="Remove {name}">`.

Each fix carries a one-line comment in the code at the point of the change.

## Extension: filter by status

Added a small "Filter by status" control (All / On track / Blocked) above the member list:

- Implemented as a `role="group"` of native `<button>` elements with `aria-pressed`, so it's keyboard-accessible on its own (Tab to reach it, Enter/Space to activate) with no extra wiring.
- Shows an empty-state message when a filter matches no members.
- Covered by `src/App.test.jsx` using React Testing Library, including a test that drives the filter purely via `Tab` + `Enter` (no mouse) to verify keyboard accessibility.

## Running locally

```
npm install
npm run dev
```

## Running tests

```
npm test
```

Requires Node 18 or newer.

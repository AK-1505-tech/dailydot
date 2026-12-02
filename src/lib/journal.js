// Small helpers shared by the journal screen.
// A day is stored as plain "YYYY-MM-DD" text, so it never shifts with time zones.

// The four bullet types, in the order a click cycles through them.
export const BULLET_ORDER = ["task", "done", "event", "note"];

// The classic bullet-journal signifiers: task •, done ×, event ○, note –.
export const BULLETS = { task: "•", done: "×", event: "○", note: "–" };
export const BULLET_NAMES = { task: "Task", done: "Done", event: "Event", note: "Note" };

// One click moves an entry to the next type (task → done → event → note → task).
export function nextBullet(type) {
  const index = BULLET_ORDER.indexOf(type);
  return BULLET_ORDER[(index + 1) % BULLET_ORDER.length];
}

// Today as "YYYY-MM-DD".
export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

// Move an "YYYY-MM-DD" day forwards or backwards by a number of days.
export function shiftISO(iso, days) {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

// "2 December 2026"
export function formatDay(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

// "Wednesday"
export function formatWeekday(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "long",
    timeZone: "UTC",
  });
}

// "2 Dec" — used for the short labels on carried-over entries.
export function formatShortDay(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}
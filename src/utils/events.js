// Today's date as "YYYY-MM-DD" in the visitor's local time zone
export function todayString() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

// An event is upcoming if it happens today or later.
// Calculated from the date, so the data never gets out of date.
export function isUpcoming(event) {
  return event.date >= todayString();
}

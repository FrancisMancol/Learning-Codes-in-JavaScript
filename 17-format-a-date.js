addLesson({
  "title": "Format a date",
  "description": "Use Intl.DateTimeFormat to display a date.",
  "label": "Date (YYYY-MM-DD)",
  "example": "2026-12-12",
  "challenge": "Enter your birthday to see the day of the week."
}, function (input) {
  const date = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== input) {
    return 'Enter a valid date as YYYY-MM-DD.';
  }
  const formatter = new Intl.DateTimeFormat('en', { dateStyle: 'full', timeZone: 'UTC' });
  return formatter.format(date);
});

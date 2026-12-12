addLesson({
  "title": "Count with a loop",
  "description": "Build a list from 1 up to a limit.",
  "label": "Limit (1–50)",
  "example": "5",
  "challenge": "Change the loop to count by twos."
}, function (input) {
  const limit = Number(input);
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) return 'Enter 1–50.';
  const numbers = [];
  for (let current = 1; current <= limit; current++) {
    numbers.push(current);
  }
  return numbers.join(', ');
});

addLesson({
  "title": "Add a list",
  "description": "Use reduce() to accumulate a total.",
  "label": "Comma-separated numbers",
  "example": "10, 20, 30",
  "challenge": "Try a list that includes a negative number."
}, function (input) {
  const numbers = input.split(',').map(Number);
  if (!numbers.every(Number.isFinite)) return 'Enter numbers separated by commas.';
  return numbers.reduce((total, number) => total + number, 0);
});

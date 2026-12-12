addLesson({
  "title": "Filter a list",
  "description": "Use filter() to keep only the items that pass a test.",
  "label": "Comma-separated numbers",
  "example": "1, 2, 3, 4, 5, 6",
  "challenge": "Change the comparison to keep odd numbers."
}, function (input) {
  const numbers = input.split(',').map(Number);
  if (!numbers.every(Number.isFinite)) return 'Enter numbers separated by commas.';
  return numbers.filter(number => number % 2 === 0).join(', ') || 'No even numbers';
});

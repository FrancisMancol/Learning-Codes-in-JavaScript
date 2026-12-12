addLesson({
  "title": "Sort numbers",
  "description": "Pass a numeric comparator to sort().",
  "label": "Comma-separated numbers",
  "example": "21, 3, 100, 9",
  "challenge": "Swap first and second to sort in descending order."
}, function (input) {
  const numbers = input.split(',').map(Number);
  if (!numbers.every(Number.isFinite)) return 'Enter numbers separated by commas.';
  return numbers.sort((first, second) => first - second).join(', ');
});

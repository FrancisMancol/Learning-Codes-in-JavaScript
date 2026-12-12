addLesson({
  "title": "Map a list",
  "description": "Use map() to transform each item into a new value.",
  "label": "Comma-separated numbers",
  "example": "2, 4, 6",
  "challenge": "Change the exponent to cube each number."
}, function (input) {
  const numbers = input.split(',').map(Number);
  if (!numbers.every(Number.isFinite)) return 'Enter numbers separated by commas.';
  return numbers.map(number => number ** 2).join(', ');
});

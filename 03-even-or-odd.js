addLesson({
  "title": "Even or odd",
  "description": "Use an if statement to choose what to return.",
  "label": "Integer",
  "example": "7",
  "challenge": "Try zero and a negative integer."
}, function (input) {
  const number = Number(input);
  if (!Number.isInteger(number)) return 'Enter a whole number.';
  return number % 2 === 0 ? 'Even' : 'Odd';
});

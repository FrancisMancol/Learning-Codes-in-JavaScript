addLesson({
  "title": "Number basics",
  "description": "Convert text to a number and do arithmetic.",
  "label": "Number",
  "example": "12",
  "challenge": "Try 13 and predict the remainder."
}, function (input) {
  const number = Number(input);
  return `Double: ${number * 2}\nRemainder after dividing by 5: ${number % 5}`;
});

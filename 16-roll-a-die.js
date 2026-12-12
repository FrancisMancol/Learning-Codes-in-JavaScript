addLesson({
  "title": "Roll a die",
  "description": "Use Math.random() to generate a random integer.",
  "label": "Number of sides (2–100)",
  "example": "6",
  "challenge": "Run the same roll several times."
}, function (input) {
  const sides = Number(input);
  if (!Number.isInteger(sides) || sides < 2 || sides > 100) return 'Enter 2–100 sides.';
  return Math.floor(Math.random() * sides) + 1;
});

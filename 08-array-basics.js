addLesson({
  "title": "Array basics",
  "description": "Split text into an array and access its items.",
  "label": "Comma-separated items",
  "example": "apple, banana, mango",
  "challenge": "Try adding an empty item between two commas."
}, function (input) {
  const items = input.split(',').map(item => item.trim()).filter(Boolean);
  return `Items: ${items.length}\nFirst: ${items[0] ?? '(empty)'}`;
});

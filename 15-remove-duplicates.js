addLesson({
  "title": "Remove duplicates",
  "description": "Use a Set to keep unique values.",
  "label": "Comma-separated items",
  "example": "red, blue, red, green, blue",
  "challenge": "Check whether uppercase and lowercase entries count as the same value."
}, function (input) {
  const items = input.split(',').map(item => item.trim()).filter(Boolean);
  return [...new Set(items)].join(', ');
});

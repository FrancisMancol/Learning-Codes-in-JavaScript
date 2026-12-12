addLesson({
  "title": "Clean up text",
  "description": "Chain string methods to trim and normalize text.",
  "label": "Text",
  "example": "  Hello   WORLD  ",
  "challenge": "Add extra spaces between words."
}, function (input) {
  return input.trim().toLowerCase().replace(/\s+/g, ' ');
});

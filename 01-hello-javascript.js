addLesson({
  "title": "Hello, JavaScript",
  "description": "Join text with a template literal.",
  "label": "Name",
  "example": "Ada",
  "challenge": "Try typing your own name."
}, function (input) {
  return `Hello, ${input || 'friend'}!`;
});

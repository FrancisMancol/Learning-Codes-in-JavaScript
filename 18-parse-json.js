addLesson({
  "title": "Parse JSON",
  "description": "Use try and catch to handle invalid JSON.",
  "label": "JSON text",
  "example": "{\"name\":\"Ada\",\"active\":true}",
  "challenge": "Remove a closing brace and run it again."
}, function (input) {
  try {
    const value = JSON.parse(input);
    return JSON.stringify(value, null, 2);
  } catch (error) {
    return `Invalid JSON: ${error.message}`;
  }
});

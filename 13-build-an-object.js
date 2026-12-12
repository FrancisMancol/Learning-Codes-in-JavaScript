addLesson({
  "title": "Build an object",
  "description": "Store related properties in an object and destructure them.",
  "label": "Name",
  "example": "Mina",
  "challenge": "Add a property and include it in the output."
}, function (input) {
  const student = { name: input || 'Mina', topic: 'JavaScript', lesson: 13 };
  const { name, topic, lesson } = student;
  return `${name} is studying ${topic}, lesson ${lesson}.`;
});

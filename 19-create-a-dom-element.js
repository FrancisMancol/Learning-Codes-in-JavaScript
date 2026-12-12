addLesson({
  "title": "Create a DOM element",
  "description": "Create a paragraph in JavaScript and place it in the preview.",
  "label": "Paragraph text",
  "example": "Created with JavaScript",
  "challenge": "Change p to strong and reload the page."
}, function (input, preview) {
  const paragraph = document.createElement('p');
  paragraph.textContent = input || 'An empty input uses this message.';
  preview.append(paragraph);
});

addLesson({
  "title": "Handle a click",
  "description": "Attach an event listener to a button created in JavaScript.",
  "label": "Button label",
  "example": "Count clicks",
  "challenge": "Run the example, then click the new button several times."
}, function (input, preview) {
  const button = document.createElement('button');
  button.textContent = input || 'Count clicks';
  const label = document.createElement('p');
  let count = 0;
  label.textContent = 'Clicks: 0';
  button.addEventListener('click', () => {
    count++;
    label.textContent = `Clicks: ${count}`;
  });
  preview.append(button, label);
});

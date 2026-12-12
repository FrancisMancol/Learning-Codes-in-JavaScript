const lessons = [];
const picker = document.querySelector('#lesson-picker');
const article = document.querySelector('#lesson');
const template = document.querySelector('#lesson-template');
const sourceLink = document.querySelector('#source-link');

function addLesson(details, run) {
  lessons.push({ ...details, run, source: document.currentScript.getAttribute('src') });
}

function showLesson(index) {
  const lesson = lessons[index];
  const content = template.content.cloneNode(true);
  const form = content.querySelector('form');
  const input = form.querySelector('input');
  const button = form.querySelector('button');
  const preview = content.querySelector('.preview');

  content.querySelector('h2').textContent = lesson.title;
  content.querySelector('.description').textContent = lesson.description;
  content.querySelector('form label').textContent = lesson.label;
  content.querySelector('code').textContent = lesson.run.toString();
  content.querySelector('.challenge').textContent = 'Try it: ' + lesson.challenge;
  input.value = lesson.example;
  preview.textContent = 'Run the example to see the result.';
  sourceLink.href = lesson.source;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    button.disabled = true;
    preview.replaceChildren();

    try {
      const result = lesson.run(input.value, preview);
      if (result instanceof Promise && !preview.hasChildNodes()) {
        preview.textContent = 'Running…';
      }
      const value = await result;
      if (value !== undefined) preview.textContent = String(value);
    } catch (error) {
      preview.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  });

  article.replaceChildren(content);
}

document.addEventListener('DOMContentLoaded', () => {
  lessons.forEach((lesson, index) => {
    picker.add(new Option((index + 1) + '. ' + lesson.title, index));
  });
  picker.addEventListener('change', () => showLesson(Number(picker.value)));
  showLesson(0);
});

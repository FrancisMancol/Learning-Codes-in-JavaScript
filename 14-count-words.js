addLesson({
  "title": "Count words",
  "description": "Use a Map to track how often each word appears.",
  "label": "Sentence",
  "example": "red blue red green blue red",
  "challenge": "Try the same word with different capitalization."
}, function (input) {
  const counts = new Map();
  const words = input.toLowerCase().match(/[a-z]+/g) ?? [];
  for (const word of words) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return [...counts].map(([word, count]) => `${word}: ${count}`).join('\n');
});

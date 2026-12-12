addLesson({
  "title": "Palindrome checker",
  "description": "Reverse a string and compare it with the original.",
  "label": "Word or phrase",
  "example": "Never odd or even",
  "challenge": "Try a phrase that includes punctuation."
}, function (input) {
  const clean = input.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!clean) return 'Enter an English word or phrase.';
  const reversed = [...clean].reverse().join('');
  return clean === reversed ? 'Palindrome' : 'Not a palindrome';
});

addLesson({
  "title": "Temperature converter",
  "description": "Put a reusable calculation inside a function.",
  "label": "Celsius",
  "example": "25",
  "challenge": "Find the Fahrenheit value of −40 °C."
}, function (input) {
  function toFahrenheit(celsius) {
    return celsius * 9 / 5 + 32;
  }
  return `${toFahrenheit(Number(input))} °F`;
});

# 🏋️‍♂️ Gym Pulse | Fitness Redefined

Gym Pulse is a modern, responsive fitness website designed for the 2026 aesthetics. It features a clean UI, professional navigation, and a functional BMI calculator to help users track their fitness journey.

## 🚀 Features
- **Modern UI:** Built with 2025/2026 aesthetic colors (Mocha & Blue).
- **Fully Responsive:** Works perfectly on Desktop, Tablets, and Mobile devices.
- **BMI Calculator:** A real-time calculator built with Vanilla JavaScript.
  Enter weight (kg) and height (cm), then click Calculate or press Enter —
  it shows your BMI, its WHO category, and the healthy weight range for
  your height.
- **Clean Structure:** Semantic HTML5 and modular CSS using Grid and Flexbox.

## 🛠️ Tech Stack
- **HTML5:** Semantic markup for better accessibility and SEO.
- **CSS3:** Custom properties (variables), Flexbox, and CSS Grid.
- **JavaScript:** DOM manipulation and logic for the calculator.

## 📂 Project Structure
```text
├── css/
│   └── style.css   # Main stylesheet
├── js/
│   └── script.js  # BMI Logic
├── tests/
│   └── test-bmi.js # BMI calculator tests (Node, no dependencies)
└── index.html      # Main Landing Page


```
This project is for normal blue print , you can use this for only give the concept and 
if you want some other project then meet and connect together with new ideas

## 🧪 Tests
No build step needed — the BMI calculator is covered by plain Node tests
(no dependencies, no browser):

```sh
node --test tests/test-bmi.js
```

The suite runs the real `js/script.js` against a tiny DOM stub and checks
valid results (BMI, category and healthy weight range), invalid inputs
(empty, non-numeric, zero, negative, below 1 kg, out of range), boundary
values, form-submit handling, and the page markup (unique section ids,
no inline `onclick`, labelled inputs, `aria-live` result).

## 📜 Changelog
- **2026-12-16:** BMI calculator is now a real form — pressing Enter in
  either input calculates, same as the Calculate button (the form uses
  `novalidate`, so the calculator's own error messages are still shown).
  The result now also shows the healthy weight range for your height
  (BMI 18.5–24.9), e.g. 56.7–76.3 kg at 175 cm. Fixed the weight lower
  bound: values under 1 kg (like 0.5) were accepted even though the
  input minimum and error message say 1 kg. Tests: 12 checks in
  `tests/test-bmi.js` (was 10), including the healthy-range output,
  the under-1-kg regression, boundary values and submit handling.
- **2026-11-24:** BMI calculator fixed — empty, non-numeric, zero or
  negative inputs now show a clear error instead of `Infinity` or a
  negative BMI; inputs are validated to 1–500 kg and 50–250 cm; categories
  now use the standard WHO cut-offs (25 / 30). Inputs have real `<label>`s
  and the result is announced via `aria-live="polite"`; inline `onclick`
  replaced with `addEventListener`; the duplicate `id="services"` is fixed
  (second section is now `id="specialities"`); the script moved to the end
  of `<body>`; visible `:focus-visible` outline added. Tests: 10 checks
  in `tests/test-bmi.js`, all passing (`node --test tests/test-bmi.js`).

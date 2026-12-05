# Calculator

A clean, responsive web-based calculator application built with vanilla HTML, CSS, and JavaScript. It supports standard arithmetic, chained expressions, context-aware percentage calculations, expression history, and full keyboard input.

## Technologies

- **HTML** (`Calculator/index.html`) — Semantic layout for the display, history bar, and 4-column button grid
- **CSS** (`Calculator/style.css`) — Flexbox centering, CSS Grid button layout, color-coded controls, and mobile responsiveness
- **JavaScript** (`Calculator/script.js`) — Stateful calculation engine, percentage logic, error handling, and keyboard event listeners

## Features and Functionality

- **Standard Arithmetic:** Supports addition (`+`), subtraction (`−`), multiplication (`×`), and division (`÷`) with chained operation evaluation.
- **Context-Aware Percentage (`%`):**
  - Standalone percentage (e.g., `60%` evaluates to `0.6`).
  - Addition and subtraction percentages (e.g., `100 + 10%` evaluates to `110`, `100 - 10%` evaluates to `90`).
  - Multiplication and division percentages (e.g., `200 * 50%` evaluates to `100`, `100 / 50%` evaluates to `200`).
- **Expression History Display:** Displays the active expression and completed equation in the history line above the main read-only display.
- **Clear Controls:**
  - `AC` (All Clear): Resets the current input, previous operand, operator, percentage state, and expression history.
  - `C` (Clear): Removes the last entered digit/percentage flag or resets after a result or error.
- **Input & Error Handling:**
  - Prevents multiple decimal points in a single operand.
  - Rounds floating-point results to 10 decimal places (`Math.round(num * 1e10) / 1e10`) to avoid precision artifacts.
  - Catches division by zero (including percentage division by `0%`) and displays `Error` with a `"Cannot divide by zero"` message.
- **Keyboard Support:**
  - `0`–`9`, `.` — Enter numbers and decimal points
  - `+`, `-`, `*`, `/`, `%` — Select operators or apply percentage
  - `Enter` or `=` — Evaluate the expression
  - `Backspace` — Clear last entry (`C`)
  - `Escape` — All clear (`AC`)
- **Responsive Design:** Adapts cleanly to narrow viewports (`<= 400px`).

## Project Structure

```text
.
├── README.md
└── Calculator/
    ├── index.html   # Calculator UI structure and button controls
    ├── style.css    # Styling, button states, and responsive media query
    └── script.js    # Arithmetic, percentage logic, and keyboard shortcuts
```

## Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/Kamakhya07/Calculator_FSD.git
   cd Calculator_FSD
   ```

2. Open the app in your browser using either option:
   - **Direct open:** Double-click `Calculator/index.html` (or open it from your browser's file menu).
   - **Local static server:**
     ```bash
     cd Calculator
     python -m http.server 8000
     ```
     Then visit `http://localhost:8000` in your browser.

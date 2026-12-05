const display = document.getElementById('display');
const historyText = document.getElementById('history');
const buttons = document.querySelectorAll('.btn');

let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetScreen = false;

function updateDisplay() {
  display.value = currentInput;
}

function clearAll() {
  currentInput = '0';
  previousInput = '';
  operator = null;
  shouldResetScreen = false;
  historyText.textContent = '';
  updateDisplay();
}

function clearLast() {
  if (currentInput === 'Error' || shouldResetScreen) {
    currentInput = '0';
    shouldResetScreen = false;
  } else if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = '0';
  }
  updateDisplay();
}

function appendNumber(value) {
  if (currentInput === 'Error') {
    currentInput = '0';
  }

  if (shouldResetScreen) {
    currentInput = '0';
    shouldResetScreen = false;
  }

  // Prevent multiple decimal points in the same number
  if (value === '.' && currentInput.includes('.')) {
    return;
  }

  if (currentInput === '0' && value !== '.') {
    currentInput = value;
  } else {
    currentInput += value;
  }

  updateDisplay();
}

function chooseOperator(op) {
  if (currentInput === 'Error') {
    return;
  }

  // Handle percentage: if dividing (e.g., 664 ÷ 800 %), compute (num1 / num2) * 100
  if (op === '%') {
    if (operator === '/' && !shouldResetScreen) {
      const num1 = parseFloat(previousInput);
      const num2 = parseFloat(currentInput);

      if (isNaN(num1) || isNaN(num2)) {
        currentInput = 'Error';
        updateDisplay();
        return;
      }

      if (num2 === 0) {
        currentInput = 'Error';
        historyText.textContent = 'Cannot divide by zero';
        operator = null;
        shouldResetScreen = true;
        updateDisplay();
        return;
      }

      const result = Math.round(((num1 / num2) * 100) * 100000000) / 100000000;
      historyText.textContent = `${previousInput} ÷ ${currentInput} % =`;
      currentInput = String(result);
      operator = null;
      shouldResetScreen = true;
      updateDisplay();
      return;
    }

    const num = parseFloat(currentInput);
    if (!isNaN(num)) {
      currentInput = String(num / 100);
      updateDisplay();
    }
    return;
  }

  if (operator !== null && !shouldResetScreen) {
    calculate();
  }

  previousInput = currentInput;
  operator = op;
  shouldResetScreen = true;

  const symbol = op === '*' ? '×' : op === '/' ? '÷' : op;
  historyText.textContent = `${previousInput} ${symbol}`;
}

function calculate() {
  if (operator === null || shouldResetScreen) {
    return;
  }

  const num1 = parseFloat(previousInput);
  const num2 = parseFloat(currentInput);

  if (isNaN(num1) || isNaN(num2)) {
    currentInput = 'Error';
    updateDisplay();
    return;
  }

  let result;

  if (operator === '+') {
    result = num1 + num2;
  } else if (operator === '-') {
    result = num1 - num2;
  } else if (operator === '*') {
    result = num1 * num2;
  } else if (operator === '/') {
    if (num2 === 0) {
      currentInput = 'Error';
      historyText.textContent = 'Cannot divide by zero';
      operator = null;
      shouldResetScreen = true;
      updateDisplay();
      return;
    }
    result = num1 / num2;
  }

  // Round floating point precision issues (e.g. 0.1 + 0.2)
  result = Math.round(result * 100000000) / 100000000;

  const symbol = operator === '*' ? '×' : operator === '/' ? '÷' : operator;
  historyText.textContent = `${previousInput} ${symbol} ${currentInput} =`;

  currentInput = String(result);
  operator = null;
  shouldResetScreen = true;
  updateDisplay();
}

// Button click events
buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (action === 'ac') {
      clearAll();
    } else if (action === 'c') {
      clearLast();
    } else if (action === 'equals') {
      calculate();
    } else if (['+', '-', '*', '/', '%'].includes(value)) {
      chooseOperator(value);
    } else if (value !== undefined) {
      appendNumber(value);
    }
  });
});

// Keyboard support
document.addEventListener('keydown', (event) => {
  const key = event.key;

  if ((key >= '0' && key <= '9') || key === '.') {
    appendNumber(key);
  } else if (['+', '-', '*', '/', '%'].includes(key)) {
    chooseOperator(key);
  } else if (key === 'Enter' || key === '=') {
    event.preventDefault();
    calculate();
  } else if (key === 'Backspace') {
    clearLast();
  } else if (key === 'Escape') {
    clearAll();
  }
});

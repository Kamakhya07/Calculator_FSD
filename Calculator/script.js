const display = document.getElementById('display');
const historyText = document.getElementById('history');
const buttons = document.querySelectorAll('.btn');

let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetScreen = false;
let isPercentage = false;
let historyExpression = '';

function getOperatorSymbol(op) {
  if (op === '*') return '×';
  if (op === '/') return '÷';
  if (op === '-') return '−';
  return op;
}

function roundResult(num) {
  if (!Number.isFinite(num)) return num;
  return Math.round(num * 1e10) / 1e10;
}

function updateDisplay() {
  display.value = isPercentage ? `${currentInput}%` : currentInput;
}

function clearAll() {
  currentInput = '0';
  previousInput = '';
  operator = null;
  shouldResetScreen = false;
  isPercentage = false;
  historyExpression = '';
  historyText.textContent = '';
  updateDisplay();
}

function clearLast() {
  if (currentInput === 'Error' || shouldResetScreen) {
    currentInput = '0';
    shouldResetScreen = false;
    isPercentage = false;
  } else if (isPercentage) {
    isPercentage = false;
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
    isPercentage = false;
  }

  if (shouldResetScreen || isPercentage) {
    currentInput = '0';
    shouldResetScreen = false;
    isPercentage = false;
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

function applyPercentage() {
  if (currentInput === 'Error' || isPercentage) {
    return;
  }

  // If an operator was just pressed without a second operand, do not apply %
  if (operator !== null && shouldResetScreen) {
    return;
  }

  isPercentage = true;
  updateDisplay();
}

function chooseOperator(op) {
  if (op === '%') {
    applyPercentage();
    return;
  }

  if (currentInput === 'Error') {
    return;
  }

  if (operator !== null && !shouldResetScreen) {
    const rightOperand = isPercentage ? `${currentInput}%` : currentInput;
    historyExpression = historyExpression
      ? `${historyExpression} ${rightOperand} ${getOperatorSymbol(op)}`
      : `${previousInput} ${getOperatorSymbol(operator)} ${rightOperand} ${getOperatorSymbol(op)}`;

    calculate(true);
    if (currentInput === 'Error') {
      historyExpression = '';
      return;
    }
  } else if (operator !== null && shouldResetScreen) {
    // Replace the last operator in historyExpression
    historyExpression = historyExpression.slice(0, -1) + getOperatorSymbol(op);
  } else {
    historyExpression = `${currentInput} ${getOperatorSymbol(op)}`;
  }

  previousInput = currentInput;
  operator = op;
  shouldResetScreen = true;
  isPercentage = false;

  historyText.textContent = historyExpression;
}

function calculate(isChained = false) {
  // Case 1: Standalone percentage (e.g., 60% = 0.6)
  if (operator === null && isPercentage) {
    const num = parseFloat(currentInput);
    if (isNaN(num)) {
      currentInput = 'Error';
      isPercentage = false;
      updateDisplay();
      return;
    }

    const result = roundResult(num / 100);
    historyText.textContent = `${currentInput}% =`;
    currentInput = String(result);
    isPercentage = false;
    shouldResetScreen = true;
    updateDisplay();
    return;
  }

  if (operator === null || shouldResetScreen) {
    return;
  }

  const num1 = parseFloat(previousInput);
  const num2 = parseFloat(currentInput);

  if (isNaN(num1) || isNaN(num2)) {
    currentInput = 'Error';
    isPercentage = false;
    updateDisplay();
    return;
  }

  let result;

  if (isPercentage) {
    // Context-aware percentage calculation
    if (operator === '+') {
      result = num1 + (num1 * num2) / 100;
    } else if (operator === '-') {
      result = num1 - (num1 * num2) / 100;
    } else if (operator === '*') {
      result = num1 * (num2 / 100);
    } else if (operator === '/') {
      if (num2 === 0) {
        currentInput = 'Error';
        historyText.textContent = 'Cannot divide by zero';
        operator = null;
        isPercentage = false;
        shouldResetScreen = true;
        updateDisplay();
        return;
      }
      result = num1 / (num2 / 100);
    }
  } else {
    // Standard arithmetic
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
  }

  result = roundResult(result);

  const symbol = getOperatorSymbol(operator);
  const rightOperand = isPercentage ? `${currentInput}%` : currentInput;
  if (!isChained) {
    historyText.textContent = historyExpression
      ? `${historyExpression} ${rightOperand} =`
      : `${previousInput} ${symbol} ${rightOperand} =`;
    historyExpression = '';
  }

  currentInput = String(result);
  operator = null;
  isPercentage = false;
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

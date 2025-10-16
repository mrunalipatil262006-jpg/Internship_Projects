// calculator.js
const display = document.getElementById('display');

function appendNumber(num) {
  if(display.value === '0' && num !== '.') display.value = num;
  else display.value += num;
}

function appendOperator(op) {
  const lastChar = display.value.slice(-1);
  if(['+', '-', '*', '/'].includes(lastChar)) return;
  display.value += op;
}

function clearDisplay() {
  display.value = '';
}

function deleteChar() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = 'Error';
  }
}

// Keyboard support
window.addEventListener('keydown', (e) => {
  if(e.key >= '0' && e.key <= '9') appendNumber(e.key);
  if(['+', '-', '*', '/'].includes(e.key)) appendOperator(e.key);
  if(e.key === 'Enter') calculate();
  if(e.key === 'Backspace') deleteChar();
  if(e.key === 'Escape') clearDisplay();
  if(e.key === '.') appendNumber('.');
});


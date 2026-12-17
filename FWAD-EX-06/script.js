let current = "0";
let previous = "";
let operator = null;
let justCalculated = false;

const screen = document.getElementById("screen");
const history = document.getElementById("history");

function updateDisplay() {
  screen.textContent = current;
  history.textContent = operator ? previous + " " + operator : "";
}

function appendNumber(num) {
  if (justCalculated) {
    current = "0";
    justCalculated = false;
  }
  if (current === "Error") current = "0";
  if (num === "." && current.includes(".")) return;
  current = (current === "0" && num !== ".") ? num : current + num;
  updateDisplay();
}

function chooseOperator(op) {
  if (current === "Error") return;
  if (operator && !justCalculated) calculate();
  if (current === "Error") return;
  previous = current;
  operator = op;
  current = "0";
  justCalculated = false;
  updateDisplay();
}

function calculate() {
  if (!operator) return;
  const a = parseFloat(previous);
  const b = parseFloat(current);
  let result;

  switch (operator) {
    case "+": result = a + b; break;
    case "−": result = a - b; break;
    case "×": result = a * b; break;
    case "÷":
      if (b === 0) {
        current = "Error";
        operator = null;
        previous = "";
        screen.textContent = current;
        history.textContent = "Cannot divide by zero";
        return;
      }
      result = a / b;
      break;
  }

  current = String(parseFloat(result.toFixed(10)));
  operator = null;
  previous = "";
  justCalculated = true;
  updateDisplay();
}

function percent() {
  if (current === "Error") return;
  current = String(parseFloat((parseFloat(current) / 100).toFixed(10)));
  updateDisplay();
}

function clearAll() {
  current = "0";
  previous = "";
  operator = null;
  justCalculated = false;
  updateDisplay();
}

function deleteLast() {
  if (current === "Error" || justCalculated) {
    clearAll();
    return;
  }
  current = current.length > 1 ? current.slice(0, -1) : "0";
  updateDisplay();
}

document.addEventListener("keydown", (e) => {
  if (/^[0-9.]$/.test(e.key)) appendNumber(e.key);
  else if (e.key === "+") chooseOperator("+");
  else if (e.key === "-") chooseOperator("−");
  else if (e.key === "*") chooseOperator("×");
  else if (e.key === "/") { e.preventDefault(); chooseOperator("÷"); }
  else if (e.key === "%") percent();
  else if (e.key === "Enter" || e.key === "=") calculate();
  else if (e.key === "Backspace") deleteLast();
  else if (e.key === "Escape") clearAll();
});

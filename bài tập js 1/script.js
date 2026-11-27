// Máy tính cơ bản: + − × ÷ % và xóa
const screen = document.getElementById("screen");
const historyEl = document.getElementById("history");

let current = "0";   // số đang nhập
let previous = null; // số đã nhập trước đó
let operator = null; // phép tính đang chọn
let justEvaluated = false;

function updateScreen() {
  screen.textContent = current;
}

function inputNumber(n) {
  if (justEvaluated) { current = "0"; justEvaluated = false; }
  if (n === "." && current.includes(".")) return;
  if (current === "0" && n !== ".") current = n;
  else current += n;
}

function calculate(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "−": return a - b;
    case "×": return a * b;
    case "÷": return b === 0 ? "Lỗi" : a / b;
  }
}

function chooseOperator(op) {
  // Nếu đã có sẵn phép tính chờ thì tính luôn
  if (operator && !justEvaluated && previous !== null) {
    equal(true);
  }
  previous = parseFloat(current);
  operator = op;
  historyEl.textContent = previous + " " + op;
  current = "0";
  justEvaluated = false;
}

function equal(keepOperator = false) {
  if (operator === null || previous === null) return;
  const b = parseFloat(current);
  const result = calculate(previous, b, operator);
  historyEl.textContent = previous + " " + operator + " " + b + " =";
  current = result === "Lỗi" ? "Lỗi" : String(parseFloat(result.toFixed(10)));
  if (!keepOperator) {
    previous = null;
    operator = null;
    justEvaluated = true;
  }
}

function clearAll() {
  current = "0"; previous = null; operator = null;
  justEvaluated = false; historyEl.textContent = "";
}

document.querySelector(".keys").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  if (current === "Lỗi") clearAll();

  if (btn.dataset.num !== undefined) inputNumber(btn.dataset.num);
  else if (btn.dataset.op) chooseOperator(btn.dataset.op);
  else if (btn.dataset.action === "equal") equal();
  else if (btn.dataset.action === "clear") clearAll();
  else if (btn.dataset.action === "back") {
    current = current.length > 1 ? current.slice(0, -1) : "0";
  } else if (btn.dataset.action === "percent") {
    current = String(parseFloat(current) / 100);
  }
  updateScreen();
});

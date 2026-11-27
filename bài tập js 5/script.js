// Trò chơi đoán số: máy chọn ngẫu nhiên 1 số từ 1 đến 100
const MAX_TRIES = 7;

const form = document.getElementById("form");
const guessEl = document.getElementById("guess");
const submitBtn = document.getElementById("submit");
const messageEl = document.getElementById("message");
const leftEl = document.getElementById("left");
const pastEl = document.getElementById("past");
const restartBtn = document.getElementById("restart");

let secret, tries, guesses;

function newGame() {
  secret = Math.floor(Math.random() * 100) + 1;
  tries = MAX_TRIES;
  guesses = [];
  messageEl.textContent = "";
  messageEl.className = "message";
  leftEl.textContent = tries;
  pastEl.textContent = "—";
  guessEl.value = "";
  guessEl.disabled = false;
  submitBtn.disabled = false;
  restartBtn.classList.add("hidden");
  guessEl.focus();
}

function endGame() {
  guessEl.disabled = true;
  submitBtn.disabled = true;
  restartBtn.classList.remove("hidden");
}

function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = "message " + type;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const n = Number(guessEl.value);

  if (!Number.isInteger(n) || n < 1 || n > 100) {
    showMessage("Hãy nhập số nguyên từ 1 đến 100", "high");
    return;
  }
  if (guesses.includes(n)) {
    showMessage("Bạn đã đoán số " + n + " rồi", "high");
    return;
  }

  guesses.push(n);
  tries--;
  leftEl.textContent = tries;
  pastEl.textContent = guesses.join(", ");

  if (n === secret) {
    showMessage("Chính xác! Bạn đoán đúng sau " + guesses.length + " lượt", "win");
    endGame();
  } else if (tries === 0) {
    showMessage("Hết lượt! Số cần đoán là " + secret, "lose");
    endGame();
  } else if (n < secret) {
    showMessage("Số " + n + " quá thấp, thử số lớn hơn", "low");
  } else {
    showMessage("Số " + n + " quá cao, thử số nhỏ hơn", "high");
  }

  guessEl.value = "";
  guessEl.focus();
});

restartBtn.addEventListener("click", newGame);

newGame();

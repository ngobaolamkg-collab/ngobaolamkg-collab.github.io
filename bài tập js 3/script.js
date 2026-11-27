// ---------- Đồng hồ ----------
const clockEl = document.getElementById("clock");
const dateEl = document.getElementById("date");

function pad(n) { return String(n).padStart(2, "0"); }

function updateClock() {
  const now = new Date();
  clockEl.textContent = pad(now.getHours()) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds());
  dateEl.textContent = now.toLocaleDateString("vi-VN", {
    weekday: "long", day: "2-digit", month: "2-digit", year: "numeric"
  });
}
updateClock();
setInterval(updateClock, 1000);

// ---------- Bấm giờ ----------
const swEl = document.getElementById("stopwatch");
let startTime = 0;     // thời điểm bắt đầu chạy
let elapsed = 0;       // thời gian đã chạy (ms) trước lần dừng gần nhất
let timer = null;

function formatTime(ms) {
  const tenth = Math.floor((ms % 1000) / 100);
  const totalSec = Math.floor(ms / 1000);
  const s = totalSec % 60;
  const m = Math.floor(totalSec / 60) % 60;
  const h = Math.floor(totalSec / 3600);
  return pad(h) + ":" + pad(m) + ":" + pad(s) + "." + tenth;
}

function tick() {
  swEl.textContent = formatTime(elapsed + (Date.now() - startTime));
}

document.getElementById("start").addEventListener("click", () => {
  if (timer) return;                 // đang chạy rồi thì bỏ qua
  startTime = Date.now();
  timer = setInterval(tick, 100);
});

document.getElementById("stop").addEventListener("click", () => {
  if (!timer) return;
  clearInterval(timer);
  timer = null;
  elapsed += Date.now() - startTime;
});

document.getElementById("reset").addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
  elapsed = 0;
  swEl.textContent = formatTime(0);
});

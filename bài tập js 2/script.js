// Todo list: thêm, đánh dấu xong, xóa, lọc, lưu bằng localStorage
const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");
const count = document.getElementById("count");
const filterButtons = document.querySelectorAll(".filters button");

let tasks = [];
let filter = "all";

// Đọc dữ liệu đã lưu (nếu có)
try {
  tasks = JSON.parse(localStorage.getItem("tasks")) || [];
} catch (e) {
  tasks = [];
}

function save() {
  try { localStorage.setItem("tasks", JSON.stringify(tasks)); } catch (e) {}
}

function render() {
  list.innerHTML = "";

  const shown = tasks.filter((t) => {
    if (filter === "todo") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  if (shown.length === 0) {
    list.innerHTML = '<li class="empty">Chưa có công việc nào</li>';
  }

  shown.forEach((t) => {
    const li = document.createElement("li");
    if (t.done) li.classList.add("done");

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = t.done;
    cb.addEventListener("change", () => { t.done = cb.checked; save(); render(); });

    const span = document.createElement("span");
    span.textContent = t.text;   // textContent để tránh chèn HTML lạ

    const del = document.createElement("button");
    del.className = "del";
    del.textContent = "✕";
    del.title = "Xóa";
    del.addEventListener("click", () => {
      tasks = tasks.filter((x) => x.id !== t.id);
      save(); render();
    });

    li.append(cb, span, del);
    list.appendChild(li);
  });

  const left = tasks.filter((t) => !t.done).length;
  count.textContent = "Còn " + left + " việc chưa xong / " + tasks.length + " việc";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now(), text: text, done: false });
  input.value = "";
  save(); render();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    render();
  });
});

render();

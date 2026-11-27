// Kiểm tra dữ liệu form bằng JavaScript
const form = document.getElementById("form");
const nameEl = document.getElementById("name");
const emailEl = document.getElementById("email");
const phoneEl = document.getElementById("phone");
const passEl = document.getElementById("pass");
const pass2El = document.getElementById("pass2");
const successEl = document.getElementById("success");

function setError(input, message) {
  const field = input.parentElement;
  field.classList.add("invalid");
  field.classList.remove("valid");
  field.querySelector(".error").textContent = message;
}

function setOk(input) {
  const field = input.parentElement;
  field.classList.remove("invalid");
  field.classList.add("valid");
  field.querySelector(".error").textContent = "";
}

// Mỗi hàm kiểm tra trả về true nếu hợp lệ
function checkName() {
  const v = nameEl.value.trim();
  if (v.length < 3) { setError(nameEl, "Họ tên phải có ít nhất 3 ký tự"); return false; }
  setOk(nameEl); return true;
}

function checkEmail() {
  const v = emailEl.value.trim();
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(v)) { setError(emailEl, "Email không hợp lệ"); return false; }
  setOk(emailEl); return true;
}

function checkPhone() {
  const v = phoneEl.value.trim();
  const re = /^(0|\+84)\d{9}$/;   // 0xxxxxxxxx hoặc +84xxxxxxxxx
  if (!re.test(v)) { setError(phoneEl, "Số điện thoại phải có 10 số, bắt đầu bằng 0"); return false; }
  setOk(phoneEl); return true;
}

function checkPass() {
  const v = passEl.value;
  if (v.length < 6) { setError(passEl, "Mật khẩu phải có ít nhất 6 ký tự"); return false; }
  if (!/\d/.test(v) || !/[a-zA-Z]/.test(v)) { setError(passEl, "Mật khẩu cần có cả chữ và số"); return false; }
  setOk(passEl); return true;
}

function checkPass2() {
  if (pass2El.value === "" || pass2El.value !== passEl.value) {
    setError(pass2El, "Mật khẩu nhập lại không khớp"); return false;
  }
  setOk(pass2El); return true;
}

// Kiểm tra ngay khi người dùng rời khỏi ô nhập
nameEl.addEventListener("blur", checkName);
emailEl.addEventListener("blur", checkEmail);
phoneEl.addEventListener("blur", checkPhone);
passEl.addEventListener("blur", checkPass);
pass2El.addEventListener("blur", checkPass2);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  // Gọi hết cả 5 hàm để hiện toàn bộ lỗi cùng lúc
  const results = [checkName(), checkEmail(), checkPhone(), checkPass(), checkPass2()];
  if (results.every(Boolean)) {
    successEl.textContent = "Đăng ký thành công!";
    form.reset();
    form.querySelectorAll(".field").forEach((f) => f.classList.remove("valid"));
  } else {
    successEl.textContent = "";
  }
});

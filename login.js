const loginForm = document.getElementById("loginForm");
const forgotForm = document.getElementById("forgotForm");

function getUsers() {
  try { return JSON.parse(localStorage.getItem("users")) || []; }
  catch (e) { return []; }
}

/* ===== Login ===== */
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  const user = getUsers().find((u) => u.email === email && u.password === password);

  if (user) {
    localStorage.setItem("user", JSON.stringify({ email: user.email }));
    window.location.href = "index.html";
  } else {
    document.getElementById("info").textContent = "";
    error.textContent = "Email atau password salah.";
  }
});

/* ===== Pindah antara form login dan lupa password ===== */
document.getElementById("forgotLink").addEventListener("click", (e) => {
  e.preventDefault();
  loginForm.hidden = true;
  forgotForm.hidden = false;
  document.getElementById("fEmail").value = document.getElementById("email").value;
});

document.getElementById("backLogin").addEventListener("click", (e) => {
  e.preventDefault();
  forgotForm.hidden = true;
  loginForm.hidden = false;
  document.getElementById("fError").textContent = "";
});

/* ===== Reset password ===== */
forgotForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("fEmail").value.trim().toLowerCase();
  const pass = document.getElementById("fPass").value;
  const confirm = document.getElementById("fConfirm").value;
  const fError = document.getElementById("fError");

  if (pass !== confirm) {
    fError.textContent = "Password tidak sama.";
    return;
  }

  const users = getUsers();
  const i = users.findIndex((u) => u.email === email);

  if (i === -1) {
    fError.textContent = "Email belum terdaftar.";
    return;
  }

  users[i].password = pass;
  localStorage.setItem("users", JSON.stringify(users));

  forgotForm.reset();
  fError.textContent = "";
  forgotForm.hidden = true;
  loginForm.hidden = false;
  document.getElementById("error").textContent = "";
  document.getElementById("info").textContent = "Password berhasil diubah. Silakan login.";
  document.getElementById("email").value = email;
  document.getElementById("password").value = "";
});
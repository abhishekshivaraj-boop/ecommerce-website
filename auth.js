function register() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (!user || !pass) {
    alert("Fill all fields");
    return;
  }

  localStorage.setItem("user", JSON.stringify({ user, pass }));
  alert("Registration successful!");
}

function login() {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (storedUser && user === storedUser.user && pass === storedUser.pass) {
    alert("Login successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid credentials");
  }
}
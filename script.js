document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Stop form from submitting normally

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const error = document.getElementById("error");

  // Replace with real login logic or API call
  const validUsername = "admin";
  const validPassword = "1234";

  if (username === validUsername && password === validPassword) {
    alert("Login successful!");
    window.location.href = "index.html"; // Replace with your target page
  } else {
    error.textContent = "Invalid username or password";
  }
});

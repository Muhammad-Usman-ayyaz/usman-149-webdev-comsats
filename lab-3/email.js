const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const input = document.querySelector("#email");
const message = document.querySelector("#message");

input.addEventListener("input", () => {
  const value = input.value.trim();

  if (value === "") {
    input.className = "";
    message.className = "message";
    message.textContent = "";
  } else if (emailPattern.test(value)) {
    input.className = "ok";
    message.className = "message ok";
    message.textContent = "✓ Valid email";
  } else {
    input.className = "bad";
    message.className = "message bad";
    message.textContent = "Enter a valid email, like name@example.com";
  }
});

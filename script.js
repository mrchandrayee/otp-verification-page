const inputs = [...document.querySelectorAll(".otp-input")];
const form = document.getElementById("otpForm");
const feedback = document.getElementById("feedback");
const resendLink = document.getElementById("resendLink");
const demoCode = "4567";

function showMessage(message, success = false) {
  feedback.textContent = message;
  feedback.classList.toggle("success", success);
}

function updateInput(input) {
  input.classList.toggle("filled", input.value.length > 0);
}

inputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    // Keep only one numeric character in each box.
    input.value = input.value.replace(/\D/g, "").slice(-1);
    updateInput(input);
    if (input.value && index < inputs.length - 1) inputs[index + 1].focus();
    showMessage("");
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Backspace" && !input.value && index > 0) {
      inputs[index - 1].focus();
    }
    if (event.key === "ArrowLeft" && index > 0) inputs[index - 1].focus();
    if (event.key === "ArrowRight" && index < inputs.length - 1) inputs[index + 1].focus();
    if (event.key === "Enter") form.requestSubmit();
  });

  input.addEventListener("paste", (event) => {
    const pasted = (event.clipboardData || window.clipboardData).getData("text");
    const digits = pasted.replace(/\D/g, "").slice(0, inputs.length).split("");
    if (!digits.length) return;
    event.preventDefault();
    digits.forEach((digit, i) => {
      inputs[i].value = digit;
      updateInput(inputs[i]);
    });
    inputs[Math.min(digits.length, inputs.length - 1)].focus();
    showMessage("");
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const enteredCode = inputs.map(input => input.value).join("");
  if (enteredCode.length !== inputs.length) {
    showMessage("Please enter all 4 digits.");
    inputs.find(input => !input.value)?.focus();
    return;
  }
  if (enteredCode === demoCode) {
    showMessage("OTP verified successfully!", true);
  } else {
    showMessage("Incorrect OTP. Please try again.");
    inputs.forEach(input => { input.value = ""; updateInput(input); });
    inputs[0].focus();
  }
});

resendLink.addEventListener("click", (event) => {
  event.preventDefault();
  inputs.forEach(input => { input.value = ""; updateInput(input); });
  inputs[0].focus();
  showMessage("A new demo code is ready: 4567", true);
});

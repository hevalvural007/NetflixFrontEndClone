// Form Validation
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

form.addEventListener("submit", (e) => {
  let isValid = true;

  // Name Validation
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required.");
    isValid = false;
  } else {
    hideError(nameInput);
  }

  // Email Validation
  if (!isValidEmail(emailInput.value)) {
    showError(emailInput, "Please enter a valid email address.");
    isValid = false;
  } else {
    hideError(emailInput);
  }

  // Message Validation
  if (messageInput.value.trim() === "") {
    showError(messageInput, "Message cannot be empty.");
    isValid = false;
  } else {
    hideError(messageInput);
  }

  if (!isValid) {
    e.preventDefault(); // Formun gönderilmesini engelle
  }
});

function showError(input, message) {
  const formGroup = input.parentElement;
  const errorMessage = formGroup.querySelector(".error-message");
  errorMessage.textContent = message;
  errorMessage.style.display = "block";
}

function hideError(input) {
  const formGroup = input.parentElement;
  const errorMessage = formGroup.querySelector(".error-message");
  errorMessage.style.display = "none";
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

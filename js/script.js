"use strict";

const form = document.querySelector("#redirect-form");
const phoneInput = document.querySelector("#phone");
const errorMessage = document.querySelector("#phone-error");

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  phoneInput.setAttribute("aria-invalid", "true");
  phoneInput.focus();
}

function clearError() {
  errorMessage.textContent = "";
  errorMessage.hidden = true;
  phoneInput.removeAttribute("aria-invalid");
}

phoneInput.addEventListener("input", clearError);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearError();

  const phoneNumber = phoneInput.value.replace(/\D/g, "");

  if (!phoneNumber) {
    showError("Digite o número do contato com o código do país.");
    return;
  }

  if (phoneNumber.length < 8 || phoneNumber.length > 15) {
    showError("Confira o número: use entre 8 e 15 dígitos, incluindo o código do país.");
    return;
  }

  window.location.assign(`https://wa.me/${phoneNumber}`);
});

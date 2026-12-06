const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let valid = true;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const category = document.getElementById("category");
  const message = document.getElementById("message");

  document.querySelectorAll("small").forEach((error) => {
    error.textContent = "";
  });

  document.getElementById("success").textContent = "";

  if (name.value.trim().length < 2) {
    document.getElementById("nameError").textContent =
      "Enter at least 2 characters.";
    valid = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    document.getElementById("emailError").textContent =
      "Enter a valid email address.";
    valid = false;
  }

  if (!category.value) {
    document.getElementById("categoryError").textContent =
      "Please select a category.";
    valid = false;
  }

  if (message.value.trim().length < 10) {
    document.getElementById("messageError").textContent =
      "Message must contain at least 10 characters.";
    valid = false;
  }

  if (valid) {
    document.getElementById("success").textContent =
      "Your message has been validated successfully!";
    form.reset();
  }
});

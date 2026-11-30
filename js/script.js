document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const alertBox = document.getElementById("successAlert");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        alertBox.classList.add("d-none");
      } else {
        form.classList.remove("was-validated");
        alertBox.classList.remove("d-none");
        form.reset();
      }
    });
  }
});

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {

        formMessage.textContent = "Please fill in all fields.";
        formMessage.style.color = "#d71920";

        return;
    }

    formMessage.textContent =
        "Thank you, " + name + "! Your form has been completed successfully.";

    formMessage.style.color = "green";

    contactForm.reset();
});
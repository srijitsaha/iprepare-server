const contactForm = document.getElementById("contact-us-form");
const submitStatus = document.getElementById("submit-status");


contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "iPrepare support request");
    const message = String(data.get("message") ?? "");
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    submitStatus.classList.remove("hidden");

    let generatedURL = `mailto:support@iprepare.com?subject=${subject}&body=${body}`;

    window.location.href = encodeURI(generatedURL);
});
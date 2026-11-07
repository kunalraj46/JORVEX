const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("clientName").value;
    const email = document.getElementById("clientEmail").value;
    const service = document.getElementById("projectType").value;
    const details = document.getElementById("projectDetails").value;

    const message = `Hello JORVEX Technologies!

Name: ${name}
Email: ${email}
Service: ${service}

Project Details:
${details}`;

    const phone = "919162499992";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
});
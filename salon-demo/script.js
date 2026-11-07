const appointmentForm = document.getElementById("appointmentForm");

appointmentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get customer details
    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const service = document.getElementById("serviceType").value;
    const date = document.getElementById("appointmentDate").value;

    // Check empty fields
    if (!name || !phone || !service || !date) {
        alert("Please fill in all the details.");
        return;
    }

    // WhatsApp message
    const message = `Hello NOIRÉ STUDIO!

I would like to book an appointment.

Name: ${name}
Phone: ${phone}
Service: ${service}
Preferred Date: ${date}

Please confirm my appointment. Thank you!`;

    // WhatsApp number
    const whatsappNumber = "919999999999";

    // Open WhatsApp
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
});
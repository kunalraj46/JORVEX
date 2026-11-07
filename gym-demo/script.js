const joinForm = document.getElementById("joinForm");

joinForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("memberName").value.trim();
    const phone = document.getElementById("memberPhone").value.trim();
    const plan = document.getElementById("memberPlan").value;

    const message = `Hello IRONVAULT FITNESS!

I am interested in joining your gym.

Name: ${name}
Phone: ${phone}
Membership Plan: ${plan}

Please share more details.

Thank you!`;

    // Demo number: replace with actual gym WhatsApp number
    const gymNumber = "919999999999";

    const whatsappURL =
        `https://wa.me/${gymNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
});
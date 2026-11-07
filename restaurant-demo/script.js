const reservationForm = document.getElementById("reservationForm");

reservationForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("guestName").value.trim();
    const phoneNumber = document.getElementById("guestPhone").value.trim();
    const date = document.getElementById("bookingDate").value;
    const guests = document.getElementById("guestCount").value;

    const message = `Hello EMBER & OAK!

I would like to request a table reservation.

Name: ${name}
Phone: ${phoneNumber}
Date: ${date}
Guests: ${guests}

Please confirm my reservation.

Thank you!`;

    // Replace this demo number with the restaurant's actual WhatsApp number
    const restaurantNumber = "919999999999";

    const whatsappURL =
        `https://wa.me/${restaurantNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
});
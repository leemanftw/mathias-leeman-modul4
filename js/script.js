document.addEventListener("DOMContentLoaded", () => {
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const mainNav = document.getElementById("main-nav");

  if (hamburgerBtn && mainNav) {
    hamburgerBtn.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
      hamburgerBtn.setAttribute("aria-label", isOpen ? "Stäng meny" : "Öppna meny");
    });
  }

  const bookingForm = document.getElementById("booking-form");
  const bookingFeedback = document.getElementById("booking-feedback");

  if (bookingForm && bookingFeedback) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const checkin = document.getElementById("checkin").value;
      const checkout = document.getElementById("checkout").value;
      const name = document.getElementById("full-name").value.trim();
      const email = document.getElementById("email").value.trim();

      if (!checkin || !checkout || !name || !email) {
        bookingFeedback.textContent = "Fyll i alla obligatoriska fält.";
        return;
      }

      if (checkout <= checkin) {
        bookingFeedback.textContent = "Utcheckning måste vara efter incheckning.";
        return;
      }

      bookingFeedback.textContent = `Bokningsförfrågan mottagen för ${name} (${checkin}–${checkout}).`;
      bookingForm.reset();
    });
  }

  const contactForm = document.getElementById("contact-form");
  const contactFeedback = document.getElementById("contact-feedback");

  if (contactForm && contactFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const message = document.getElementById("contact-message").value.trim();

      if (!name || !email || !message) {
        contactFeedback.textContent = "Fyll i namn, e-post och meddelande.";
        return;
      }

      contactFeedback.textContent = `Tack ${name}, meddelandet är skickat.`;
      contactForm.reset();
    });
  }
});
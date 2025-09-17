// Booking form -> WhatsApp + Thank You + Confetti
document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let pickup = document.getElementById("pickup").value;
  let drop = document.getElementById("drop").value;
  let date = document.getElementById("date").value;
  let vehicle = document.getElementById("vehicle").value;

  let message = `Hello, I want to book a vehicle.%0A
  *Name:* ${name}%0A
  *Phone:* ${phone}%0A
  *Pickup:* ${pickup}%0A
  *Drop:* ${drop}%0A
  *Date:* ${date}%0A
  *Vehicle:* ${vehicle}`;

  // Open WhatsApp
  let whatsappUrl = `https://wa.me/917019281339?text=${message}`;
  window.open(whatsappUrl, "_blank");

  // Thank You Popup
  let popup = document.createElement("div");
  popup.classList.add("popup");
  popup.innerHTML = `<h2>🎉 Thank you, ${name}!</h2><p>Your booking has been sent via WhatsApp.</p>`;
  document.body.appendChild(popup);

  setTimeout(() => { popup.remove(); }, 4000);

  // Confetti
  for (let i = 0; i < 50; i++) {
    let confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.animationDuration = (Math.random() * 3 + 2) + "s";
    document.body.appendChild(confetti);

    setTimeout(() => { confetti.remove(); }, 5000);
  }
});

// Service modal popup
function openService(service) {
  const modal = document.getElementById("serviceModal");
  const modalImg = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");

  if (service === "household") {
    modalImg.src = "https://images.pexels.com/photos/4246239/pexels-photo-4246239.jpeg";
    modalTitle.innerText = "Household Shifting";
    modalDesc.innerText = "We provide safe and reliable household shifting services, ensuring your furniture and appliances are handled with care.";
  }
  if (service === "office") {
    modalImg.src = "https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg";
    modalTitle.innerText = "Office Relocation";
    modalDesc.innerText = "Quick and organized office relocation solutions to minimize downtime and ensure smooth transitions.";
  }
  if (service === "vehicle") {
    modalImg.src = "https://images.pexels.com/photos/460634/pexels-photo-460634.jpeg";
    modalTitle.innerText = "Vehicle Transport";
    modalDesc.innerText = "We offer secure vehicle transportation with specialized carriers to deliver your cars and bikes safely.";
  }
  if (service === "packing") {
    modalImg.src = "https://images.pexels.com/photos/4246092/pexels-photo-4246092.jpeg";
    modalTitle.innerText = "Packing & Loading";
    modalDesc.innerText = "Professional packing and careful loading to keep your items damage-free during the move.";
  }

  modal.style.display = "flex";
}

function closeService() {
  document.getElementById("serviceModal").style.display = "none";
}

// Close modal if click outside
window.onclick = function(event) {
  const modal = document.getElementById("serviceModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};

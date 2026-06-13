// 7. Render Current Date & Time using Javascript
function updateLiveDateTime() {
  const dateTimeElement = document.getElementById("datetime-bar");
  if (dateTimeElement) {
    const now = new Date();
    // Formats clean human-readable date strings
    const formattedString = now.toLocaleString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    dateTimeElement.innerHTML = `📅 Current Time: ${formattedString}`;
  }
}

// Runs time-update ticks dynamically every second
setInterval(updateLiveDateTime, 1000);
window.addEventListener("DOMContentLoaded", updateLiveDateTime);

// 1.a.i. Plant Matchmaker Quiz Logic Engine
function runPlantMatchmaker() {
  const sunlight = document.getElementById("sunlight").value;
  const care = document.getElementById("care").value;
  const pet = document.getElementById("pet").value;
  const resultBox = document.getElementById("quiz-result");

  let match = "";

  if (sunlight === "low" && care === "easy" && pet === "safe") {
    match = "Cast Iron Plant (Aspidistra elatior)";
  } else if (sunlight === "bright" && care === "easy" && pet === "toxic") {
    match = "Pothos or Snake Plant";
  } else if (sunlight === "bright" && care === "expert" && pet === "toxic") {
    match = "Monstera Deliciosa (Perfect match for our product page!)";
  } else {
    match = "Spider Plant (Chlorophytum comosum) - Safe for all conditions!";
  }

  resultBox.innerHTML = `✨ Recommended Plant match: ${match}`;
  resultBox.classList.remove("d-none");
}

// 3. Confirmation popup window when submitting the contact form
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevents standard full page reloads
    const clientName = document.getElementById("userName").value;

    // Displays exact alert action requested
    alert(
      `Thank you, ${clientName}! Your plant inquiry has been submitted successfully. We will reach out soon!`,
    );
    contactForm.reset();
  });
}

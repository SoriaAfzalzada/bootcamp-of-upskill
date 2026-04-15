
document.addEventListener("DOMContentLoaded", () => {
  console.log("Upskill Learning Center Loaded");
});
document.addEventListener("DOMContentLoaded", () => {
  console.log("Mission section loaded");
});

document.addEventListener("DOMContentLoaded", () => {
  console.log("Core Values Section Loaded");

  // Optional: add click highlight effect
  const cards = document.querySelectorAll(".value-card");
  cards.forEach(card => {
    card.addEventListener("click", () => {
      cards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
    });
  });
});
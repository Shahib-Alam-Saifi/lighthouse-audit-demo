// Small enhancement only; the page remains usable if JavaScript is unavailable.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
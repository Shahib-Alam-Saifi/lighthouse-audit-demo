window.addEventListener("load", function () {
  console.log("Portfolio page loaded");
  const links = document.querySelectorAll("nav a");
  links.forEach(function (link) {
    link.addEventListener("click", function () {
      console.log("Navigation clicked: " + link.textContent);
    });
  });
});
let catalog = document.getElementById("navigation_section");
let button = document.getElementById("catalog");
let buttonSection = document.getElementById("button_navigation_section");

button.addEventListener("click", function () {
  if (catalog.style.display === "none" || catalog.style.display === "") {
    catalog.style.display = "block";
  } else {
    catalog.style.display = "none";
  }
});
buttonSection.addEventListener("click", function() {
  catalog.style.display = "none";
})
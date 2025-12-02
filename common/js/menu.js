const platillosBtn = document.getElementById("platillos-btn");
const dropdownMenu = document.querySelector(".dropdown-menu");

// Toggle al hacer clic
platillosBtn.addEventListener("click", (e) => {
  e.preventDefault(); // evita que el link recargue
  dropdownMenu.classList.toggle("show");
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".dropdown")) {
    dropdownMenu.classList.remove("show");
  }
});
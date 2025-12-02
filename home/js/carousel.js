// Array con las imágenes del carrusel
const images = [
  "images/carousel_images/croissant.webp",
  "images/carousel_images/macarons.jpg",
  "images/carousel_images/ratatouille.jpg",
  "images/carousel_images/onion_soup.jpg"
];

let currentIndex = 0;
const imgElement = document.getElementById("carousel-img");
const indicatorsContainer = document.getElementById("carousel-indicators");

images.forEach((_, index) => {
  const dot = document.createElement("span");
  if (index === 0) dot.classList.add("active");
  indicatorsContainer.appendChild(dot);
});

const dots = indicatorsContainer.querySelectorAll("span");

function changeImage() {
  // Fade out
  imgElement.style.opacity = 0;

  setTimeout(() => {
    // Cambiar imagen
    currentIndex = (currentIndex + 1) % images.length;
    imgElement.src = images[currentIndex];

    // Actualizar puntos
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });

    // Fade in
    imgElement.style.opacity = 1;
  }, 1000);
}

// Cambiar cada 4 segundos
setInterval(changeImage, 4000);
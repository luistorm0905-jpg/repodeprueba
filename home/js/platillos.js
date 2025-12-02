const platillos = [
  { nombre: "Macarons", imagen: "images/platillos/macarons.jpg" },
  { nombre: "Croissant", imagen: "images/platillos/croissant.jpg" },
  { nombre: "Éclair", imagen: "images/platillos/eclair.jpeg" },
  { nombre: "Tarta de Fresa", imagen: "images/platillos/tarta.jpg" },
  { nombre: "Crème brûlée", imagen: "images/platillos/creme_brulee.jpg" },
  { nombre: "Quiche Lorraine", imagen: "images/platillos/quiche.jpg" }
];

const contenedor = document.getElementById("platillos-container");

platillos.slice(0, 6).forEach(platillo => {
  const item = document.createElement("div");
  item.classList.add("platillo-card");

  item.innerHTML = `
    <img src="${platillo.imagen}" alt="${platillo.nombre}">
    <p>${platillo.nombre}</p>
  `;

  contenedor.appendChild(item);
});

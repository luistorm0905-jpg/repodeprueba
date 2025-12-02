const params = new URLSearchParams(window.location.search);
const tipo = params.get("tipo") || "salados"; 

const categoria = data[tipo];

document.getElementById("titulo").textContent = categoria.titulo;
document.getElementById("descripcion").textContent = categoria.descripcion;

const contenedor = document.getElementById("platillos-container");
contenedor.innerHTML = "";

categoria.platillos.forEach(plato => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
  <a href="../descripcion/descripcion.html?tipo=${tipo}&id=${plato.id}" class="card-link">
    <img src="${plato.imagen}" alt="${plato.nombre}">
    <div class="card-text">
      <h3>${plato.nombre}</h3>
      <p>${plato.descripcion}</p>
    </div>
  </a>
  `;
  contenedor.appendChild(card);
});
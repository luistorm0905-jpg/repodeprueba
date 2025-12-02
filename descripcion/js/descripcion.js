const params = new URLSearchParams(window.location.search);
const tipo = params.get("tipo");
const id = params.get("id");

const categoria = data[tipo];
const platillo = categoria.platillos.find(p => p.id === id);

document.getElementById("nombre").textContent = platillo.nombre;
document.getElementById("descripcion").textContent = platillo.descripcion;

const ul = document.getElementById("ingredientes");
platillo.ingredientes.forEach(item => {
  const li = document.createElement("li");
  li.textContent = item;
  ul.appendChild(li);
});

const ol = document.getElementById("preparacion");
platillo.preparacion.forEach(paso => {
  const li = document.createElement("li");
  li.textContent = paso;
  ol.appendChild(li);
});

const galeria = document.getElementById("galeria");
platillo.galeria.forEach((img, idx) => {
  const image = document.createElement("img");
  image.src = img;
  image.alt = `${platillo.nombre} – imagen ${idx+1}`;
  galeria.appendChild(image);
});


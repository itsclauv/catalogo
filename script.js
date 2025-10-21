const productos = [
  {
    nombre: "Rare Beauty Soft Pinch Liquid Blush",
    descripcion: "Rubor líquido de larga duración con acabado natural.",
    imagen: "1p.webp",
    precio: "$24.00"
  },
  {
    nombre: "Lancôme Lash Idôle Mascara",
    descripcion: "Máscara que eleva, separa y da volumen sin grumos.",
    imagen: "2p.webp",
    precio: "$29.50"
  },
  {
    nombre: "Fenty Beauty Gloss Bomb",
    descripcion: "Brillo labial universal con efecto voluminizador.",
    imagen: "3p.webp",
    precio: "$20.00"
  },
  {
    nombre: "Huda Beauty Easy Bake Powder",
    descripcion: "Polvo suelto fijador que deja un acabado aterciopelado.",
    imagen: "4p.jpg",
    precio: "$34.00"
  }
];

// Referencia al contenedor
const catalogo = document.getElementById("catalogo");

// Función para crear cada tarjeta de producto
function crearTarjeta(prod) {
  const div = document.createElement("div");
  div.className = "producto";
  div.innerHTML = `
    <img src="${prod.imagen}" alt="${escaparHTML(prod.nombre)}">
    <h3>${escaparHTML(prod.nombre)}</h3>
    <p>${escaparHTML(prod.descripcion)}</p>
    <div class="precio">${escaparHTML(prod.precio)}</div>
    <button class="boton">Agregar</button>
  `;
  return div;
}

// Simple escapado para evitar inyección accidental (buena práctica)
function escaparHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Inyectar productos en el DOM
productos.forEach(prod => {
  const tarjeta = crearTarjeta(prod);
  catalogo.appendChild(tarjeta);
});

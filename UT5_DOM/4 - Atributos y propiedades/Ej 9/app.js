/**
 * 9. Archivos de partida: carpeta ejercicio-09 (index.html, estilos.css, app.js).
 * En app.js hay un array de productos con la forma { id, nombre, categoria }. Escribe el código para:
 * a)	Crear, dentro del div con id="tarjetas", una tarjeta por cada producto:
 * <div class="tarjeta" data-id="…" data-categoria="…">nombre</div>. Usa dataset para crear los atributos.
 * b)	Escribir una función mostrarCategoria(categoria) que recorra las tarjetas
 * y deje visibles solo las de esa categoría, leyendo dataset.categoria y usando la propiedad hidden.
 * c)	Comprobar en la consola que funciona: mostrarCategoria("fruta").
 */
const productos = [
  { id: 1, nombre: "Manzana", categoria: "fruta" },
  { id: 2, nombre: "Lechuga", categoria: "verdura" },
  { id: 3, nombre: "Plátano", categoria: "fruta" },
  { id: 4, nombre: "Zanahoria", categoria: "verdura" },
  { id: 5, nombre: "Queso", categoria: "lácteo" },
  { id: 6, nombre: "Naranja", categoria: "fruta" },
];

const contenedor = document.getElementById("tarjetas");

// a) Crear las tarjetas
productos.forEach((p) => {
  const div = document.createElement("div");
  div.className = "tarjeta";
  div.dataset.id = p.id;
  div.dataset.categoria = p.categoria;
  div.textContent = p.nombre;
  contenedor.append(div);
});

// b) Función para filtrar por categoría
function mostrarCategoria(categoria) {
  const tarjetas = document.querySelectorAll(".tarjeta");
  tarjetas.forEach((t) => {
    t.hidden = t.dataset.categoria !== categoria;
  });
}

// c) Prueba
mostrarCategoria("fruta");

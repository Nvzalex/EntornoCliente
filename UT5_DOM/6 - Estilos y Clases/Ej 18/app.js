/*
  En este ejercicio NO se puede usar la propiedad style: el aspecto se cambia solo con clases.

  a) Añade la clase "caro" a las filas cuyo precio sea mayor que 100.
  b) Añade o quita la clase "agotado" según el stock sea 0 o no,
     usando classList.toggle(clase, condicion).
  c) Muestra en el párrafo #resumen cuántos productos son caros.
*/
const filas = document.querySelectorAll("tbody tr");
const resumen = document.getElementById("resumen");

let caros = 0;

filas.forEach((fila) => {
  const celdas = fila.querySelectorAll("td");
  const precio = Number(celdas[1].textContent);
  const stock = Number(celdas[2].textContent);

  fila.classList.toggle("caro", precio > 100);

  fila.classList.toggle("agotado", stock === 0);

  if (precio > 100) {
    caros++;
  }
});

resumen.textContent = `Productos caros: ${caros}`;

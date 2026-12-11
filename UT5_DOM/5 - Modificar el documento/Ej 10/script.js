/**
 * 10. Crea las siguientes funciones utilizando los métodos append, prepend, before, after, remove y cloneNode:
 * a)	Una función que recibe dos números (número de filas y número de columnas),
 * crea una tabla de ese tamaño con algún texto en cada celda y la añade al body. Devuelve el elemento de la tabla.
 * b)	Una función que recibe la tabla y su número de columnas, e inserta al principio
 * de la tabla una fila con ese número de columnas.
 * c)	Una función que recibe la tabla e inserta antes de ella un título (h1, h2…) con un texto.
 * d)	Una función que recibe la tabla y un número de fila, y elimina esa fila.
 * e)	Una función que recibe la tabla, crea otra igual y la coloca detrás de la que ya existe.
 * f)	Repite los apartados a), b) y c) utilizando el método insertAdjacentHTML.
 */
// a) Crear tabla
function crearTabla(filas, columnas) {
  const tabla = document.createElement("table");
  for (let i = 0; i < filas; i++) {
    const tr = document.createElement("tr");
    for (let j = 0; j < columnas; j++) {
      const td = document.createElement("td");
      td.textContent = `Celda ${i + 1},${j + 1}`;
      tr.append(td);
    }
    tabla.append(tr);
  }
  document.body.append(tabla);
  return tabla;
}

// b) Insertar fila al principio
function insertarFilaAlPrincipio(tabla, numColumnas) {
  const tr = document.createElement("tr");
  for (let j = 0; j < numColumnas; j++) {
    const td = document.createElement("td");
    td.textContent = `Nueva ${j + 1}`;
    tr.append(td);
  }
  tabla.prepend(tr); // o tabla.firstElementChild.before(tr) si hay tbody
}

// c) Insertar título antes de la tabla
function insertarTitulo(tabla, texto = "Mi tabla") {
  const h2 = document.createElement("h2");
  h2.textContent = texto;
  tabla.before(h2);
}

// d) Eliminar una fila (índice 0-based)
function eliminarFila(tabla, numFila) {
  const fila = tabla.rows[numFila];
  if (fila) fila.remove();
}

// e) Clonar la tabla y colocarla detrás
function clonarTabla(tabla) {
  const copia = tabla.cloneNode(true);
  tabla.after(copia);
  return copia;
}

// f) Versiones con insertAdjacentHTML
function crearTablaHTML(filas, columnas) {
  let html = "<table>";
  for (let i = 0; i < filas; i++) {
    html += "<tr>";
    for (let j = 0; j < columnas; j++) {
      html += `<td>Celda ${i + 1},${j + 1}</td>`;
    }
    html += "</tr>";
  }
  html += "</table>";
  document.body.insertAdjacentHTML("beforeend", html);
  return document.body.lastElementChild;
}

function insertarFilaHTML(tabla, numColumnas) {
  let html = "<tr>";
  for (let j = 0; j < numColumnas; j++) {
    html += `<td>Nueva ${j + 1}</td>`;
  }
  html += "</tr>";
  tabla.insertAdjacentHTML("afterbegin", html);
}

function insertarTituloHTML(tabla, texto = "Mi tabla") {
  tabla.insertAdjacentHTML("beforebegin", `<h2>${texto}</h2>`);
}

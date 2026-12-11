/**
 * 6. Archivos de partida: carpeta ejercicio-06 (analisisPagina.html).
 * Completa la página para mostrar en el div con id="info" la siguiente información:
 * 1.	El número de párrafos de la página.
 * 2.	El texto del segundo párrafo.
 * 3.	El número de enlaces de la página.
 * 4.	La dirección del primer enlace.
 * 5.	La dirección del penúltimo enlace.
 * 6.	El número de enlaces que apuntan a http://prueba.
 * 7.	El número de enlaces del primer párrafo.
 * Además, cambia el título de la página (document.title) para que indique el
 * número de enlaces. Por ejemplo: "Análisis: 12 enlaces".
 */
const info = document.getElementById("info");
const parrafos = document.getElementsByTagName("p");
const enlaces = document.getElementsByTagName("a");

// 1. Número de párrafos
const numParrafos = parrafos.length;

// 2. Texto del segundo párrafo
const textoSegundo = parrafos[1].textContent;

// 3. Número de enlaces
const numEnlaces = enlaces.length;

// 4. Dirección del primer enlace
const primerEnlace = enlaces[0].href;

// 5. Dirección del penúltimo enlace
const penultimoEnlace = enlaces[enlaces.length - 2].href;

// 6. Enlaces que apuntan a http://prueba
let enlacesPrueba = 0;
for (const a of enlaces) {
  if (a.href === "http://prueba/" || a.getAttribute("href") === "http://prueba") {
    enlacesPrueba++;
  }
}
// (más robusto)
enlacesPrueba = Array.from(enlaces).filter((a) => a.getAttribute("href") === "http://prueba").length;

// 7. Enlaces del primer párrafo
const enlacesPrimerParrafo = parrafos[0].getElementsByTagName("a").length;

// Mostrar la información
info.innerHTML = `
  <p>Número de párrafos: ${numParrafos}</p>
  <p>Texto del segundo párrafo: ${textoSegundo}</p>
  <p>Número de enlaces: ${numEnlaces}</p>
  <p>Primer enlace: ${primerEnlace}</p>
  <p>Penúltimo enlace: ${penultimoEnlace}</p>
  <p>Enlaces a http://prueba: ${enlacesPrueba}</p>
  <p>Enlaces del primer párrafo: ${enlacesPrimerParrafo}</p>
`;

// Cambiar el título
document.title = `Análisis: ${numEnlaces} enlaces`;

/**
 * 4. Cuestiones
 * a) nodeType y nodeName
 * Completa el siguiente código para que muestre en la consola el tipo de nodo:
 * const elemento = document.getElementById("prueba");
 *
 * if (________ === 8) {
 *   console.log("Comentario");
 * } else if (________ === 1) {
 *   console.log("Elemento HTML");
 * }
 * Completa el siguiente código para que indique de qué etiqueta se trata:
 * const elemento = document.getElementById("prueba");
 * switch (________) {
 *   case "INPUT":
 *     console.log("Es un input");
 *     break;
 *   case "LABEL":
 *     console.log("Es un label");
 *     break;
 *   case "BUTTON":
 *     console.log("Es un button");
 *     break;
 * }
 *
 * b) textContent e innerHTML
 * 1. Indica si la siguiente sentencia es correcta. Si no lo es, ¿qué modificación harías?
 * elemento.textContent = "Hola" + "<br>";
 * 2. ¿Qué ocurre al ejecutar cada una de estas sentencias? ¿Cuál es peligrosa si el texto lo escribe el usuario? ¿Por qué?
 * div.innerHTML   = '<img src="x" onerror="alert(1)">';
 * div.textContent = '<img src="x" onerror="alert(1)">';
 *
 * c) Seleccionar texto
 * Si la variable elemento contiene el primer elemento de la lista, escribe el código necesario para guardar en una variable la frase "Ubuntu es una distribución de Linux", partiendo de elemento y usando propiedades del DOM.
 * <ul id="Linux">
 *   <li>Ubuntu</li><li>Mint</li>
 *   <li>Debian</li><li>Red Hat</li>
 * </ul>
 */
//PARTE A
const elemento = document.getElementById("prueba");

if (elemento.nodeType === 8) {
  console.log("Comentario");
} else if (elemento.nodeType === 1) {
  console.log("Elemento HTML");
}

switch (elemento.nodeName) {
  case "INPUT":
    console.log("Es un input");
    break;
  case "LABEL":
    console.log("Es un label");
    break;
  case "BUTTON":
    console.log("Es un button");
    break;
}

//PARTE B
elemento.innerHTML = "Hola<br>";
// o
elemento.textContent = "Hola";
elemento.append(document.createElement("br"));

//PARTE C
const elemento = document.querySelector("#Linux li"); // primer <li>
const frase = elemento.textContent + " es una distribución de Linux";
// → "Ubuntu es una distribución de Linux"

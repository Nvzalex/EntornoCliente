"use strict";
/* =====================================================================
   UT02 - SINTAXIS: ejercicios 1 a 31 resueltos
   (documentos UT02-Ejercicios.docx y UT02-Ejercicios-2.docx)
   Ejecuta: node UT02_ejercicios_resueltos.js
   En Node alert y prompt no existen: aquí están simulados. En el navegador
   borra el bloque "SIMULACIÓN" y el código usa los reales.
   ===================================================================== */

// ---- SIMULACIÓN (solo para Node) --------------------------------------
globalThis.alert = (m) => console.log("   [alert]", m); // devuelve undefined, como el real
const respuestas = (lista) => {
  let i = 0;
  globalThis.prompt = () => (i < lista.length ? lista[i++] : null);
};
const t = (txt) => console.log("\n=== " + txt + " ===");

/* ############ VARIABLES Y CONSTANTES ############ */

t("1. Nombres de variables");
{
  // Se usa camelCase y un nombre descriptivo (que diga qué guarda):
  let planetaTierra = "Tierra"; // o nombrePlaneta / nuestroPlaneta
  let usuarioActual = "ana"; // o nombreUsuarioActual
  console.log(planetaTierra, usuarioActual);
  // Evitar nombres vagos como a, b, datos o valor, y abreviaturas poco claras.
}

t("2. ¿Mayúsculas en las constantes?");
{
  // fechaNacimiento: SÍ, FECHA_NACIMIENTO. Es una constante cuyo valor se conoce antes de
  //   ejecutar el programa (está escrito en el código).
  // edad: NO, se escribe en minúsculas. Su valor se calcula al ejecutar (someCode(...)),
  //   aunque sea const porque no se vuelve a asignar.
  const FECHA_NACIMIENTO = "18.04.1982";
  const edad = 44; // en el enunciado: someCode(FECHA_NACIMIENTO)
  console.log(FECHA_NACIMIENTO, edad);
}

/* ############ TIPOS DE DATOS ############ */

t("3. Plantillas");
{
  let nombre = "Jose";
  alert(`Hola ${1}`); // Hola 1
  alert(`Hola ${"nombre"}`); // Hola nombre  (dentro de ${} hay un texto literal, no la variable)
  alert(`Hola ${nombre}`); // Hola Jose
}

/* ############ OPERADORES BÁSICOS ############ */

t("4. Pre y postincremento");
{
  let a = 1, b = 1;
  let c = ++a; // a pasa a 2 y c recibe 2
  let d = b++; // d recibe 1 (valor antiguo) y b pasa a 2
  console.log({ a, b, c, d }); // a=2, b=2, c=2, d=1
}

t("5. Resultado de asignación");
{
  let a = 2;
  let x = 1 + (a *= 2); // a *= 2 deja a=4 y vale 4; x = 1 + 4
  console.log({ a, x }); // a=4, x=5
}

t("6. Conversiones");
{
  console.log("" + 1 + 0); // "10"      (cadena: concatena)
  console.log("" - 1 + 0); // -1        ("" -> 0; 0 - 1 + 0)
  console.log(true + false); // 1       (1 + 0)
  console.log(6 / "3"); // 2
  console.log("2" * "3"); // 6
  console.log(4 + 5 + "px"); // "9px"   (4+5 = 9 primero, luego concatena)
  console.log("$" + 4 + 5); // "$45"    (todo concatena)
  console.log("4" - 2); // 2
  console.log("4px" - 2); // NaN       ("4px" no es un número)
  console.log("  -9  " + 5); // "  -9  5" (con + y una cadena, concatena sin quitar espacios)
  console.log("  -9  " - 5); // -14     (con -, la cadena pasa a número y se recortan los espacios)
  console.log(null + 1); // 1          (null -> 0)
  console.log(undefined + 1); // NaN   (undefined -> NaN)
  console.log(" \t \n" - 2); // -2      (una cadena solo con espacios -> 0)
}

t("7. Corregir la suma de prompts");
{
  respuestas(["1", "2"]);
  // prompt devuelve CADENAS: "1" + "2" = "12" (concatenación). Hay que pasarlas a número.
  let a = +prompt("¿Primer número?", 1); // también vale Number(prompt(...))
  let b = +prompt("¿Segundo número?", 2);
  alert(a + b); // 3
}

/* ############ OPERADORES LÓGICOS ############ */

t("8. Resultados de || y &&");
{
  alert(null || 2 || undefined); // 2          (primer valor verdadero)
  alert(alert(1) || 2 || alert(3)); // muestra 1; alert(1) devuelve undefined (falso) -> sigue; 2 es verdadero -> para.
  //                                   Luego muestra 2. alert(3) no se ejecuta.
  alert(1 && null && 2); // null                (primer valor falso)
  alert(alert(1) && alert(2)); // muestra 1; devuelve undefined (falso) -> para sin ejecutar alert(2).
  //                              Luego muestra undefined.
  alert(null || (2 && 3) || 4); // 3           (&& va antes: 2 && 3 = 3; null || 3 = 3)
}

/* ############ DECISIONES ############ */

t("9. ¿Qué alert se ejecutan?");
{
  if (-1 || 0) alert("primero"); // sí (-1 es verdadero)
  if (-1 && 0) alert("segundo"); // no (devuelve 0)
  if (null || (-1 && 1)) alert("tercero"); // sí (null || 1)
}

t("10. EDAD1");
{
  const edad1 = (edad) => edad >= 14 && edad <= 90; // ya es booleano: no hace falta if
  console.log(edad1(20)); // true
  console.log(edad1(14)); // true (límite)
  console.log(edad1(90)); // true (límite)
  console.log(edad1(13)); // false
  console.log(edad1(91)); // false
}

t("11. INICIO SESIÓN");
{
  function inicioSesion() {
    const usuario = prompt("¿Quién está ahí?");
    if (usuario === "Admin") {
      const clave = prompt("Contraseña:");
      if (clave === "" || clave === null) {
        alert("Cancelado.");
      } else if (clave === "TheMaster") {
        alert("¡Bienvenido!");
      } else {
        alert("Contraseña incorrecta");
      }
    } else if (usuario === "" || usuario === null) {
      alert("Cancelado.");
    } else {
      alert("No te conozco");
    }
  }
  // Pruebas (cada una con sus respuestas simuladas)
  respuestas(["Admin", "TheMaster"]); inicioSesion(); // ¡Bienvenido!
  respuestas(["Admin", "1234"]); inicioSesion(); // Contraseña incorrecta
  respuestas(["Admin", ""]); inicioSesion(); // Cancelado.
  respuestas(["Admin", null]); inicioSesion(); // Cancelado.
  respuestas(["Pepe"]); inicioSesion(); // No te conozco
  respuestas([""]); inicioSesion(); // Cancelado.
  respuestas([null]); inicioSesion(); // Cancelado.
}

t("12. EDAD2");
{
  function edad2(edad) {
    if (typeof edad !== "number" || Number.isNaN(edad)) return "Error: la edad debe ser un número";
    if (edad < 0) return "Error: la edad no puede ser negativa";
    if (edad <= 12) return "Niño";
    if (edad <= 25) return "Joven";
    if (edad <= 60) return "Adulto";
    return "Jubilado";
  }
  [0, 12, 13, 25, 26, 60, 61, -1, "abc", NaN].forEach((e) => console.log(e, "->", edad2(e)));
}

/* ############ BUCLES ############ */

t("13. TABLA MULTIPLICAR");
{
  function tablaMultiplicar(n) {
    if (typeof n !== "number" || Number.isNaN(n)) {
      console.log("Error: n debe ser un número");
      return;
    }
    for (let i = 1; i <= 10; i++) console.log(`${n} x ${i} = ${n * i}`);
  }
  tablaMultiplicar(3);
  tablaMultiplicar("hola"); // Error: n debe ser un número
}

t("14. MÚLTIPLOS (se muestran las primeras líneas)");
{
  function multiplos() {
    console.log("LISTADO DE NÚMEROS DEL 1 AL 100");
    for (let n = 1; n <= 100; n++) {
      let linea = String(n);
      if (n % 2 === 0 && n % 3 === 0) linea += " es múltiplo de 2 y es múltiplo de 3";
      else if (n % 2 === 0) linea += " es múltiplo de 2";
      else if (n % 3 === 0) linea += " es múltiplo de 3";
      console.log(linea);
    }
  }
  multiplos(); // (salen 101 líneas)
}

t("15. HORAS 30 MINUTOS");
{
  function horas30Minutos() {
    for (let h = 9; h <= 21; h++) {
      console.log(h + ":00");
      console.log(h + ":30");
    }
  }
  horas30Minutos(); // 9:00, 9:30, ..., 21:00, 21:30
}

t("16. HORAS 5 MINUTOS");
{
  function horas5Minutos() {
    for (let h = 9; h <= 21; h++) {
      for (let m = 0; m < 60; m += 5) {
        if (h === 21 && m > 30) break; // termina en 21:30
        console.log(h + ":" + (m < 10 ? "0" + m : m)); // minutos siempre con 2 cifras
      }
    }
  }
  horas5Minutos(); // 9:00, 9:05, ..., 21:30
}

t("17. PEDIR NÚMERO MAYOR QUE 100");
{
  function pedirNumeroMayor100() {
    let num;
    do {
      const txt = prompt("Introduce un número mayor que 100");
      if (txt === null || txt === "") return null; // cancelar o vacío
      num = Number(txt);
    } while (num <= 100);
    return num;
  }
  respuestas(["50", "100", "150"]); console.log(pedirNumeroMayor100()); // 150
  respuestas(["20", ""]); console.log(pedirNumeroMayor100()); // null
  respuestas([null]); console.log(pedirNumeroMayor100()); // null
  respuestas(["101"]); console.log(pedirNumeroMayor100()); // 101 (límite)
}

t("18. TRIÁNGULO");
{
  function triangulo(lineas) {
    if (!Number.isInteger(lineas) || lineas <= 0) return; // valor incorrecto: no muestra nada
    for (let i = 1; i <= lineas; i++) {
      let fila = "";
      for (let j = 0; j < i; j++) fila += "#";
      console.log(fila);
    }
  }
  triangulo(7);
  triangulo(1);
  triangulo(0); // nada
  triangulo(2.5); // nada
  triangulo("a"); // nada
}

t("19. TABLERO");
{
  function tablero(numColumnas, numFilas) {
    if (!Number.isInteger(numColumnas) || numColumnas <= 0 || !Number.isInteger(numFilas) || numFilas <= 0) return;
    for (let f = 0; f < numFilas; f++) {
      let linea = "";
      for (let c = 0; c < numColumnas; c++) {
        // En las filas pares la almohadilla va en las columnas pares; en las impares, en las impares
        linea += (f + c) % 2 === 0 ? "#" : " ";
      }
      console.log(linea);
    }
  }
  tablero(7, 4);
  console.log("---");
  tablero(1, 1);
  tablero(0, 3); // nada
}

t("20. PRIMOS");
{
  function primos(n) {
    let lista = "";
    for (let i = 2; i <= n; i++) {
      let esPrimo = true;
      for (let d = 2; d * d <= i; d++) {
        if (i % d === 0) { esPrimo = false; break; }
      }
      if (esPrimo) lista += (lista === "" ? "" : ", ") + i;
    }
    console.log(lista);
  }
  primos(10); // 2, 3, 5, 7
  primos(2); // 2
  primos(30); // 2, 3, 5, 7, 11, 13, 17, 19, 23, 29
}

t("21. FACTORIAL");
{
  function factorial(n) {
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r; // para n = 0 y n = 1 no entra al bucle y devuelve 1
  }
  console.log(factorial(0), factorial(1), factorial(5), factorial(10)); // 1 1 120 3628800
}

t("22. FIBONACCI");
{
  function fibonacci(n) {
    if (!Number.isInteger(n) || n < 0) return "";
    let a = 0, b = 1, cadena = "";
    for (let i = 0; i < n; i++) {
      cadena += (i === 0 ? "" : " ") + a;
      [a, b] = [b, a + b];
    }
    return cadena;
  }
  console.log(JSON.stringify(fibonacci(10))); // "0 1 1 2 3 5 8 13 21 34"
  console.log(JSON.stringify(fibonacci(1))); // "0"
  console.log(JSON.stringify(fibonacci(0))); // ""
  console.log(JSON.stringify(fibonacci(-3))); // ""
  console.log(JSON.stringify(fibonacci(2.5))); // ""
}

t("23. BINARIO");
{
  function binario(n) {
    if (!Number.isInteger(n) || n < 0) return "";
    if (n === 0) return "0";
    let resultado = "";
    while (n > 0) {
      resultado = (n % 2) + resultado; // el resto se coloca delante: así queda en orden inverso
      n = Math.floor(n / 2);
    }
    return resultado;
  }
  console.log(binario(0), binario(1), binario(10), binario(255)); // 0 1 1010 11111111
  console.log(JSON.stringify(binario(-1)), JSON.stringify(binario(3.5))); // "" ""
  console.log(binario(10) === (10).toString(2)); // true (comprobación)
}

/* ############ EJERCICIOS 2 (24 a 31): respuestas corregidas ############ */

t("24. let x dos veces");
{
  // let x = 45; let x = 10; -> SyntaxError: Identifier 'x' has already been declared.
  // Es un error de SINTAXIS: se detecta antes de ejecutar nada, así que NO se muestra ni 45 ni nada
  // (el comentario "//45" del documento es incorrecto). Con var sí se permitiría redeclarar.
  try {
    new Function("let x = 45; let x = 10; alert(x);")();
  } catch (e) {
    console.log(e.name + ": " + e.message); // SyntaxError
  }
}

t("25. Expresiones");
{
  console.log(4 * "4 j"); // NaN       (no "Undefined")
  console.log(2 + 3 + "px"); // "5px"  (suma 5 y luego concatena)
  console.log(false + true); // 1      (0 + 1)
  console.log(null + 1); // 1          (null -> 0)
  console.log(undefined + 1); // NaN   (undefined -> NaN)
}

t("26. Comparaciones");
{
  console.log(null == undefined); // true  (solo son iguales entre sí)
  console.log("4" > "12"); // true   (dos cadenas: se compara "4" con "1" como texto)
  console.log(12 < "2"); // false  (uno es número: "2" -> 2; 12 < 2 es falso)
  console.log("12" < "2"); // true  (como texto "1" < "2")
  console.log("12" > 4); // true   ("12" -> 12 > 4)
  console.log("carpintero" > "pescador"); // false ("c" va antes que "p")
  console.log(null == ""); // false  (null solo es igual a null y undefined; no se convierte a número en ==)
}

t("27. Operador ternario");
{
  let edad = 20, mayorEdad, seguir;
  mayorEdad = edad > 18 ? "S" : "N"; // comillas rectas "S", no tipográficas ”S”
  respuestas(["SI"]);
  seguir = prompt("¿Estás seguro?") == "SI" ? "S" : "N"; // (el ejemplo llevaba "Seguir" con mayúscula: es otra variable)
  respuestas(["SI"]);
  alert(prompt("¿Estás seguro?") == "SI" ? "S" : "N"); // mejor que ternario con dos alert: un solo alert
  console.log(mayorEdad, seguir);
}

t("28. switch");
{
  function curso1(curso) {
    switch (curso) {
      case 1: console.log("Estás en primero"); break;
      case 2: console.log("Estás en segundo"); break;
      default: console.log("Curso erróneo");
    }
  }
  curso1(1); curso1(2); curso1(3);
}

t("29. ¿Qué hace este switch con prompt?");
{
  respuestas(["1"]); // el usuario escribe 1: prompt devuelve la CADENA "1"
  let curso = prompt("Dime tu curso");
  switch (curso) {
    case 1: console.log("eres de 1º"); break;
    case 2: console.log("eres de 2º"); break;
    default: console.log("Error en el curso"); // SIEMPRE entra aquí
  }
  // switch usa igualdad estricta (===): "1" === 1 es false. Aunque escribas 1 o 2, sale "Error en el curso".
  // Solución: convertir a número -> let curso = +prompt(...)  o usar case "1": / case "2":
  respuestas(["2"]);
  curso = +prompt("Dime tu curso");
  switch (curso) {
    case 1: console.log("eres de 1º"); break;
    case 2: console.log("eres de 2º"); break; // ahora sí
    default: console.log("Error en el curso");
  }
}

t("30. for con continue");
{
  // Escribe TODOS los números de 1 a 99 EXCEPTO los múltiplos de 3 (continue salta el console.log).
  let salida = [];
  for (let n = 1; n < 100; n++) {
    if (n % 3 == 0) continue;
    salida.push(n);
  }
  console.log(salida.join(" ")); // 1 2 4 5 7 8 10 11 ... 97 98
}

t("31. Reescribir con while");
{
  let n = 1;
  let salida = [];
  while (n < 100) {
    if (n % 3 == 0) {
      n++; // hay que incrementar ANTES del continue; si no, el bucle se queda en el mismo n para siempre
      continue;
    }
    salida.push(n);
    n++;
  }
  console.log(salida.join(" ")); // igual que el ejercicio 30
  // Versión sin continue:
  n = 1;
  let salida2 = [];
  while (n < 100) {
    if (n % 3 !== 0) salida2.push(n);
    n++;
  }
  console.log(salida2.join(" ") === salida.join(" ")); // true
}

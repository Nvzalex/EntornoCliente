"use strict";
/* =====================================================================
   DESARROLLO WEB EN ENTORNO CLIENTE - 2º DAW
   Ejercicios resueltos: UT02 (Sintaxis) y UT04 (Funciones, colecciones y objetos)
   30 ejercicios por tema, de menos a más difíciles:
     [Simple] -> [Medio] -> [Complejo]
   Cómo usarlo:
     - En el navegador: pega un bloque { ... } en la consola o en un <script>.
     - Con Node:  node ejercicios_UT02_UT04.js
   Truco para practicar: tapa la solución, resuelve el enunciado y compara.
   Los bloques con prompt() usan un prompt SIMULADO (crearPrompt) para poder
   ejecutarlos en Node. En el navegador, borra la línea 'const prompt = ...'
   y el código funciona igual con el prompt real.
   ===================================================================== */

// ---- Utilidades de apoyo (no son parte de los ejercicios) -------------
globalThis.alert ??= (m) => console.log("   [alert]", m);
function crearPrompt(respuestas) {
  let i = 0;
  return () => (i < respuestas.length ? respuestas[i++] : null);
}
const cab = (tema, n, nivel, titulo) =>
  console.log(`\n[${tema}-${n}] (${nivel}) ${titulo}`);

console.log("################ UT02. SINTAXIS ################");

// ---------------------------------------------------------------------
// UT02-1 [Simple] typeof
// Enunciado: escribe el tipo (typeof) de 42, "hola", true, undefined, null,
// {}, [], alert, 10n, Symbol("x") y NaN.
{
  cab("UT02", 1, "Simple", "typeof");
  console.log([42, "hola", true, undefined, null, {}, [], alert, 10n, Symbol("x"), NaN].map((v) => typeof v));
  // number, string, boolean, undefined, object (error histórico), object, object,
  // function, bigint, symbol, number (NaN es de tipo number)
}

// UT02-2 [Simple] let, const y reasignación
// Enunciado: declara una constante PI = 3.14 y una variable radio = 2. Calcula el
// área. Intenta reasignar PI y captura el error.
{
  cab("UT02", 2, "Simple", "let y const");
  const PI = 3.14;
  let radio = 2;
  console.log("Área:", PI * radio ** 2); // 12.56
  try {
    PI = 3;
  } catch (e) {
    console.log(e.name); // TypeError: una constante no se puede reasignar
  }
}

// UT02-3 [Simple] Suma o concatenación
// Enunciado: indica el resultado de cada expresión.
{
  cab("UT02", 3, "Simple", "+ concatena si hay una cadena; el resto pasa a número");
  console.log(3 + "3"); // "33"
  console.log(3 - "3"); // 0
  console.log(3 * "3px"); // NaN
  console.log("3" * "3"); // 9
  console.log("10" / "2"); // 5
  console.log(true + 1); // 2
  console.log(null + 1); // 1
  console.log(undefined + 1); // NaN
  console.log("5" + 2 + 1); // "521" (de izquierda a derecha)
  console.log(1 + 2 + "5"); // "35"
}

// UT02-4 [Simple] Conversión a número
// Enunciado: resultado de Number("") , Number("  42  "), Number("4 2"), Number(true),
// Number(null), Number(undefined), parseInt("30€"), parseFloat("3.14abc"), Number("30€").
{
  cab("UT02", 4, "Simple", "Conversión a number");
  console.log(Number("")); // 0
  console.log(Number("  42  ")); // 42
  console.log(Number("4 2")); // NaN
  console.log(Number(true)); // 1
  console.log(Number(null)); // 0
  console.log(Number(undefined)); // NaN
  console.log(parseInt("30€")); // 30
  console.log(parseFloat("3.14abc")); // 3.14
  console.log(Number("30€")); // NaN
}

// UT02-5 [Simple] Conversión a boolean
// Enunciado: ¿cuáles de estos valores son false al convertirlos a boolean?
{
  cab("UT02", 5, "Simple", "Valores falsos (falsy)");
  const valores = [0, "", " ", "0", NaN, null, undefined, [], {}, -1];
  valores.forEach((v) => console.log(typeof v === "string" || (typeof v === "object" && v !== null) ? JSON.stringify(v) : String(v), "->", Boolean(v)));
  // false: 0, "", NaN, null, undefined. True: " ", "0", [], {}, -1
}

// UT02-6 [Simple] Operadores matemáticos
// Enunciado: calcula 17 % 5, 2 ** 10, -7 % 3, 7 / 2 y la división entera de 7 entre 2.
{
  cab("UT02", 6, "Simple", "Operadores matemáticos");
  console.log(17 % 5); // 2
  console.log(2 ** 10); // 1024
  console.log(-7 % 3); // -1 (el resto lleva el signo del dividendo)
  console.log(7 / 2); // 3.5
  console.log(Math.floor(7 / 2)); // 3
}

// UT02-7 [Simple] Pre y post incremento
// Enunciado: con a = 5, ¿cuánto valen b, c, a y d?
// let b = a++;  let c = ++a;  let d = a-- + --a;
{
  cab("UT02", 7, "Simple", "a++ frente a ++a");
  let a = 5;
  let b = a++; // b = 5, a = 6
  let c = ++a; // a = 7, c = 7
  let d = a-- + --a; // 7 (a pasa a 6) + 5 (a pasa a 5) = 12
  console.log(a, b, c, d); // 5 5 7 12
}

// UT02-8 [Simple] == frente a ===
// Enunciado: resultado de cada comparación.
{
  cab("UT02", 8, "Simple", "Comparaciones");
  console.log(null == 0); // false (null solo es igual a null y undefined)
  console.log(null >= 0); // true  (con >= sí se convierte a número)
  console.log(undefined == null); // true
  console.log("12" < "4"); // true (se comparan como texto)
  console.log(12 < "4"); // false (se pasa a número)
  console.log(NaN == NaN); // false
  console.log("1" === 1); // false
  console.log(0 == ""); // true
  console.log("0" == false); // true
}

// UT02-9 [Simple] NaN
// Enunciado: ¿cómo se comprueba si un valor es NaN?
{
  cab("UT02", 9, "Simple", "NaN");
  console.log(NaN === NaN); // false: no sirve para comprobarlo
  console.log(isNaN("abc")); // true (convierte primero a número)
  console.log(isNaN("30")); // false
  console.log(Number.isNaN("abc")); // false (no convierte)
  console.log(0 / 0, 1 / 0); // NaN Infinity
}

// UT02-10 [Simple] Plantillas de texto
// Enunciado: con nombre = "Ana" y edad = 20 muestra "Ana tiene 20 años y el año que viene tendrá 21".
{
  cab("UT02", 10, "Simple", "Plantillas con comillas invertidas");
  let nombre = "Ana", edad = 20;
  console.log(`${nombre} tiene ${edad} años y el año que viene tendrá ${edad + 1}`);
  console.log("Hola ${nombre}"); // con comillas normales NO se interpola
}

// UT02-11 [Simple] Operador ternario
// Enunciado: reescribe con ?: -> if (numero >= 0) resultado = "Positivo"; else resultado = "Negativo";
{
  cab("UT02", 11, "Simple", "Ternario");
  let numero = -3;
  let resultado = numero >= 0 ? "Positivo" : "Negativo";
  console.log(resultado); // Negativo
  let edad = 20;
  alert(edad >= 18 ? "Puedes entrar" : "No puedes entrar");
}

// UT02-12 [Simple] Ternario anidado
// Enunciado: dada una nota, muestra "Suspenso" (<5), "Aprobado" (5-8) o "Sobresaliente" (9-10) con ternarios.
{
  cab("UT02", 12, "Simple", "Ternario anidado");
  const clasifica = (n) => (n < 5 ? "Suspenso" : n < 9 ? "Aprobado" : "Sobresaliente");
  console.log(clasifica(3), clasifica(7), clasifica(10)); // Suspenso Aprobado Sobresaliente
}

// UT02-13 [Simple] Operador || como valor por defecto
// Enunciado: ¿qué muestran estos alert?  let nombre; let usuario = "SuperCoder";
// alert(nombre); alert(nombre || usuario || "Anonimo");
{
  cab("UT02", 13, "Simple", "|| devuelve el primer valor verdadero");
  let nombre;
  let usuario = "SuperCoder";
  alert(nombre); // undefined
  alert(nombre || usuario || "Anonimo"); // SuperCoder
  console.log(0 || "" || null); // null (si todos son falsos, devuelve el último)
}

// UT02-14 [Medio] Prioridad de && sobre ||
// Enunciado: ¿qué alert se ejecutan?
{
  cab("UT02", 14, "Medio", "&& y || devuelven valores, no solo true/false");
  if (-1 || 0) alert("primero"); // se ejecuta: -1 es verdadero
  if (-1 && 0) alert("segundo"); // NO se ejecuta: devuelve 0
  if (null || (-1 && 1)) alert("tercero"); // SÍ se ejecuta: && va antes -> null || 1
  console.log(-1 && 0, null || (-1 && 1)); // 0 1
}

// UT02-15 [Medio] if / else if
// Enunciado: nota -> "Insuficiente" (<5), "Suficiente" (5), "Bien" (6), "Notable" (7-8), "Sobresaliente" (9-10).
{
  cab("UT02", 15, "Medio", "if / else if");
  function calificacion(n) {
    if (n < 5) return "Insuficiente";
    else if (n === 5) return "Suficiente";
    else if (n === 6) return "Bien";
    else if (n <= 8) return "Notable";
    else return "Sobresaliente";
  }
  [3, 5, 6, 8, 10].forEach((n) => console.log(n, calificacion(n)));
}

// UT02-16 [Medio] Reescribir if con switch
// Enunciado: reescribe con switch -> if (a==0) alert(0); if (a==1) alert(1); if (a==2||a==3) alert('2,3');
{
  cab("UT02", 16, "Medio", "switch");
  function muestra(a) {
    switch (a) {
      case 0:
        alert(0);
        break;
      case 1:
        alert(1);
        break;
      case 2:
      case 3: // varios case seguidos = operador ||
        alert("2,3");
        break;
    }
  }
  [0, 1, 2, 3, 4].forEach(muestra); // 4 no hace nada
}

// UT02-17 [Medio] switch con agrupación de case
// Enunciado: días de un mes (año no bisiesto) usando switch.
{
  cab("UT02", 17, "Medio", "Días del mes");
  function dias(mes) {
    switch (mes) {
      case 2:
        return 28;
      case 4:
      case 6:
      case 9:
      case 11:
        return 30;
      default:
        return 31;
    }
  }
  console.log(dias(2), dias(4), dias(12)); // 28 30 31
}

// UT02-18 [Medio] switch usa igualdad estricta
// Enunciado: ¿qué escribe este código? Corrígelo para que funcione con prompt().
{
  cab("UT02", 18, "Medio", "switch compara con ===");
  const comprueba = (x) => {
    switch (x) {
      case 1: return "número 1";
      case "1": return "cadena '1'";
      default: return "otro";
    }
  };
  console.log(comprueba("1"), comprueba(1), comprueba(true)); // cadena '1', número 1, otro
  // prompt() devuelve cadenas: hay que convertir con +prompt() antes del switch.
  console.log(comprueba(+"1")); // número 1
}

// UT02-19 [Medio] while con valor numérico como condición
// Enunciado: ¿qué valores se muestran? let i = 3; while (i) { console.log(i--); }
{
  cab("UT02", 19, "Medio", "while (i)");
  let i = 3;
  while (i) {
    console.log(i--); // 3, 2, 1 (muestra y luego decrementa). Con i = 0 la condición es falsa
  }
}

// UT02-20 [Medio] for: tabla de multiplicar
// Enunciado: muestra la tabla del 7 con el formato "7 x 3 = 21".
{
  cab("UT02", 20, "Medio", "Tabla de multiplicar");
  const n = 7;
  for (let i = 1; i <= 10; i++) {
    console.log(`${n} x ${i} = ${n * i}`);
  }
}

// UT02-21 [Medio] do..while con prompt
// Enunciado: pide números hasta que se escriba 0 y muestra la suma.
{
  cab("UT02", 21, "Medio", "do..while");
  const prompt = crearPrompt(["5", "10", "3", "0"]);
  let suma = 0, num;
  do {
    num = +prompt("Número (0 para terminar)");
    suma += num;
  } while (num !== 0);
  console.log("Suma:", suma); // 18
}

// UT02-22 [Medio] break y continue
// Enunciado: suma los impares de 1 a 100 que no sean múltiplos de 5.
// Cuando la suma supere 50, muestra en qué número se paró y termina.
{
  cab("UT02", 22, "Medio", "break / continue");
  let suma = 0;
  for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0 || i % 5 === 0) continue;
    suma += i;
    if (suma > 50) {
      console.log("Paro en", i, "con suma", suma); // Paro en 17 con suma 61
      break;
    }
  }
}

// UT02-23 [Medio] Suma y factorial
// Enunciado: para n = 5 calcula la suma 1+2+...+n y el factorial n!.
{
  cab("UT02", 23, "Medio", "Suma y factorial");
  const n = 5;
  let suma = 0, fact = 1;
  for (let i = 1; i <= n; i++) {
    suma += i;
    fact *= i;
  }
  console.log(suma, fact); // 15 120
}

// UT02-24 [Medio] Fibonacci
// Enunciado: muestra los 10 primeros términos de Fibonacci, sin arrays.
{
  cab("UT02", 24, "Medio", "Fibonacci");
  let a = 0, b = 1, salida = "";
  for (let i = 0; i < 10; i++) {
    salida += a + " ";
    [a, b] = [b, a + b];
  }
  console.log(salida); // 0 1 1 2 3 5 8 13 21 34
}

// UT02-25 [Medio] Números primos
// Enunciado: función esPrimo(n) y muestra los primos hasta 30.
{
  cab("UT02", 25, "Medio", "Primos");
  function esPrimo(n) {
    if (n < 2) return false;
    for (let d = 2; d * d <= n; d++) {
      if (n % d === 0) return false;
    }
    return true;
  }
  let salida = "";
  for (let i = 1; i <= 30; i++) if (esPrimo(i)) salida += i + " ";
  console.log(salida); // 2 3 5 7 11 13 17 19 23 29
}

// UT02-26 [Complejo] Alumnos, módulos y notas (estilo examen RA2, sin arrays)
// Enunciado: pide alumnos (Cancel o vacío = fin). Para cada uno pide módulos (Cancel o vacío = fin).
// Para cada módulo pide la nota hasta que sea un entero entre 1 y 10. Escribe "alumno - módulo: nota".
// Al final muestra cuántas notas hay de insuficiente (<5), suficiente (5), bien (6),
// notable (7-8), sobresaliente (9-10) y la media (o un mensaje si no hay notas).
{
  cab("UT02", 26, "Complejo", "Alumnos, módulos y notas");
  const prompt = crearPrompt(["Ana", "DWEC", "abc", "11", "7.5", "8", "DIW", null, "4", "", "Luis", "DAW", "10", null, ""]);
  let ins = 0, sufi = 0, bien = 0, nota7 = 0, sobre = 0, suma = 0, total = 0;
  let alumno = prompt("Alumno (Cancel o vacío para terminar)");
  while (alumno !== null && alumno !== "") {
    let modulo = prompt("Módulo de " + alumno + " (Cancel o vacío = no hay más)");
    while (modulo !== null && modulo !== "") {
      let nota;
      do {
        let txt = prompt("Nota de " + modulo + " (entero 1-10)");
        nota = txt === null ? NaN : Number(txt); // Cancel -> se vuelve a pedir
      } while (!Number.isInteger(nota) || nota < 1 || nota > 10);
      console.log(`${alumno} - ${modulo}: ${nota}`);
      if (nota < 5) ins++;
      else if (nota === 5) sufi++;
      else if (nota === 6) bien++;
      else if (nota <= 8) nota7++;
      else sobre++;
      suma += nota;
      total++;
      modulo = prompt("Módulo de " + alumno + " (Cancel o vacío = no hay más)");
    }
    alumno = prompt("Alumno (Cancel o vacío para terminar)");
  }
  console.log(`Insuficientes: ${ins}, Suficientes: ${sufi}, Bien: ${bien}, Notables: ${nota7}, Sobresalientes: ${sobre}`);
  console.log(total > 0 ? "Media: " + (suma / total).toFixed(2) : "No hay ninguna nota"); // Media: 7.33
}

// UT02-27 [Complejo] FizzBuzz con contadores
// Enunciado: de 1 a 20 muestra "Fizz" si es múltiplo de 3, "Buzz" si lo es de 5, "FizzBuzz" si
// lo es de ambos, o el número. Al final indica cuántas veces salió cada palabra.
{
  cab("UT02", 27, "Complejo", "FizzBuzz");
  let salida = "", fizz = 0, buzz = 0, fb = 0;
  for (let i = 1; i <= 20; i++) {
    let t;
    if (i % 15 === 0) { t = "FizzBuzz"; fb++; }
    else if (i % 3 === 0) { t = "Fizz"; fizz++; }
    else if (i % 5 === 0) { t = "Buzz"; buzz++; }
    else t = i;
    salida += t + " ";
  }
  console.log(salida);
  console.log({ fizz, buzz, fb }); // { fizz: 5, buzz: 3, fb: 1 }
}

// UT02-28 [Complejo] Adivina el número
// Enunciado: número secreto 42. Hasta 5 intentos con prompt, indicando "Es mayor" o "Es menor".
// Si acierta, muestra en cuántos intentos. Si agota los intentos, muestra el secreto.
{
  cab("UT02", 28, "Complejo", "Adivina el número");
  const prompt = crearPrompt(["50", "30", "40", "42"]);
  const SECRETO = 42;
  let acertado = false;
  for (let intento = 1; intento <= 5 && !acertado; intento++) {
    const txt = prompt("Intento " + intento);
    if (txt === null) break; // Cancel: se abandona
    const num = Number(txt);
    if (num === SECRETO) {
      console.log(`¡Acertaste en ${intento} intentos!`);
      acertado = true;
    } else {
      console.log(num > SECRETO ? "Es menor" : "Es mayor");
    }
  }
  if (!acertado) console.log("El número era", SECRETO);
}

// UT02-29 [Complejo] Pirámide con bucles anidados
// Enunciado: dibuja una pirámide de asteriscos de altura n = 4.
{
  cab("UT02", 29, "Complejo", "Pirámide");
  const n = 4;
  for (let fila = 1; fila <= n; fila++) {
    let linea = "";
    for (let e = 0; e < n - fila; e++) linea += " ";
    for (let a = 0; a < 2 * fila - 1; a++) linea += "*";
    console.log(linea);
  }
}

// UT02-30 [Complejo] Dígitos de un número
// Enunciado: para un número entero positivo calcula cuántos dígitos tiene, la suma de sus dígitos,
// el número invertido y si es capicúa. Sin convertir a texto.
{
  cab("UT02", 30, "Complejo", "Dígitos, inverso y capicúa");
  function analiza(n) {
    let copia = n, cuenta = 0, suma = 0, inverso = 0;
    while (copia > 0) {
      const d = copia % 10;
      cuenta++;
      suma += d;
      inverso = inverso * 10 + d;
      copia = Math.floor(copia / 10);
    }
    return { cuenta, suma, inverso, capicua: inverso === n };
  }
  console.log(analiza(12345)); // { cuenta: 5, suma: 15, inverso: 54321, capicua: false }
  console.log(analiza(12321)); // { cuenta: 5, suma: 9, inverso: 12321, capicua: true }
}

console.log("\n################ UT04. FUNCIONES, COLECCIONES Y OBJETOS ################");

// ---------------------------------------------------------------------
// UT04-1 [Simple] Declaración frente a expresión de función
// Enunciado: ¿qué ocurre al llamar a cada una antes de declararla?
{
  cab("UT04", 1, "Simple", "Hoisting");
  console.log(suma(2, 3)); // 5: las declaraciones se pueden usar antes
  function suma(a, b) {
    return a + b;
  }
  try {
    console.log(doble(4));
  } catch (e) {
    console.log(e.name); // ReferenceError: la expresión de función no existe todavía
  }
  const doble = function (n) {
    return n * 2;
  };
  console.log(doble(4)); // 8
}

// UT04-2 [Simple] return
// Enunciado: ¿qué devuelve una función sin return, y con return vacío?
{
  cab("UT04", 2, "Simple", "return");
  function a() { }
  function b() { return; }
  function c() { return console.log("hola"); } // MAL si hay que devolver un valor
  console.log(a(), b(), c()); // undefined undefined undefined (y escribe hola)
}

// UT04-3 [Simple] Funciones flecha
// Enunciado: area(b, h=2) = b*h/2 y cubo(n) = n**3. Resultado de area(6), area(6,4), area(3,5), cubo(2).
{
  cab("UT04", 3, "Simple", "Flecha");
  const area = (b, h = 2) => (b * h) / 2;
  const cubo = (n) => n ** 3;
  console.log(area(6), area(6, 4), area(3, 5), cubo(2)); // 6 12 7.5 8
}

// UT04-4 [Simple] Valores por defecto
// Enunciado: saluda(nombre, saludo) con "invitado" y "Hola" por defecto.
{
  cab("UT04", 4, "Simple", "Parámetros por defecto");
  const saluda = (nombre = "invitado", saludo = "Hola") => `${saludo}, ${nombre}`;
  console.log(saluda()); // Hola, invitado
  console.log(saluda("Ana")); // Hola, Ana
  console.log(saluda("Ana", "Buenas")); // Buenas, Ana
  console.log(saluda(undefined, "Adiós")); // Adiós, invitado
}

// UT04-5 [Simple] Parámetros no pasados
// Enunciado: ¿qué vale b en f(1)?
{
  cab("UT04", 5, "Simple", "Parámetro ausente = undefined");
  const f = (a, b) => `a=${a}, b=${b}`;
  console.log(f(1)); // a=1, b=undefined
  console.log(f(1, 2, 3)); // a=1, b=2 (el 3 se ignora)
}

// UT04-6 [Simple] Rest
// Enunciado: suma(...valores) y maximo(...valores).
{
  cab("UT04", 6, "Simple", "Rest");
  function suma(...valores) {
    let acu = 0;
    for (const v of valores) acu += v;
    return acu;
  }
  const maximo = (...valores) => Math.max(...valores);
  console.log(suma(1, 2, 3, 4, 5, 6)); // 21
  console.log(maximo(4, 9, 2)); // 9
}

// UT04-7 [Simple] Spread
// Enunciado: copia un array, une dos, calcula el mínimo, y crea un objeto nuevo con una propiedad cambiada.
{
  cab("UT04", 7, "Simple", "Spread");
  const a = [2, 3];
  const b = [0, 1, ...a]; // [0,1,2,3]
  const copia = [...a];
  const datos = [4, 1, 9];
  console.log(b, copia === a, Math.min(...datos)); // [0,1,2,3] false 1
  const x = { a: 5, b: 1 };
  const y = { ...x, b: 9, c: 6 };
  console.log(y); // { a: 5, b: 9, c: 6 }
}

// UT04-8 [Simple] Métodos básicos de array
// Enunciado: con ["Manzanas","Peras","Ciruelas"] aplica push, pop, shift, unshift. Accede a matriz[1][1].
{
  cab("UT04", 8, "Simple", "push, pop, shift, unshift");
  let frutas = ["Manzanas", "Peras", "Ciruelas"];
  frutas.push("Melón");
  console.log(frutas); // [Manzanas, Peras, Ciruelas, Melón]
  console.log(frutas.pop()); // Melón
  console.log(frutas.shift()); // Manzanas
  console.log(frutas.unshift("Sandía"), frutas); // 3 [Sandía, Peras, Ciruelas]
  const matriz = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
  console.log(matriz[1][1]); // 5
}

// UT04-9 [Simple] splice
// Enunciado: dado let dias = ["lun","mar","mié","jue","vie"], ¿qué valor tiene a y cómo queda dias?
//   let a = dias.slice(1,3);   dias.splice(3,1,"JUE","VIE");
{
  cab("UT04", 9, "Simple", "slice y splice");
  let dias = ["lun", "mar", "mié", "jue", "vie"];
  let a = dias.slice(1, 3);
  console.log(a); // ["mar","mié"] (sin incluir el 3)
  let eliminados = dias.splice(3, 1, "JUE", "VIE");
  console.log(eliminados, dias); // ["jue"]  ["lun","mar","mié","JUE","VIE","vie"]
  dias.splice(2, 0, "X"); // solo inserta
  console.log(dias.length, dias.indexOf("vie"), dias.indexOf("sáb")); // 7 6 -1
}

// UT04-10 [Simple] slice, concat, includes, join, reverse
// Enunciado: ¿cuáles modifican el array original?
{
  cab("UT04", 10, "Simple", "Métodos que modifican y que no");
  const arr = [1, 2, 3, 4, 5];
  console.log(arr.slice(1, -1)); // [2,3,4]
  console.log(arr.concat([6], 7)); // [1..7]
  console.log(arr.includes(3), arr.join("-")); // true 1-2-3-4-5
  console.log(arr); // sin cambios
  arr.reverse(); // MODIFICA el original
  console.log(arr); // [5,4,3,2,1]
}

// UT04-11 [Simple] Temporizadores (la salida llega después, es asíncrona)
// Enunciado: muestra un mensaje cada 100 ms y cancélalo a los 350 ms.
{
  cab("UT04", 11, "Simple", "setInterval / setTimeout (salen al final del programa)");
  let n = 0;
  const id = setInterval(() => console.log("UT04-11 tic", ++n), 100);
  setTimeout(() => {
    clearInterval(id);
    console.log("UT04-11 cancelado");
  }, 350);
}

// UT04-12 [Medio] map
// Enunciado: cuadrados de [1,2,3,4], iniciales de los nombres y precios con IVA del 21%.
{
  cab("UT04", 12, "Medio", "map");
  console.log([1, 2, 3, 4].map((n) => n ** 2)); // [1,4,9,16]
  const users = [{ id: 1, name: "John" }, { id: 2, name: "Pete" }, { id: 3, name: "Mary" }];
  console.log(users.map((u) => u.name[0])); // ["J","P","M"]
  console.log([10, 20].map((p) => +(p * 1.21).toFixed(2))); // [12.1, 24.2]
}

// UT04-13 [Medio] filter
// Enunciado: números pares y usuarios con id >= 2.
{
  cab("UT04", 13, "Medio", "filter");
  console.log([1, 2, 3, 4, 5, 6].filter((n) => n % 2 === 0)); // [2,4,6]
  const users = [{ id: 1, name: "John" }, { id: 2, name: "Pete" }, { id: 3, name: "Mary" }];
  console.log(users.filter((u) => u.id >= 2)); // Pete y Mary
}

// UT04-14 [Medio] find y findIndex
// Enunciado: primer usuario con id > 2, su posición, y qué devuelven si no existe.
{
  cab("UT04", 14, "Medio", "find / findIndex");
  const users = [{ id: 1, name: "John" }, { id: 2, name: "Pete" }, { id: 3, name: "Mary" }];
  console.log(users.find((u) => u.id > 2)); // { id: 3, name: "Mary" }
  console.log(users.findIndex((u) => u.id > 2)); // 2
  console.log(users.find((u) => u.id > 9), users.findIndex((u) => u.id > 9)); // undefined -1
}

// UT04-15 [Medio] reduce
// Enunciado: suma de un array, total de un carrito, máximo, y contar cuántas veces aparece cada letra.
{
  cab("UT04", 15, "Medio", "reduce");
  console.log([1, 2, 3, 4].reduce((acc, n) => acc + n, 0)); // 10
  const carrito = [
    { producto: "Lápiz", precio: 1.5, unidades: 4 },
    { producto: "Cuaderno", precio: 3, unidades: 2 },
    { producto: "Goma", precio: 0.8, unidades: 5 },
  ];
  console.log(carrito.reduce((acc, p) => acc + p.precio * p.unidades, 0)); // 16
  console.log([7, 4, 9, 6].reduce((max, n) => (n > max ? n : max), 7)); // 9
  const letras = [..."banana"].reduce((acc, l) => {
    acc[l] = (acc[l] || 0) + 1;
    return acc; // sin este return, acc sería undefined en la siguiente vuelta
  }, {});
  console.log(letras); // { b: 1, a: 3, n: 2 }
}

// UT04-16 [Medio] sort
// Enunciado: ordena [1,2,15] numéricamente, personas por nombre y por edad descendente.
{
  cab("UT04", 16, "Medio", "sort");
  const nums = [1, 2, 15];
  console.log([...nums].sort()); // [1,15,2] (ordena como texto)
  console.log([...nums].sort((a, b) => a - b)); // [1,2,15]
  const gente = [{ n: "Pete", e: 30 }, { n: "John", e: 25 }, { n: "Mary", e: 41 }];
  console.log([...gente].sort((a, b) => a.n.localeCompare(b.n)).map((p) => p.n)); // John Mary Pete
  console.log([...gente].sort((a, b) => b.e - a.e).map((p) => p.n)); // Mary Pete John
}

// Datos comunes para UT04-17 y UT04-18 (reservas del polideportivo, examen RA4)
const datosReservas = () => [
  { pista: "pádel 1", socio: "Lucía", hora: 17, duracion: 1.5 },
  { pista: "tenis", socio: "Marcos", hora: 10, duracion: 1 },
  { pista: "pádel 2", socio: "Lucía", hora: 19, duracion: 1 },
  { pista: "pádel 1", socio: "Iván", hora: 9, duracion: 2 },
  { pista: "tenis", socio: "Sara", hora: 18, duracion: 1.5 },
];

// UT04-17 [Medio] filter + map (examen)
// Enunciado: función flecha reservasTarde(lista) que devuelva un array de cadenas con la pista y la hora
// de las reservas que empiezan a las 15 o más tarde, sin modificar la lista.
// Ejemplo: ["pádel 1 (17:00)", "pádel 2 (19:00)", "tenis (18:00)"]
{
  cab("UT04", 17, "Medio", "filter + map");
  const reservasTarde = (lista) =>
    lista.filter((r) => r.hora >= 15).map((r) => `${r.pista} (${r.hora}:00)`);
  console.log(reservasTarde(datosReservas()));
}

// UT04-18 [Medio] findIndex + splice (examen)
// Enunciado: cancelar(lista, socio, hora) elimina del array la reserva de ese socio a esa hora y
// devuelve true. Si no existe, no modifica el array y devuelve false.
{
  cab("UT04", 18, "Medio", "findIndex + splice y versión con bucle");
  function cancelar(lista, socio, hora) {
    const pos = lista.findIndex((r) => r.socio === socio && r.hora === hora);
    if (pos === -1) return false;
    lista.splice(pos, 1);
    return true;
  }
  // Versión con bucle for (máximo 0,75 en el examen)
  function cancelar2(lista, socio, hora) {
    for (let i = 0; i < lista.length; i++) {
      if (lista[i].socio === socio && lista[i].hora === hora) {
        lista.splice(i, 1);
        return true;
      }
    }
    return false;
  }
  const l = datosReservas();
  console.log(cancelar(l, "Lucía", 19), l.length); // true 4
  console.log(cancelar(l, "Lucía", 19), l.length); // false 4
  console.log(cancelar2(l, "Sara", 18), l.length); // true 3
}

// UT04-19 [Medio] Copia frente a referencia
// Enunciado: ¿qué pasa al hacer b = a y modificar b? ¿Y con una copia?
{
  cab("UT04", 19, "Medio", "Referencias");
  const a = [1, 2, 3];
  const b = a; // misma referencia
  b.push(4);
  console.log(a, a === b); // [1,2,3,4] true
  const c = [...a]; // copia
  c.push(5);
  console.log(a.length, c.length, [1, 2] == [1, 2]); // 4 5 false
  const o1 = { x: 1, anidado: { y: 2 } };
  const o2 = { ...o1 }; // copia SUPERFICIAL
  o2.anidado.y = 99;
  console.log(o1.anidado.y); // 99: el objeto anidado se comparte
}

// UT04-20 [Medio] Set
// Enunciado: elimina duplicados y obtén los elementos comunes de dos arrays.
{
  cab("UT04", 20, "Medio", "Set");
  const arr = [1, 2, 2, 3, 3, 3, 4];
  console.log([...new Set(arr)]); // [1,2,3,4]
  const a = [1, 2, 3, 4], b = [3, 4, 5];
  const sb = new Set(b);
  console.log(a.filter((x) => sb.has(x))); // [3,4]
  const s = new Set();
  s.add("ajos").add("tomate").add("ajos");
  console.log(s.size, s.has("tomate")); // 2 true
}

// UT04-21 [Medio] Map: contar frecuencias
// Enunciado: cuenta cuántas veces aparece cada palabra de un texto y muestra la más repetida.
{
  cab("UT04", 21, "Medio", "Map");
  const texto = "a b a c b a";
  const cuenta = new Map();
  for (const palabra of texto.split(" ")) {
    cuenta.set(palabra, (cuenta.get(palabra) || 0) + 1);
  }
  for (const [palabra, veces] of cuenta) console.log(palabra, veces); // a 3, b 2, c 1
  const mejor = [...cuenta].sort((x, y) => y[1] - x[1])[0];
  console.log("Más repetida:", mejor[0]); // a
  console.log(Object.fromEntries(cuenta)); // { a: 3, b: 2, c: 1 }
}

// Objeto alumno común (examen RA4 ejercicio 2). Se crea de nuevo en cada ejercicio.
const nuevoAlumno = () => ({ nombre: "Lucía", notas: { DWEC: 7, DWES: 4, DIW: 8, DAW: 3 } });

// UT04-22 [Medio] Añadir y modificar propiedades (examen)
// Enunciado: añade a las notas el módulo EIE con un 6 y cambia DWES a 5.
{
  cab("UT04", 22, "Medio", "Propiedades");
  const alumno = nuevoAlumno();
  alumno.notas.EIE = 6;
  alumno.notas.DWES = 5;
  console.log(alumno.notas); // { DWEC: 7, DWES: 5, DIW: 8, DAW: 3, EIE: 6 }
  console.log("DAW" in alumno.notas, alumno.notas["DIW"], alumno.apellido); // true 8 undefined
  delete alumno.notas.DAW;
  console.log(Object.keys(alumno.notas).length); // 4
}

// UT04-23 [Medio] informe(al) (examen)
// Enunciado: informe(al) DEVUELVE un texto con el nombre y los módulos suspensos (nota < 5).
// "Lucía. Suspensos: DWES, DAW"  /  "Iván. Suspensos: ninguno"
{
  cab("UT04", 23, "Medio", "Devolver, no mostrar");
  const informe = (al) => {
    const susp = Object.keys(al.notas).filter((m) => al.notas[m] < 5);
    return `${al.nombre}. Suspensos: ${susp.length ? susp.join(", ") : "ninguno"}`;
  };
  console.log(informe(nuevoAlumno())); // Lucía. Suspensos: DWES, DAW
  console.log(informe({ nombre: "Iván", notas: { DWEC: 6 } })); // Iván. Suspensos: ninguno
}

// UT04-24 [Medio] copiaAprobados(al) (examen)
// Enunciado: devuelve un objeto NUEVO con el mismo nombre y solo las notas aprobadas, sin modificar el original.
{
  cab("UT04", 24, "Medio", "entries + filter + fromEntries");
  const copiaAprobados = (al) => ({
    nombre: al.nombre,
    notas: Object.fromEntries(Object.entries(al.notas).filter(([modulo, nota]) => nota >= 5)),
  });
  const alumno = nuevoAlumno();
  console.log(copiaAprobados(alumno)); // { nombre: 'Lucía', notas: { DWEC: 7, DIW: 8 } }
  console.log(alumno.notas); // sigue con los 4 módulos
}

// UT04-25 [Medio] Recorrer objetos
// Enunciado: con las notas de Lucía, muestra cada módulo con su nota, la media y el módulo con mejor nota.
{
  cab("UT04", 25, "Medio", "for..in, Object.values, reduce");
  const notas = nuevoAlumno().notas;
  for (const modulo in notas) console.log(`${modulo}: ${notas[modulo]}`);
  const valores = Object.values(notas);
  console.log("Media:", valores.reduce((a, n) => a + n, 0) / valores.length); // 5.5
  const mejor = Object.entries(notas).reduce((m, par) => (par[1] > m[1] ? par : m));
  console.log("Mejor:", mejor[0], mejor[1]); // DIW 8
}

// UT04-26 [Medio] Desestructuración
// Enunciado: extrae valores de arrays y objetos, intercambia dos variables y usa rest.
{
  cab("UT04", 26, "Medio", "Desestructuración");
  let [x, y, z] = [5, 1, 3, 4];
  [x, y] = [y, x];
  console.log(x, y, z); // 1 5 3
  const { nombre, edad = 18, ...resto } = { nombre: "Ana", ciudad: "Burgos", curso: 2 };
  console.log(nombre, edad, resto); // Ana 18 { ciudad: 'Burgos', curso: 2 }
  const [primero, ...otros] = [0, 2, 3];
  console.log(primero, otros); // 0 [2,3]
  const presenta = ({ nombre, curso }) => `${nombre} cursa ${curso}º`;
  console.log(presenta({ nombre: "Luis", curso: 2 })); // Luis cursa 2º
}

// UT04-27 [Medio] Función constructora y clase con getter/setter
// Enunciado: crea User con nombre, y la clase Persona con setter que solo acepte texto.
{
  cab("UT04", 27, "Medio", "Constructor, class, get/set");
  function User(name) {
    this.name = name;
    this.isAdmin = false;
    this.saluda = function () {
      return "Hola, soy " + this.name;
    };
  }
  console.log(new User("Pepe").saluda()); // Hola, soy Pepe

  class Persona {
    set nombre(valor) {
      if (typeof valor !== "string") {
        console.log("Esperaba una cadena de texto");
        return;
      }
      this._nombre = valor;
    }
    get nombre() {
      return this._nombre;
    }
  }
  const p = new Persona();
  p.nombre = 12; // aviso, no se guarda
  console.log(p.nombre); // undefined
  p.nombre = "Lucas";
  console.log(p.nombre, p._nombre); // Lucas Lucas
}

// UT04-28 [Complejo] Herencia: Sensor y SensorTemperatura (examen)
// Enunciado: Sensor(id, ubicacion) con lecturas [], registrar(valor) y ultima() (o null).
// SensorTemperatura(id, ubicacion, maxima) hereda; sobrescribe registrar(valor) SIN repetir código del padre
// y, si valor > maxima, muestra "Alerta T1: 29.5 ºC en aula 12".
// Crea T1, "aula 12", máxima 28; registra 22, 29.5 y 25 y muestra la última (25).
{
  cab("UT04", 28, "Complejo", "Herencia con super");
  class Sensor {
    constructor(id, ubicacion) {
      this.id = id;
      this.ubicacion = ubicacion;
      this.lecturas = [];
    }
    registrar(valor) {
      this.lecturas.push(valor);
    }
    ultima() {
      return this.lecturas.length > 0 ? this.lecturas[this.lecturas.length - 1] : null;
    }
  }
  class SensorTemperatura extends Sensor {
    constructor(id, ubicacion, maxima) {
      super(id, ubicacion);
      this.maxima = maxima;
    }
    registrar(valor) {
      super.registrar(valor);
      if (valor > this.maxima) {
        console.log(`Alerta ${this.id}: ${valor} ºC en ${this.ubicacion}`);
      }
    }
  }
  const t1 = new SensorTemperatura("T1", "aula 12", 28);
  console.log(t1.ultima()); // null (todavía no hay lecturas)
  t1.registrar(22);
  t1.registrar(29.5); // Alerta T1: 29.5 ºC en aula 12
  t1.registrar(25);
  console.log(t1.ultima()); // 25
}

// UT04-29 [Complejo] Polimorfismo, this y referencias (examen)
// Enunciado A: Empleado(nombre, sueldo) con anual() = sueldo*14 e info() = "nombre: anual".
// Becario(nombre) extiende Empleado con sueldo 600 y anual() = sueldo*12. Muestra info() de
// Empleado("Ana", 2000) y Becario("Luis").
// Enunciado B: Contador(inicio) con incrementa(n = 1). Con c1 = new Contador(5), c2 = c1, c1.incrementa(),
// c2.incrementa(3), c3 = new Contador(5): ¿qué muestran console.log(c2.incrementa(3)) y console.log(c1 == c3, c3.valor)?
{
  cab("UT04", 29, "Complejo", "Polimorfismo y referencias");
  class Empleado {
    constructor(nombre, sueldo) {
      this.nombre = nombre;
      this.sueldo = sueldo;
    }
    anual() { return this.sueldo * 14; }
    info() { return this.nombre + ": " + this.anual(); } // this.anual() usa la versión del hijo si procede
  }
  class Becario extends Empleado {
    constructor(nombre) { super(nombre, 600); }
    anual() { return this.sueldo * 12; }
  }
  console.log(new Empleado("Ana", 2000).info()); // Ana: 28000
  console.log(new Becario("Luis").info()); // Luis: 7200

  function Contador(inicio) {
    this.valor = inicio;
    this.incrementa = function (n = 1) {
      this.valor += n;
      return this.valor;
    };
  }
  let c1 = new Contador(5);
  let c2 = c1; // mismo objeto
  c1.incrementa(); // 6
  console.log(c2.incrementa(3)); // 9
  let c3 = new Contador(5);
  console.log(c1 == c3, c3.valor); // false 5
}

// UT04-30 [Complejo] Inventario: clases, Map, reduce, sort, filter, JSON y método static
// Enunciado: Producto(nombre, precio, stock) e Inventario con un Map: añadir(p) (si existe suma stock),
// vender(nombre, unidades) (devuelve el importe, "No existe" o "Stock insuficiente"), valorTotal(),
// bajoMinimo(min), masCaros(), guardar() (JSON) y static cargar(json). Prueba con Lápiz 1.5€ x10,
// Cuaderno 3€ x4, Goma 0.8€ x20 y otro lote de 5 lápices.
{
  cab("UT04", 30, "Complejo", "Inventario");
  class Producto {
    constructor(nombre, precio, stock) {
      this.nombre = nombre;
      this.precio = precio;
      this.stock = stock;
    }
  }
  class Inventario {
    constructor() {
      this.productos = new Map();
    }
    añadir(p) {
      if (this.productos.has(p.nombre)) this.productos.get(p.nombre).stock += p.stock;
      else this.productos.set(p.nombre, p);
      return this; // permite encadenar
    }
    vender(nombre, unidades) {
      const p = this.productos.get(nombre);
      if (!p) return "No existe";
      if (p.stock < unidades) return "Stock insuficiente";
      p.stock -= unidades;
      return unidades * p.precio;
    }
    valorTotal() {
      return [...this.productos.values()].reduce((acc, p) => acc + p.precio * p.stock, 0);
    }
    bajoMinimo(min) {
      return [...this.productos.values()].filter((p) => p.stock < min).map((p) => p.nombre);
    }
    masCaros() {
      return [...this.productos.values()].sort((a, b) => b.precio - a.precio).map((p) => p.nombre);
    }
    guardar() {
      return JSON.stringify([...this.productos.values()]);
    }
    static cargar(json) {
      const inv = new Inventario();
      JSON.parse(json).forEach((o) => inv.añadir(new Producto(o.nombre, o.precio, o.stock)));
      return inv;
    }
  }
  const inv = new Inventario();
  inv.añadir(new Producto("Lápiz", 1.5, 10)).añadir(new Producto("Cuaderno", 3, 4)).añadir(new Producto("Goma", 0.8, 20));
  inv.añadir(new Producto("Lápiz", 1.5, 5)); // Lápiz pasa a 15
  console.log(inv.valorTotal().toFixed(2)); // 50.50
  console.log(inv.vender("Cuaderno", 3)); // 9
  console.log(inv.vender("Cuaderno", 5)); // Stock insuficiente
  console.log(inv.vender("Regla", 1)); // No existe
  console.log(inv.bajoMinimo(5)); // ["Cuaderno"]
  console.log(inv.masCaros()); // ["Cuaderno","Lápiz","Goma"]
  const json = inv.guardar();
  console.log(json);
  console.log(Inventario.cargar(json).valorTotal().toFixed(2)); // 41.50
  // JSON no guarda funciones ni undefined, y NaN pasa a null:
  console.log(JSON.stringify({ a: 1, f() { }, u: undefined, n: NaN })); // {"a":1,"n":null}
}
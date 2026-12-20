"use strict";
/* =====================================================================
   CFGS Desarrollo de Aplicaciones Web - Desarrollo Web en Entorno Cliente
   Grupo 742A - Fecha: 13/11/2026 - Duración: 3 períodos lectivos
   Prueba específica RA2 y RA3 - Versión B  +  Práctica RA4
   Profesora: Ana Rosa Álvarez Rojo

   EXAMEN RESUELTO CON LOS ENUNCIADOS COMPLETOS
   Ejecuta:  node examen_con_enunciados.js
   (prompt y alert están simulados para poder probar en Node)
   ===================================================================== */
globalThis.alert ??= (m) => console.log("   [alert]", m);
const crearPrompt = (r) => { let i = 0; return () => (i < r.length ? r[i++] : null); };
const t = (txt) => console.log("\n=== " + txt + " ===");

/* #####################################################################
   CUESTIONES (4 p.). Cada pregunta vale 0,25 p. (16 preguntas).
   Cada pregunta se califica como Bien (0,25 p.), regular (0,125 p.) o mal (0 p.)
   ##################################################################### */
/* ---------------------------------------------------------------------
   1. (RA2) Reescribe cada sentencia utilizando el operador ternario ?:
      if (numero >= 0) {
        resultado = "Positivo";
      } else {
        resultado = "Negativo";
      }

      if (edad >= 18) {
        alert("Puedes entrar");
      } else {
        alert("No puedes entrar");
      }
   --------------------------------------------------------------------- */
("1. (RA2) Operador ternario");
  let numero = 4, resultado;
  resultado = numero >= 0 ? "Positivo" : "Negativo";
  console.log(resultado); // Positivo
  let edad = 17;
  alert(edad >= 18 ? "Puedes entrar" : "No puedes entrar"); // No puedes entrar

/* ---------------------------------------------------------------------
   2. (RA2) ¿Qué ventanas alert se ejecutarán?
      if (-1 || 0) alert("primero");
      if (-1 && 0) alert("segundo");
      if (null || -1 && 1) alert("tercero");
   --------------------------------------------------------------------- */
  if (-1 || 0) alert("primero"); // SE EJECUTA: -1 es verdadero
  if (-1 && 0) alert("segundo"); // NO se ejecuta: && devuelve 0 (falso)
  if (null || (-1 && 1)) alert("tercero"); // SE EJECUTA: && va antes -> null || 1 -> 1
  // Respuesta: primero y tercero. El tercero se ejecuta porque && tiene más prioridad que ||,
  // así que es null || (-1 && 1) = null || 1 = 1 (verdadero). No es "cuando sea null".

/* ---------------------------------------------------------------------
   6. (RA2) Escribe lo que escriben en consola los siguientes comandos.
      let numAlumnos = 30;
      console.log ("Hola ${numAlumnos}");
      console.log (`Hola ${numAlumnos}`);
      console.log (`Hola ${"numAlumnos"}`);
      console.log (`Hola ${30}`);
   --------------------------------------------------------------------- */
let numAlumnos = 30;
  console.log("Hola ${numAlumnos}"); // Hola ${numAlumnos}  (comillas normales: no interpola)
  console.log(`Hola ${numAlumnos}`); // Hola 30
  console.log(`Hola ${"numAlumnos"}`); // Hola numAlumnos  (dentro de ${} hay una cadena literal, no un error)
  console.log(`Hola ${30}`); // Hola 30

/* ---------------------------------------------------------------------
   7. (RA2) ¿Qué valores se mostrarán por consola?
      let i = 3;
      while (i) {
        console.log( i-- );
      }
   --------------------------------------------------------------------- */
  let i = 3;
  while (i) console.log(i--); // 3, 2, 1  (al llegar a 0 la condición es falsa: no sale 0 ni negativos)


/* ---------------------------------------------------------------------
   9. (RA2) ¿Cuál será el resultado de las siguientes expresiones?
      null == 0
      undefined == null
      "12" < "4"
   --------------------------------------------------------------------- */
  console.log(null == 0); // false  (null solo es igual a null y undefined)
  console.log(undefined == null); // true
  console.log("12" < "4"); // true  (dos cadenas: se compara '1' con '4' como texto)

/* ---------------------------------------------------------------------
   12. (RA2) Reescribe el siguiente código utilizando una sentencia switch en lugar de los if:
      let a = +prompt('a?');
      if (a == 0) {
        alert( 0 );
      }
      if (a == 1) {
        alert( 1 );
      }
      if (a == 2 || a == 3) {
        alert( '2,3' );
      }
   --------------------------------------------------------------------- */
  function mostrar(a) {
    switch (a) {
      case 0: alert(0); break;
      case 1: alert(1); break;
      case 2:
      case 3: alert("2,3"); break;
    }
  }
  // let a = +prompt('a?');  mostrar(a);
  [0, 1, 2, 3].forEach(mostrar);

/* ---------------------------------------------------------------------
   13. (RA2) ¿Qué mostrarán los siguientes alert?
      let nombre;
      let usuario = "SuperCoder";
      alert( nombre );

      alert( nombre || usuario || "Anonimo");
   --------------------------------------------------------------------- */
  let nombre;
  let usuario = "SuperCoder";
  alert(nombre); // undefined  (declarada sin valor; en alert se muestra "undefined", no vacío)
  alert(nombre || usuario || "Anonimo"); // SuperCoder

/* ---------------------------------------------------------------------
   16. (RA2) ¿Cuál será el resultado de las siguientes expresiones?
      3 + "3"
      3 - "3"
      3 * "3px"
      "3" * "3"
   --------------------------------------------------------------------- */
  console.log(3 + "3"); // "33"  (hay una cadena: concatena)
  console.log(3 - "3"); // 0
  console.log(3 * "3px"); // NaN
  console.log("3" * "3"); // 9

/* #####################################################################
   PRÁCTICA RA2 (6,5 PUNTOS)
   Ejercicio 1 (6,5 puntos)
   Para hacer el siguiente ejercicio:
     - No se pueden utilizar arrays, objetos, ni ninguna estructura de datos.
     - Sí se pueden utilizar funciones (no es obligatorio).
     - Cada apartado se corrige por separado, aunque el programa completo no funcione.

   Crea un programa que haga lo siguiente:
   El programa pedirá el nombre de los alumnos y para cada alumno vamos a preguntar
   de qué módulos está matriculado y qué nota ha obtenido en cada módulo:

     - (1 p.) El programa pide el nombre de cada alumno, indicando que pulse Cancel o
       que introduzca la cadena vacía para indicar que no quedan más alumnos.

     - (1 p.) Para cada alumno, se pide la denominación de un módulo en el que esté
       matriculado, indicando que pulse Cancel o que deje el campo vacío para indicar
       que no está matriculado de más módulos.
       Si se pulsa Aceptar sin haber escrito nada o se pulsa Cancel cuando se pregunta
       la denominación del módulo, se pasa al siguiente alumno sin preguntar la nota.

     - (1,5 p.) Si se introduce un módulo, pide la nota. La nota tiene que ser un número
       entero entre 1 y 10 (para comprobar si es entero se puede utilizar
       Number.isInteger(n)). Si no cumple estas condiciones, o si se pulsa Cancel,
       se volverá a pedir la nota.

     - (1 p.) Una vez obtenida una nota válida, se escribirá por consola el nombre del
       alumno, el módulo y la nota obtenida.

     - (2 p.) Al final del programa se mostrará por consola el número de módulos con
       calificación insuficiente (menor que 5), suficiente (5), bien (6), notable
       (7 y 8) y sobresaliente (9 o 10). También se mostrará la nota media. Si no hay
       ninguna nota, no mostrará la media sino un mensaje indicándolo.
   ##################################################################### */
  // En el examen: usar prompt() real. Aquí va simulado:
  const prompt = crearPrompt(["Ana", "DWEC", "abc", "11", "7.5", "8", "DIW", null, "4", "", "Luis", "DAW", "10", null, ""]);
  let ins = 0, sufi = 0, bien = 0, nota7 = 0, sobre = 0, suma = 0, total = 0;

  // (1 p.) Pedir alumnos hasta Cancel o cadena vacía
  let alumno = prompt("Nombre del alumno (Cancel o vacío para terminar)");
  while (alumno !== null && alumno !== "") {
    // (1 p.) Para cada alumno, pedir módulos hasta Cancel o vacío (en ese caso, pasa al siguiente alumno sin pedir nota)
    let modulo = prompt("Módulo de " + alumno + " (Cancel o vacío = no hay más)");
    while (modulo !== null && modulo !== "") {
      // (1,5 p.) Pedir la nota: entero entre 1 y 10; si no cumple o se pulsa Cancel, se vuelve a pedir
      let nota;
      do {
        const txt = prompt("Nota de " + modulo);
        nota = txt === null ? NaN : Number(txt);
      } while (!Number.isInteger(nota) || nota < 1 || nota > 10);
      // (1 p.) Escribir alumno, módulo y nota
      console.log(`${alumno} - ${modulo}: ${nota}`);
      // (2 p.) Contar por calificación y acumular para la media
      if (nota < 5) ins++;
      else if (nota === 5) sufi++;
      else if (nota === 6) bien++;
      else if (nota <= 8) nota7++;
      else sobre++;
      suma += nota;
      total++;
      modulo = prompt("Módulo de " + alumno + " (Cancel o vacío = no hay más)");
    }
    alumno = prompt("Nombre del alumno (Cancel o vacío para terminar)");
  }
  console.log(`Insuficiente: ${ins}, Suficiente: ${sufi}, Bien: ${bien}, Notable: ${nota7}, Sobresaliente: ${sobre}`);
  console.log(total > 0 ? "Nota media: " + (suma / total).toFixed(2) : "No se ha introducido ninguna nota");

/* #####################################################################
   PRÁCTICA RA4 - CUESTIONES
   ##################################################################### */
/* ---------------------------------------------------------------------
   5. ¿Qué muestra por consola el siguiente código?
      class Empleado {
        constructor(nombre, sueldo) {
          this.nombre = nombre;
          this.sueldo = sueldo;
        }
        anual() { return this.sueldo * 14; }
        info() {
          return this.nombre + ": " + this.anual();
        }
      }

      class Becario extends Empleado {
        constructor(nombre) {
          super(nombre, 600);
        }
        anual() { return this.sueldo * 12; }
      }

      let e = new Empleado("Ana", 2000);
      let b = new Becario("Luis");
      console.log(e.info());
      console.log(b.info());
   --------------------------------------------------------------------- */
  class Empleado {
    constructor(nombre, sueldo) { this.nombre = nombre; this.sueldo = sueldo; }
    anual() { return this.sueldo * 14; }
    info() { return this.nombre + ": " + this.anual(); }
  }
  class Becario extends Empleado {
    constructor(nombre) { super(nombre, 600); }
    anual() { return this.sueldo * 12; }
  }
  let e = new Empleado("Ana", 2000);
  let b = new Becario("Luis");
  console.log(e.info()); // Ana: 28000
  console.log(b.info()); // Luis: 7200 (info del padre llama al anual() del hijo)

/* ---------------------------------------------------------------------
   6. ¿Qué muestra por consola el siguiente código?
      function Contador(inicio) {
        this.valor = inicio;
        this.incrementa = function (n = 1) {
          this.valor += n;
          return this.valor;
        };
      }

      let c1 = new Contador(5);
      let c2 = c1;
      c1.incrementa();
      console.log(c2.incrementa(3));
      let c3 = new Contador(5);
      console.log(c1 == c3, c3.valor);
   --------------------------------------------------------------------- */
  function Contador(inicio) {
    this.valor = inicio;
    this.incrementa = function (n = 1) { this.valor += n; return this.valor; };
  }
  let c1 = new Contador(5);
  let c2 = c1; // misma referencia
  c1.incrementa(); // 6
  console.log(c2.incrementa(3)); // 9
  let c3 = new Contador(5); // otro objeto
  console.log(c1 == c3, c3.valor); // false 5

/* ---------------------------------------------------------------------
   7. Dadas las siguientes funciones, escribe el resultado de cada llamada.
      const area = (b, h = 2) => b * h / 2;
      let cubo = n => n ** 3;

      area(6)
      area(6, 4)
      area(3, 5)
      cubo(2)
   --------------------------------------------------------------------- */
  const area = (b, h = 2) => (b * h) / 2;
  const cubo = (n) => n ** 3;
  console.log(area(6), area(6, 4), area(3, 5), cubo(2)); // 6 12 7.5 8

/* ---------------------------------------------------------------------
   8. Escribe el valor de cada expresión después de ejecutar el código.
      let dias = ["lun", "mar", "mié", "jue", "vie"];
      let a = dias.slice(1, 3);
      dias.splice(3, 1, "JUE", "VIE");

      a
      dias.indexOf("vie")
      dias
      dias.length
   --------------------------------------------------------------------- */
  let dias = ["lun", "mar", "mié", "jue", "vie"];
  let a = dias.slice(1, 3);
  dias.splice(3, 1, "JUE", "VIE");
  console.log(a); // [ 'mar', 'mié' ]
  console.log(dias.indexOf("vie")); // 5  (VIE en mayúsculas es otra cadena)
  console.log(dias); // [ 'lun','mar','mié','JUE','VIE','vie' ]
  console.log(dias.length); // 6

/* #####################################################################
   PRÁCTICA RA4 (6,5 PUNTOS)
   Para hacer los ejercicios:
     - Puedes consultar los apuntes y los ejercicios de clase.
     - Puedes utilizar los métodos de los arrays vistos en clase o bucles.
     - Cada apartado se corrige por separado, aunque el programa completo no funcione.
   ##################################################################### */
const reservasIniciales = () => [
  { pista: "pádel 1", socio: "Lucía", hora: 17, duracion: 1.5 },
  { pista: "tenis", socio: "Marcos", hora: 10, duracion: 1 },
  { pista: "pádel 2", socio: "Lucía", hora: 19, duracion: 1 },
  { pista: "pádel 1", socio: "Iván", hora: 9, duracion: 2 },
  { pista: "tenis", socio: "Sara", hora: 18, duracion: 1.5 },
];

/* ---------------------------------------------------------------------
   Ejercicio 1 (2 puntos)
   Un polideportivo guarda sus reservas en un array de objetos:

      let reservas = [
        { pista: "pádel 1", socio: "Lucía", hora: 17, duracion: 1.5 },
        { pista: "tenis", socio: "Marcos", hora: 10, duracion: 1 },
        { pista: "pádel 2", socio: "Lucía", hora: 19, duracion: 1 },
        { pista: "pádel 1", socio: "Iván", hora: 9, duracion: 2 },
        { pista: "tenis", socio: "Sara", hora: 18, duracion: 1.5 },
      ];

   - (1 p.) Escribe una función flecha reservasTarde(lista) que devuelva un array de
     cadenas con la pista y la hora de las reservas que empiezan a las 15 o más tarde,
     sin modificar lista. Con los datos del ejemplo devuelve:
     ["pádel 1 (17:00)", "pádel 2 (19:00)", "tenis (18:00)"].
     Para obtener la puntuación máxima hay que utilizar filter y map; si se resuelve
     con bucles, como máximo 0,5 p.

   - (1 p.) Escribe una función cancelar(lista, socio, hora) que elimine del array la
     reserva de ese socio a esa hora y devuelva true. Si no existe esa reserva, no
     modifica el array y devuelve false. Para obtener la puntuación máxima hay que
     utilizar findIndex y splice; si se busca la reserva con un bucle, como máximo 0,75 p.
   --------------------------------------------------------------------- */

  // (1 p.) reservasTarde con filter y map: DEVUELVE el array y no modifica la lista
  const reservasTarde = (lista) =>
    lista.filter((r) => r.hora >= 15).map((r) => `${r.pista} (${r.hora}:00)`);
  console.log(reservasTarde(reservasIniciales())); // ['pádel 1 (17:00)','pádel 2 (19:00)','tenis (18:00)']

  // (1 p.) cancelar con findIndex y splice (completo: caso -1 y return en ambos casos)
  function cancelar(lista, socio, hora) {
    const pos = lista.findIndex((r) => r.socio === socio && r.hora === hora);
    if (pos === -1) return false;
    lista.splice(pos, 1);
    return true;
  }
  // Versión con bucle (máx. 0,75)
  function cancelarBucle(lista, socio, hora) {
    for (let i = 0; i < lista.length; i++) {
      if (lista[i].socio === socio && lista[i].hora === hora) { lista.splice(i, 1); return true; }
    }
    return false;
  }
  const l = reservasIniciales();
  console.log(cancelar(l, "Lucía", 19), l.length); // true 4
  console.log(cancelar(l, "Lucía", 19), l.length); // false 4
  console.log(cancelarBucle(l, "Sara", 18), l.length); // true 3

/* ---------------------------------------------------------------------
   Ejercicio 2 (2 puntos)
   Los datos de un alumno se guardan en un objeto. La propiedad notas es otro objeto:
   cada propiedad es un módulo y su valor, la nota.

      let alumno = {
        nombre: "Lucía",
        notas: { DWEC: 7, DWES: 4, DIW: 8, DAW: 3 },
      };

   - (0,5 p.) Escribe las sentencias para añadir a las notas de alumno el módulo EIE
     con un 6 y cambiar la nota de DWES por un 5.

   - (0,75 p.) Escribe una función informe(al) que reciba un objeto como alumno y
     devuelva un texto con su nombre y los módulos suspensos (nota menor que 5).
     Con el objeto inicial devuelve "Lucía. Suspensos: DWES, DAW". Si no tiene ningún
     suspenso, devuelve, por ejemplo, "Iván. Suspensos: ninguno".

   - (0,75 p.) Escribe una función copiaAprobados(al) que devuelva un objeto nuevo con
     el mismo nombre y solo las notas de los módulos aprobados, sin modificar el objeto
     que recibe. Con el objeto inicial devuelve
     { nombre: "Lucía", notas: { DWEC: 7, DIW: 8 } }, y alumno no cambia.
   --------------------------------------------------------------------- */
  let alumno1 = { nombre: "Lucía", notas: { DWEC: 7, DWES: 4, DIW: 8, DAW: 3 } };

  // (0,5) Añadir EIE con un 6 y cambiar DWES por un 5
  alumno1.notas.EIE = 6;
  alumno1.notas.DWES = 5;
  console.log(alumno1.notas); // { DWEC: 7, DWES: 5, DIW: 8, DAW: 3, EIE: 6 }

  // (0,75) informe(al): DEVUELVE el texto (no console.log)
  const informe = (al) => {
    const suspensos = Object.keys(al.notas).filter((m) => al.notas[m] < 5);
    return `${al.nombre}. Suspensos: ${suspensos.length ? suspensos.join(", ") : "ninguno"}`;
  };
  console.log(informe({ nombre: "Lucía", notas: { DWEC: 7, DWES: 4, DIW: 8, DAW: 3 } })); // Lucía. Suspensos: DWES, DAW
  console.log(informe({ nombre: "Iván", notas: { DWEC: 6 } })); // Iván. Suspensos: ninguno

  // (0,75) copiaAprobados(al): devuelve un objeto NUEVO sin modificar el original
  const copiaAprobados = (al) => ({
    nombre: al.nombre,
    notas: Object.fromEntries(Object.entries(al.notas).filter(([modulo, nota]) => nota >= 5)),
  });
  const original = { nombre: "Lucía", notas: { DWEC: 7, DWES: 4, DIW: 8, DAW: 3 } };
  console.log(copiaAprobados(original)); // { nombre: 'Lucía', notas: { DWEC: 7, DIW: 8 } }
  console.log(original.notas); // no cambia

/* ---------------------------------------------------------------------
   Ejercicio 3 (2,5 puntos)
   Queremos guardar las lecturas de los sensores de un edificio.

   - (1 p.) Crea la clase Sensor. Su constructor recibe id y ubicacion, los guarda y
     crea la propiedad lecturas con un array vacío. Tiene dos métodos: registrar(valor),
     que añade la lectura al final del array, y ultima(), que devuelve la última
     lectura, o null si todavía no hay lecturas.

   - (1 p.) Crea la clase SensorTemperatura, que hereda de Sensor. Su constructor recibe
     además la temperatura máxima (maxima). Sobrescribe el método registrar(valor): debe
     registrar la lectura igual que Sensor, sin repetir su código, y, si la lectura supera
     la máxima, mostrar por consola un aviso como este: "Alerta T1: 29.5 ºC en aula 12".

   - (0,5 p.) Escribe el código para crear un sensor de temperatura con id "T1",
     ubicación "aula 12" y máxima 28; registrar las lecturas 22, 29.5 y 25, y mostrar
     por consola la última lectura (25).
   --------------------------------------------------------------------- */
  class Sensor {
    constructor(id, ubicacion) {
      this.id = id;
      this.ubicacion = ubicacion;
      this.lecturas = [];
    }
    registrar(valor) { this.lecturas.push(valor); }
    ultima() { return this.lecturas.length > 0 ? this.lecturas[this.lecturas.length - 1] : null; }
  }
  // (1 p.) SensorTemperatura: sobrescribe registrar SIN repetir código del padre (super.registrar)
  class SensorTemperatura extends Sensor {
    constructor(id, ubicacion, maxima) {
      super(id, ubicacion);
      this.maxima = maxima;
    }
    registrar(valor) {
      super.registrar(valor);
      if (valor > this.maxima) console.log(`Alerta ${this.id}: ${valor} ºC en ${this.ubicacion}`);
    }
  }
  // (0,5 p.) Uso. OJO: se muestra con console.log(sensor.ultima()), sin "return console.log()" en ningún sitio
  const s = new SensorTemperatura("T1", "aula 12", 28);
  s.registrar(22);
  s.registrar(29.5); // Alerta T1: 29.5 ºC en aula 12
  s.registrar(25);
  console.log(s.ultima()); // 25
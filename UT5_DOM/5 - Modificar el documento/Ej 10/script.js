function tabla (filas, columas){
    const tabla = document.createElement("table");
    for (let j = 0; j < columas; j++) {
        const fila = document.createElement("tr");
        for (let i = 0; i < filas; i++) {
            const celda = document.createElement("td");
            celda.textContent = "celda";
            fila.appendChild(celda);
            tabla.appendChild(fila);
        }
    }

    document.body.appendChild(tabla);
}
let prueba = new tabla(3,2)
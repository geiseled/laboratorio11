// Ejercicio 12: Menu con multiples opciones

function ingresarNotas() {
    let n = parseInt(prompt("Cuantas notas desea ingresar?"));
    if (isNaN(n) || n <= 0) {
        alert("Numero invalido.");
        return [];
    }
    let notas = [];
    for (let i = 0; i < n; i++) {
        let nota = parseFloat(prompt(`Ingrese nota ${i+1}:`));
        notas.push(nota);
    }
    return notas;
}

function promedio(notas) {
    let suma = notas.reduce((a, b) => a + b, 0);
    return (suma / notas.length).toFixed(2);
}

function maximo(notas) {
    return Math.max(...notas);
}

function minimo(notas) {
    return Math.min(...notas);
}

function contarParesImpares(notas) {
    let pares = notas.filter(x => x % 2 === 0);
    let impares = notas.filter(x => x % 2 !== 0);
    return {pares: pares.length, impares: impares.length, listaPares: pares, listaImpares: impares};
}

function contarPorEncimaPromedio(notas) {
    let prom = notas.reduce((a, b) => a + b, 0) / notas.length;
    let count = notas.filter(x => x > prom).length;
    return count;
}

function tablaMultiplicar() {
    let num = parseInt(prompt("Ingrese un numero para generar su tabla de multiplicar:"));
    let tabla = "";
    for (let i = 1; i <= 12; i++) {
        tabla += `${num} x ${i} = ${num*i}\n`;
    }
    alert(tabla);
}

// Menu principal
let opcion = "";
while (opcion !== "8") {
    opcion = prompt(
`MENU:
1. Calcular estadisticas de N notas
2. Promedio
3. Valor maximo
4. Valor minimo
5. Cantidad de pares e impares
6. Cuantos estan por encima del promedio
7. Generar tabla de multiplicar
8. Salir
Ingrese el numero de la opcion:`);

    switch(opcion) {
        case "1":
            var notas = ingresarNotas();
            alert("Notas ingresadas: " + notas.join(", "));
            break;
        case "2":
            if (!notas) { alert("Primero ingrese las notas (opcion 1)"); break; }
            alert("Promedio: " + promedio(notas));
            break;
        case "3":
            if (!notas) { alert("Primero ingrese las notas (opcion 1)"); break; }
            alert("Valor maximo: " + maximo(notas));
            break;
        case "4":
            if (!notas) { alert("Primero ingrese las notas (opcion 1)"); break; }
            alert("Valor minimo: " + minimo(notas));
            break;
        case "5":
            if (!notas) { alert("Primero ingrese las notas (opcion 1)"); break; }
            let conteo = contarParesImpares(notas);
            alert(`Pares (${conteo.pares}): ${conteo.listaPares.join(", ")}\nImpares (${conteo.impares}): ${conteo.listaImpares.join(", ")}`);
            break;
        case "6":
            if (!notas) { alert("Primero ingrese las notas (opcion 1)"); break; }
            alert("Cantidad de notas por encima del promedio: " + contarPorEncimaPromedio(notas));
            break;
        case "7":
            tablaMultiplicar();
            break;
        case "8":
            alert("Saliendo del programa.");
            break;
        default:
            alert("Opcion invalida, intente nuevamente.");
    }
}

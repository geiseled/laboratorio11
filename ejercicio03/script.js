// Ejercicio 3: Calcular promedio con validacion
let suma = 0;
let notasValidas = true;

// Pedimos 5 notas
for (let i = 1; i <= 5; i++) {
    let nota = parseFloat(prompt("Ingrese la nota " + i + ":"));

    // Verificamos que la nota sea un numero valido entre 0 y 20
    if (isNaN(nota) || nota < 0 || nota > 20) {
        alert("Nota invalida. Debe estar entre 0 y 20.");
        notasValidas = false;
        break;
    }

    suma += nota;
}

// Calculamos y mostramos el promedio si todas las notas son validas
if (notasValidas) {
    let promedio = suma / 5;
    alert("El promedio final es: " + promedio.toFixed(2));

    if (promedio >= 13) {
        alert("El alumno aprueba.");
    } else {
        alert("El alumno desaprueba.");
    }
}

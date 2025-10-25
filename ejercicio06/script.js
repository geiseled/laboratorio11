// Ejercicio 6: Tabla de multiplicar
let numero = parseInt(prompt("Ingrese un numero para ver su tabla de multiplicar:"));

// Validamos que sea un numero
if (isNaN(numero)) {
    alert("Entrada invalida.");
} else {
    console.log("Tabla de multiplicar del " + numero + ":");
    // mostramos del 1 al 12
    for (let i = 1; i <= 12; i++) {
        console.log(numero + " x " + i + " = " + (numero * i));
    }
}

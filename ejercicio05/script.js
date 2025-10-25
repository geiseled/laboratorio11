// Ejercicio 5: Contador de numeros pares e impares
let pares = 0;
let impares = 0;

// Bucle 10 numeros
for (let i = 1; i <= 10; i++) {
    let numero = parseInt(prompt("Ingrese el numero " + i + ":"));

    if (isNaN(numero)) {
        alert("Entrada invalida, intente de nuevo.");
        i--; // no cuenta el intento si el valor no es valido
        continue;
    }

    // Verificamos si el numero es par o impar con modulo
    if (numero % 2 === 0) {
        pares++;
    } else {
        impares++;
    }
}

alert("Numeros pares: " + pares + "\nNumeros impares: " + impares);

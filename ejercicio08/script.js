// Ejercicio 8: Numeros primos en rango
let n = parseInt(prompt("Ingresa un numero:"));
let primos = [];

for (let i = 2; i <= n; i++) {
    let esPrimo = true;
    // Comprobamos si i tiene algun divisor desde 2 hasta i/2
    for (let j = 2; j <= i / 2; j++) {
        if (i % j === 0) {
            esPrimo = false;
            break;
        }
    }
    if (esPrimo) {
        primos.push(i);
    }
}

console.log("Numeros primos entre 1 y " + n + ": " + primos);
console.log(primos.join(", "));
console.log("Cantidad de primos: " + primos.length);


// Ejercicio 9: Sumar numeros del 1 a N omitiendo multiplos de 5
let n = parseInt(prompt("Ingresa un numero:"));
let suma = 0;

for (let i = 1; i <= n; i++) {
    if (i % 5 === 0) continue; // omitimos multiplos de 5
    suma += i;
}

console.log("La suma de los numeros del 1 al " + n + " omitiendo multiplos de 5 es: " + suma);

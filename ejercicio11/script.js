// Ejercicio 11: Verificacion de numero Armstrong

let numero = parseInt(prompt("Ingrese un numero entero positivo:"));

// Validamos que sea un numero positivo
if (isNaN(numero) || numero < 0) {
    alert("Valor invalido. Debe ser un numero entero positivo.");
} else {
    let numStr = numero.toString();
    let n = numStr.length;
    let suma = 0;

    // Calculamos la suma de cada digito elevado a n
    for (let i = 0; i < n; i++) {
        let digito = parseInt(numStr[i]);
        suma += Math.pow(digito, n); // elevamos cada digito a n
    }

    if (suma === numero) {
        alert(numero + " es un numero Armstrong.");
    } else {
        alert(numero + " no es un numero Armstrong.");
    }
}


// Ejercicio 7: Cajero automatico
let monto = parseInt(prompt("Ingrese el monto a retirar:"));

// Validamos que sea un numero positivo
if (isNaN(monto) || monto <= 0) {
    alert("Monto invalido.");
} else {
    let original = monto; // guardamos el monto original
    let billetes = [100, 50, 20, 10]; //valor de los billetes
    let resultado = {};

    for (let i = 0; i < billetes.length; i++) {
        let cantidad = Math.floor(monto / billetes[i]); //mayor valor entero
        resultado[billetes[i]] = cantidad;
        monto -= cantidad * billetes[i];
    }

    console.log("Monto a retirar: " + original);
    console.log("Billetes entregados:");
    for (let b of billetes) {
        console.log("S/" + b + " : " + resultado[b]);
    }

    if (monto > 0) {
        console.log("Monto restante que no se puede entregar con los billetes disponibles: " + monto);
    }
}

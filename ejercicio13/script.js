// Ejercicio 13: Carrito de compras simple

let total = 0;
let precio;

while (true) {
    precio = parseFloat(prompt("Ingrese el precio del producto (0 para terminar):"));
    if (precio === 0) break; // Termina si ingresa 0
    if (isNaN(precio) || precio < 0) {
        alert("Precio invalido, intente nuevamente.");
        continue;
    }
    total += precio;
}

// Mostramos total parcial
alert("Total parcial a pagar: S/. " + total.toFixed(2));

// Aplicamos descuentos
let descuento = 0;
if (total > 100) {
    descuento = total * 0.10;
    alert("Tiene un descuento del 10%");
} else if (total >= 50 && total <= 100) {
    descuento = total * 0.05;
    alert("Gana un cupon de 5%");
} else {
    alert("No aplica descuento");
}

let totalFinal = total - descuento;
alert("Total final a pagar: S/. " + totalFinal.toFixed(2));

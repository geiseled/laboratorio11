// Ejercicio 14: Carrito de compras con limite de presupuesto

// Pedimos el presupuesto al usuario
let presupuesto = parseFloat(prompt("Ingresa tu presupuesto máximo:"));
let total = 0;

while (true) {
    let precio = parseFloat(prompt("Ingresa el precio del producto (0 para terminar):"));

    // Si el usuario ingresa 0, termina la entrada
    if (precio === 0) {
        break;
    }

    // Verificamos si se excede el presupuesto
    if (total + precio > presupuesto) {
        alert("No puedes agregar este producto, superaria tu presupuesto.");
        break; // terminamos la entrada
    }

    // Sumamos el producto al total
    total += precio;
}

// Mostramos total parcial y aplicamos descuentos
alert("Total parcial: S/ " + total.toFixed(2));

if (total > 100) {
    total *= 0.9; // 10% descuento
    alert("Tiene un descuento del 10%");
} else if (total >= 50 && total <= 100) {
    total *= 0.95; // 5% descuento
    alert("Gana un cupon de 5%");
} else {
    alert("No aplica descuento");
}

alert("Total final a pagar: S/ " + total.toFixed(2));

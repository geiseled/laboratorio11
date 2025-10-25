// Ejercicio 11: Menu para calcular areas
let opcion;

do {
    // Mostramos el menu y pedimos opcion
    opcion = prompt(
        "Seleccione una opcion:\n" +
        "1. Calcular area del circulo\n" +
        "2. Calcular area del rectangulo\n" +
        "3. Salir"
    );

    switch(opcion) {
        case "1":
            let radio = parseFloat(prompt("Ingrese el radio del circulo:"));
            if (!isNaN(radio) && radio > 0) {
                let areaCirculo = Math.PI * radio * radio;
                alert("El area del circulo es: " + areaCirculo.toFixed(2));
            } else {
                alert("Valor invalido.");
            }
            break;
        case "2":
            let base = parseFloat(prompt("Ingrese la base del rectangulo:"));
            let altura = parseFloat(prompt("Ingrese la altura del rectangulo:"));
            if (!isNaN(base) && !isNaN(altura) && base > 0 && altura > 0) {
                let areaRectangulo = base * altura;
                alert("El area del rectangulo es: " + areaRectangulo.toFixed(2));
            } else {
                alert("Valores invalidos.");
            }
            break;
        case "3":
            alert("Saliendo del programa.");
            break;
        default:
            alert("Opcion no valida. Intente nuevamente.");
            break;
    }

} while (opcion !== "3");

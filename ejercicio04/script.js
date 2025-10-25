// Ejercicio 4: Clasificacion por edad
let edad = parseInt(prompt("Ingrese su edad:"));

// Verificamos que el valor sea un numero valido con isNaN
if (isNaN(edad) || edad < 0) {
    alert("Edad invalida.");
} else {
    // Clasificamos segun la edad
    if (edad < 12) {
        alert("Nino");
    } else if (edad >= 12 && edad <= 17) {
        alert("Adolescente");
    } else if (edad >= 18 && edad <= 59) {
        alert("Adulto");
    } else {
        alert("Adulto mayor");
    }
}

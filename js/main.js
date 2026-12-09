
function solicitarDatos(mensaje) {
    return prompt(mensaje);
}

const calcularPresupuesto = (horas, precio) => {
    return horas * precio;
};

const mostrarResultado = function(nombre, total) {
    const mensaje = "Hola " + nombre + ", el presupuesto total es: $" + total;

    alert(mensaje);
    console.log(mensaje);
};

let continuar;

do {
    const nombreCliente = solicitarDatos("Ingrese su nombre:");

    const horasTrabajo = parseFloat(solicitarDatos("Ingrese la cantidad de horas trabajadas:"));

    const precioHora = parseFloat(solicitarDatos("Ingrese el precio por hora:"));

    if (isNaN(horasTrabajo) || horasTrabajo <= 0) {
        alert("Ingrese una cantidad de horas validas");

    } else if (isNaN(precioHora) || precioHora <= 0) {
        alert("Ingrese un precio por hora valido");

    } else {
        const presupuestoTotal = calcularPresupuesto(horasTrabajo, precioHora);

        mostrarResultado(nombreCliente, presupuestoTotal);
    }

    continuar = prompt("¿Desea realizar otra cotización? (si/no)");

} while (continuar === "si");

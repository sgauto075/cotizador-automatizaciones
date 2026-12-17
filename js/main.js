const serviciosDisponibles = [
    "Chatbot de WhatsApp",
    "Automatización de emails",
    "Carga automática de facturas",
    "Reportes automáticos",
    "Agenda de turnos"
];

serviciosDisponibles.push("Integración con CRM");

serviciosDisponibles.unshift("Asistente con IA");

const servicioEliminado = serviciosDisponibles.pop();
console.log("Se ha eliminado el elemento: " + servicioEliminado);

serviciosDisponibles.splice(2, 1, "Email marketing automatizado");
console.log("Se actualizó el servicio de la posición 2");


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

function listarServicios(lista) {
    console.log("--- Servicios disponibles ---");
    for (const servicio of lista) {
        console.log("Servicio: " + servicio);
    }
    console.log("Total: " + lista.length + " servicios");
}

listarServicios(serviciosDisponibles);

let continuar;

do {
    const nombreCliente = solicitarDatos("Ingrese su nombre:");

    const servicioBuscado = solicitarDatos("¿Qué servicio desea cotizar?");

    if (serviciosDisponibles.includes(servicioBuscado)) {
        const posicion = serviciosDisponibles.indexOf(servicioBuscado);
        console.log("El servicio " + servicioBuscado + " está disponible, en la posición " + posicion);
    } else {
        console.log("El servicio " + servicioBuscado + " no está disponible");
    }
    // FIN de lo nuevo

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
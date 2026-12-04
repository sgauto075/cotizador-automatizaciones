let continuar;

do{

    const nombreCliente = prompt("Ingrese su nombre:");

    const horasTrabajo = parseFloat(prompt("Ingrese la cantidad de horas trabajadas:"));

    const precioHora = parseFloat(prompt("Ingrese el precio por hora:"));

    if(isNaN(horasTrabajo) || horasTrabajo <= 0){
        alert("Ingreae una cantidad de horas validas");
    }else if(isNaN(precioHora) || precioHora <= 0){
        alert("Ingrese un precio por hora valido");
    }else{
        const presupuestoTotal = horasTrabajo * precioHora;

        const mensaje = "Hola" + nombreCliente + ", el presupuesto totla es: $" + presupuestoTotal;

        alert(mensaje);
    
        console.log(mensaje);
    }

    continuar = prompt("¿Deseqa realizar otra cotización? (si/no)");


} while(continuar == "si");

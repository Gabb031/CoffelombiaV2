function puedeReservar(tazasDisponibles) {
    return tazasDisponibles > 0;
}

const botonReservar = document.querySelector("#reservarbtn");
const contadorTazas = document.querySelector("#contadorTazas");

botonReservar.addEventListener("click", function() {
    const tazasActuales = Number(contadorTazas.textContent);

    if (puedeReservar(tazasActuales)) {
        contadorTazas.textContent = tazasActuales - 1;
        console.log("Reserva Registrada con exito");
    } else {
        botonReservar.textContent = "Sin cupos";
        botonReservar.disabled = true;
        console.log("No hay cupos disponibles");
        alert("No hay cupos disponibles");
    }
});
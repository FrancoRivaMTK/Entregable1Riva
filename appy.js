// Constantes y arrays
const rutas = [
    { nombre: "Ruta del Parque", distancia: 8 },
    { nombre: "Ruta del Río", distancia: 15 },
    { nombre: "Ruta de la Montaña", distancia: 30 }
];

// Función para pedir datos del usuario
function pedirDatos() {
    let nombre = prompt("Bienvenido al simulador \n¿Cuál es tu nombre?");
    console.log(`Usuario: ${nombre}`);
    return nombre;
}

// Función para elegir la ruta
function elegirRuta() {
    let mensaje = "Elige una ruta:\n";
    rutas.forEach((ruta, index) => {
        mensaje += `${index + 1}. ${ruta.nombre} - ${ruta.distancia} km\n`;
    });

    let opcion = parseInt(prompt(mensaje));
    let rutaElegida = rutas[opcion - 1];
    console.log(`Ruta elegida: ${rutaElegida.nombre} (${rutaElegida.distancia} km)`);
    return rutaElegida;
}

// Función para calcular tiempo estimado y clasificar recorrido
function calcularTiempo(distancia) {
    let velocidad = parseFloat(prompt("¿Cuál será tu velocidad promedio? (km/h)"));
    let tiempo = distancia / velocidad;
    console.log(`Tiempo estimado: ${tiempo.toFixed(2)} horas.`);

    if (distancia <= 10) {
        console.log("Recorrido corto ");
        alert("Recorrido corto ");
    } else if (distancia <= 20) {
        console.log("Recorrido medio ");
        alert("Recorrido medio ");
    } else {
        console.log("Recorrido largo ");
        alert("Recorrido largo ");
    }

    return tiempo;
}

// Función para simular el recorrido
function simularRecorrido(distancia) {
    for (let km = 1; km <= distancia; km++) {
        console.log(`Kilómetro ${km} completado`);
    }
    alert("¡Has llegado a la meta! ");
}

// Función principal
function iniciarSimulador() {
    let continuar;
    do {
        let usuario = pedirDatos();
        let ruta = elegirRuta();
        calcularTiempo(ruta.distancia);
        simularRecorrido(ruta.distancia);

        continuar = confirm("¿Quieres hacer otra ruta?");
    } while (continuar);

    console.log("Gracias por usar el simulador ");
}

// Llamada inicial
iniciarSimulador();

interface Solicitud {
    id: number;
    nombreEstudiante: string;
    problemaReportado: string;
}

const solicitudes: Solicitud[] = [
    { id: 1, nombreEstudiante: "Daniela Flores", problemaReportado: "No inicia sesion" },
    { id: 2, nombreEstudiante: "Anderson Rivas", problemaReportado: "Error en compilador" },
    { id: 3, nombreEstudiante: "Valeria Gomez", problemaReportado: "Sin conexion a red" },
    { id: 4, nombreEstudiante: "Diego Castro", problemaReportado: "Teclado no responde" }
];

solicitudes.push({ id: 5, nombreEstudiante: "Paola Ruiz", problemaReportado: "Problema con impresora" });
solicitudes.unshift({ id: 6, nombreEstudiante: "Kevin Lara", problemaReportado: "Urgente: equipo bloqueado" });

const primeraAtendida = solicitudes.shift();
if (primeraAtendida) {
    console.log("Atendiendo solicitud de:", primeraAtendida.nombreEstudiante);
}

const ultimaRetirada = solicitudes.pop();
if (ultimaRetirada) {
    console.log("Solicitud resuelta y retirada de:", ultimaRetirada.nombreEstudiante);
}

solicitudes.splice(1, 0, { id: 7, nombreEstudiante: "Andrea Solis", problemaReportado: "Prioritaria: examen en lab" });
solicitudes.splice(3, 1);

const seleccionProximas = solicitudes.slice(0, 2);

console.log("Proximas dos solicitudes:", seleccionProximas);
console.log("Fila completa:", solicitudes);

export {};
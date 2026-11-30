function generarSaludoUnivo(nombre: string): string {
    return `¡Hola, ${nombre}! Te damos una cordial bienvenida a la Universidad de Oriente (UNIVO).`;
}

// Guardar el retorno en variables y mostrarlo
const saludo1: string = generarSaludoUnivo("Josselyn Molina");
const saludo2: string = generarSaludoUnivo("Sofia Ramirez");

console.log(saludo1);
console.log(saludo2);
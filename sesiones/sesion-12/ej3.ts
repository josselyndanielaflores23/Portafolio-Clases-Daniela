function registrarTelefonos(nombre: string, ...telefonos: string[]): void {
    console.log(`\nEstudiante: ${nombre}`);

    if (telefonos.length === 0) {
        console.log("  - Sin numeros telefonicos registrados.");
        return;
    }

    telefonos.forEach((telefono, indice) => {
        console.log(`  ${indice + 1}. ${telefono}`);
    });
}

// Pruebas con uno, dos y tres numeros
registrarTelefonos("Daniela Flores", "7845-1290");
registrarTelefonos("Anderson Rivas", "7120-4481", "2661-9032");
registrarTelefonos("Sofia Ramirez", "7530-1122", "6014-8899", "2660-4510");
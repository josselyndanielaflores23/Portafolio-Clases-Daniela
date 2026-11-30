function registrarEstudiante(
    nombre: string,
    carrera: string = "Ingeniería en Desarrollo de Software"
): string {
    return `Registro completado -> Estudiante: ${nombre} | Carrera: ${carrera}`;
}

console.log(registrarEstudiante("Josselyn Molina"));

console.log(registrarEstudiante("Valeria Gómez", "Licenciatura en Administración de Empresas"));
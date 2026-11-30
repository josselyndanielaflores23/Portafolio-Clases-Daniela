function identidad<T>(valor: T): T {
    return valor;
}

const duiEstudiante = identidad("05829104-3");
const codigoCarnet = identidad(20260412);
const estaSolvente = identidad(true);

console.log(duiEstudiante);
console.log(codigoCarnet);
console.log(estaSolvente);
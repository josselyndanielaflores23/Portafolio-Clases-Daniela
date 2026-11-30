const asistenciaSemanal: boolean[] = [true, true, false, true, true];
console.log("Registro completo:", asistenciaSemanal);
console.log("Lunes:", asistenciaSemanal[0]);
console.log("Miercoles:", asistenciaSemanal[2]);
console.log("Viernes:", asistenciaSemanal[4]);
console.log("Cantidad de dias:", asistenciaSemanal.length);

const municipiosCorchetes: string[] = ["San Vicente", "Apastepeque", "Tecoluca"];
const municipiosGenerico: Array<string> = ["San Vicente", "Apastepeque", "Tecoluca"];

console.log("Segundo municipio (string[]):", municipiosCorchetes[1]);
console.log("Segundo municipio (Array<string>):", municipiosGenerico[1]);
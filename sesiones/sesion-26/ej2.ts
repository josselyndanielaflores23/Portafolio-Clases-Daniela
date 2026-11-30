const estudiantesGrupo: string[] = ["Daniela", "Anderson", "Sofía", "Carlos"];

for (let indice = 0; indice < estudiantesGrupo.length; indice++) {
  const numeroLista = indice + 1;
  console.log(`${numeroLista}. ${estudiantesGrupo[indice]}`);
}
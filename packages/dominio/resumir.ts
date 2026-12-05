import type { Heroe } from "./tipos";

export function resumirEquipo(equipo: Heroe[]) {
  // Suma el coste de cada héroe; empieza en 0.
  const coste = equipo.reduce((total, heroe) => total + heroe.coste, 0);

  // Suma las tres estadísticas de todos los héroes.
  const sumaEstadisticas = equipo.reduce(
    (total, heroe) =>
      total + heroe.fuerza + heroe.inteligencia + heroe.velocidad,
    0
  );

  // Divide entre las tres estadísticas y redondea una sola vez.
  const potencia = Math.round(sumaEstadisticas / 3);

  // Obtiene los roles y elimina los repetidos.
  const roles = [...new Set(equipo.map(heroe => heroe.rol))];

  return { coste, potencia, roles };
}
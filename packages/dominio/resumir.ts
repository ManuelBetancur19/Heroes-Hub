import type { Heroe } from "./tipos";
import { sumarCreditos } from "./reclutar";

export function resumirEquipo(equipo: Heroe[]) {
  // Extrae los costes y los pasa como argumentos a sumarCreditos.
  const coste = sumarCreditos(...equipo.map(heroe => heroe.coste));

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
import { useEffect, useState } from "react";
import { cargarJSON } from "../../../../packages/dominio/cargar";
import { CatalogoSchema } from "../../../../packages/dominio/esquemas";
import type { Heroe } from "../../../../packages/dominio/tipos";

export function useCatalogo(url: string) {
  const [heroes, setHeroes] = useState<Heroe[]>([]);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);
  const [intento, setIntento] = useState(0);

  // Vuelve a ejecutar el efecto cuando se solicita otro intento.
  const reintentar = () => setIntento(actual => actual + 1);

  useEffect(() => {
    const controller = new AbortController();

    setError("");
    setHeroes([]);
    setCargando(true);

    // Carga datos sin confiar en su tipo hasta validarlos con Zod.
    cargarJSON<unknown>(url, controller.signal)
      .then(datos => {
        const resultado = CatalogoSchema.safeParse(datos);

        // Si la respuesta no tiene la forma esperada, muestra el error.
        if (!resultado.success) {
          throw new Error("Catálogo inválido");
        }

        // Guarda los héroes únicamente después de validarlos.
        setHeroes(resultado.data.heroes);
      })
      .catch(error => {
        // No muestra errores causados por una petición cancelada.
        if (!controller.signal.aborted) {
          setError(String(error));
        }
      })
      .finally(() => {
        // Termina la carga si el componente todavía está activo.
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      });

    // Cancela la petición al desmontar el componente o cambiar la URL.
    return () => controller.abort();
  }, [url, intento]);

  return { heroes, error, cargando, reintentar };
}
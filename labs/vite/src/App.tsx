import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import type { EstadoCarga } from "../../../packages/dominio/estado";
import { CatalogoSchema } from "../../../packages/dominio/esquemas";
import { TarjetaHeroe } from "./components/tarjetaHero/TarjetaHero";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { reclutar } from "../../../packages/dominio/reclutar";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";

export function App() {
  // Guarda si los héroes están cargando, listos o hubo un error.
  const [estado, setEstado] = useState<EstadoCarga<Heroe[]>>({
    estado: "cargando",
  });

  // Permite volver a cargar el catálogo cuando se pulsa "Reintentar".
  const [intento, setIntento] = useState(0);

  // Guarda al héroe elegido en una tarjeta.
  const [heroeSeleccionado, setHeroeSeleccionado] = useState<Heroe | null>(
    null
  );

  // Guarda el texto escrito en el campo de búsqueda.
  const [busqueda, setBusqueda] = useState("");

  // Guarda los héroes reclutados.
  const [equipo, setEquipo] = useState<Heroe[]>([]);

  // Prepara la etiqueta de ejemplo, incluida la comprobación de presupuesto 0.
  const etiqueta = etiquetaMision({
    nombre: "Apagón en el puerto",
    presupuesto: 0,
  });

  // Carga el catálogo cuando se abre la app o se solicita un reintento.
  useEffect(() => {
    const controller = new AbortController();
    setEstado({ estado: "cargando" });

    // Trae los datos de la API
    fetch(
      (import.meta.env.VITE_API_URL ||
        "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") +
      "/catalogo",
      { signal: controller.signal }
    )
      .then(async response => {
        if (!response.ok) {
          throw new Error("No pudimos cargar los héroes");
        }

        // La respuesta externa no se considera válida hasta comprobarla.
        const datos: unknown = await response.json();
        const resultado = CatalogoSchema.safeParse(datos);

        // Si Zod encuentra datos incorrectos, envía el detalle al catch.
        if (!resultado.success) {
          const detalle = resultado.error.issues
            .map(issue => `${issue.path.join(".")}: ${issue.message}`)
            .join("; ");

          throw new Error(`Catálogo inválido: ${detalle}`);
        }

        // Guarda los héroes solo después de que Zod los valide.
        setEstado({ estado: "listo", datos: resultado.data.heroes });
      })
      .catch(error => {
        // Ignora el error si la petición se canceló al desmontar el componente.
        if (!controller.signal.aborted) {
          setEstado({ estado: "error", mensaje: String(error) });
        }
      });

    // Cancela la petición anterior si el efecto vuelve a ejecutarse.
    return () => controller.abort();
  }, [intento]);

  // Filtra los héroes listos usando el texto de búsqueda.
  const visibles =
    estado.estado === "listo"
      ? filtrarHeroes(estado.datos, busqueda)
      : [];

  // Resume el equipo reclutado; también funciona cuando está vacío.
  const resumen = resumirEquipo(equipo);

  // Intenta agregar el héroe al equipo y registra cuál se pulsó.
  const onReclutar = (heroe: Heroe) => {
    setEquipo(actual => reclutar(actual, heroe));
    setHeroeSeleccionado(heroe);
  };

  return (
    <main>
      <header>
        <p>RETO 04 / MI LABORATORIO</p>
        <h1>NEXO</h1>
        <p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p>
        {/* Muestra cuántos héroes hay en el equipo. */}
        <p>Equipo: {equipo.length}/4 héroes</p>
        {/* Muestra el nombre y el presupuesto de la misión. */}
        <p>{etiqueta.nombre} · {etiqueta.presupuesto} créditos</p>
      </header>

      {/* Muestra el coste, la potencia y los roles del equipo reclutado */}
      {resumen && (
        <section>
          <p>Coste: {resumen.coste}</p>
          <p>Potencia: {resumen.potencia}</p>
          <p>Roles: {resumen.roles.join(", ")}</p>
        </section>
      )}

      {/* Muestra el nombre del héroe reclutado o "Ninguno". */}
      <p>Héroe seleccionado: {heroeSeleccionado?.nombre ?? "Ninguno"}</p>

      {/* Campo para buscar héroes por nombre. */}
      <input
        type="search"
        value={busqueda}
        onChange={evento => setBusqueda(evento.target.value)}
        placeholder="Buscar héroe"
      />

      {estado.estado === "cargando" ? (
        <p role="status">Buscando héroes…</p>
      ) : estado.estado === "error" ? (
        <div role="alert">
          <p>{estado.mensaje}</p>
          <button onClick={() => setIntento(n => n + 1)}>Reintentar</button>
        </div>
      ) : (
        <>
          {/* El contador refleja cuántos héroes coinciden con la búsqueda. */}
          <h2>{visibles.length} héroes encontrados</h2>

          <div className="catalogo">
            {/* Crea una tarjeta por cada héroe que pasó el filtro. */}
            {visibles.map(heroe => (
              <TarjetaHeroe
                key={heroe.id}
                heroe={heroe}
                onReclutar={onReclutar}
              />
            ))}
          </div>
        </>
      )}
    </main>
  );
}
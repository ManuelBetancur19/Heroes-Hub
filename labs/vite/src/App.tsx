import { useReducer, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { TarjetaHeroe } from "./components/tarjetaHero/TarjetaHero";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { reclutar } from "../../../packages/dominio/reclutar";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";
import { useCatalogo } from "./hooks/useCatalogo";

// Describe la acción que puede cambiar el equipo.
type EquipoAction = {
  type: "reclutar";
  heroe: Heroe;
};

// Decide cómo cambia el equipo según la acción recibida.
function equipoReducer(equipo: Heroe[], accion: EquipoAction): Heroe[] {
  // Aplica las reglas de duplicados y máximo de integrantes.
  return reclutar(equipo, accion.heroe);
}

// Guarda la base común; cada recurso tendrá su propia ruta.
const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1";

export function App() {
  // Guarda al héroe elegido en una tarjeta.
  const [heroeSeleccionado, setHeroeSeleccionado] = useState<Heroe | null>(
    null
  );

  // Guarda el texto escrito en el campo de búsqueda.
  const [busqueda, setBusqueda] = useState("");

  // Guarda el equipo y permite cambiarlo mediante acciones del reducer.
  const [equipo, dispatchEquipo] = useReducer(equipoReducer, [] as Heroe[]);

  // El hook carga el recurso del catálogo y ofrece reintento.
  const {
    heroes,
    error,
    cargando,
    reintentar,
  } = useCatalogo(`${API_BASE_URL}/catalogo`);

  // Prepara una etiqueta de misión de ejemplo.
  const etiqueta = etiquetaMision({
    nombre: "Apagón en el puerto",
    presupuesto: 0,
  });

  // Filtra los héroes cargados según el texto de búsqueda.
  const visibles = filtrarHeroes(heroes, busqueda);

  // Resume el equipo reclutado; también funciona si está vacío.
  const resumen = resumirEquipo(equipo);

  // Intenta reclutar al héroe y recuerda cuál se pulsó.
  const onReclutar = (heroe: Heroe) => {
    dispatchEquipo({ type: "reclutar", heroe });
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
        <p>
          {etiqueta.nombre} · {etiqueta.presupuesto} créditos
        </p>
      </header>

      {/* Muestra el resumen del equipo reclutado. */}
      <section>
        <p>Coste: {resumen.coste}</p>
        <p>Potencia: {resumen.potencia}</p>
        <p>Roles: {resumen.roles.join(", ")}</p>
      </section>

      {/* Muestra el héroe elegido o "Ninguno" si aún no se pulsa una tarjeta. */}
      <p>Héroe seleccionado: {heroeSeleccionado?.nombre ?? "Ninguno"}</p>

      {/* Campo para buscar héroes por nombre. */}
      <input
        type="search"
        value={busqueda}
        onChange={evento => setBusqueda(evento.target.value)}
        placeholder="Buscar héroe"
      />

      {cargando ? (
        <p role="status">Buscando héroes…</p>
      ) : error ? (
        <div role="alert">
          <p>{error}</p>
          <button onClick={reintentar}>Reintentar</button>
        </div>
      ) : (
        <>
          {/* Cuenta los héroes que coinciden con la búsqueda. */}
          <h2>{visibles.length} héroes encontrados</h2>

          <div className="catalogo">
            {/* Crea una tarjeta por cada héroe filtrado. */}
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

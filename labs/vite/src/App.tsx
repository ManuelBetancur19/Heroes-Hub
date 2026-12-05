import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import type { EstadoCarga } from "../../../packages/dominio/estado";
import { CatalogoSchema } from "../../../packages/dominio/esquemas";
import { TarjetaHeroe } from "./components/tarjetaHero/TarjetaHero";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";

export function App() {

  const [estado, setEstado] = useState<EstadoCarga<Heroe[]>>({ estado: "cargando", });
  const [intento, setIntento] = useState(0);
  const [heroeSeleccionado, setHeroeSeleccionado] = useState<Heroe | null>(null);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {

    const controller = new AbortController();
    setEstado({ estado: "cargando" });

    fetch((import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") + "/catalogo", { signal: controller.signal })
      .then(async response => {
        if (!response.ok) {
          throw new Error("No pudimos cargar los héroes");
        }

        const datos: unknown = await response.json();
        const resultado = CatalogoSchema.safeParse(datos);

        if (!resultado.success) {
          const detalle = resultado.error.issues
            .map(issue => `${issue.path.join(".")}: ${issue.message}`)
            .join("; ");

          throw new Error(`Catálogo inválido: ${detalle}`);
        }

        setEstado({ estado: "listo", datos: resultado.data.heroes });
      })
      .catch(error => { if (!controller.signal.aborted) { setEstado({ estado: "error", mensaje: String(error) }); } });
    return () => controller.abort();

  }, [intento]);

  const visibles = estado.estado === "listo" ? filtrarHeroes(estado.datos, busqueda) : [];

  return <main>

    <header>
      <p>RETO 04 / MI LABORATORIO</p>
      <h1>NEXO</h1>
      <p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p>
    </header>

    <p>
      Héroe seleccionado: {heroeSeleccionado?.nombre ?? "Ninguno"}
    </p>

    <input
      type="search"
      value={busqueda}
      onChange={evento => setBusqueda(evento.target.value)}
      placeholder="Buscar héroe"
    />

    {estado.estado === "cargando" ? <p role="status">Buscando héroes…</p> : estado.estado === "error" ? <div role="alert"><p>{estado.mensaje}</p><button onClick={() => setIntento(n => n + 1)}>Reintentar</button></div> : <>
      <h2>{visibles.length} héroes encontrados</h2>

      <div className="catalogo">
        {visibles.map(heroe => (
          <TarjetaHeroe
            key={heroe.id}
            heroe={heroe}
            onReclutar={heroeElegido => setHeroeSeleccionado(heroeElegido)}
          />
        ))}

      </div>

    </>}
  </main>;
}

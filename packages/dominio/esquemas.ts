import { z } from "zod";

// Describe y valida los campos que debe tener cada héroe.
export const HeroeSchema = z.object({
  id: z.number(),
  nombre: z.string(),
  rol: z.string(),
  coste: z.number(),
  fuerza: z.number(),
  inteligencia: z.number(),
  velocidad: z.number(),

  // El retrato es opcional, pero si existe debe tener estos datos.
  arte: z
    .object({
      retrato: z.string(),
      columna: z.number(),
      fila: z.number(),
      columnas: z.number(),
      filas: z.number(),
    })
    .optional(),
});

// Valida que el catálogo sea un objeto con una lista de héroes válidos.
export const CatalogoSchema = z.object({
  heroes: z.array(HeroeSchema),
});
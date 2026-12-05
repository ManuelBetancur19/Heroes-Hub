// Datos y estadísticas de un héroe del catálogo.
export type Heroe = {
  id: number;
  nombre: string;
  rol: string;
  coste: number;
  fuerza: number;
  inteligencia: number;
  velocidad: number;

  // Información opcional para mostrar su retrato desde una hoja de sprites.
  arte?: {
    retrato: string;
    columna: number;
    fila: number;
    columnas: number;
    filas: number;
  };
};

// Datos necesarios para describir una misión.
export type Mision = {
  id: number;
  nombre: string;
  presupuesto: number;
  objetivo: number;
  rolesRequeridos: string[];
};
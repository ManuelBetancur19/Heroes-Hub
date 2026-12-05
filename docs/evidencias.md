# Evidencias de NEXO

Cada tema necesita implementación y prueba. Este archivo no es una calificación.

## Módulo 3 · Gestores de paquetes

Archivo y símbolo: `package.json`: dependencias (`react`, `react-dom`), dependencias de desarrollo (`vite`, `typescript`) y scripts como `dev`, `build` y `typecheck`. `package-lock.json`: registro de las versiones instaladas.
Prueba o captura: `npm run dev` terminó correctamente
Qué aprendí: Aprendí que npm instala y administra los paquetes del proyecto. `package.json` registra las dependencias y los comandos disponibles, mientras que `package-lock.json` guarda las versiones instaladas.
Pendiente: Ninguno

## Módulo 4 · Primer proyecto React y Vite

Archivo y símbolo: `labs/vite/src/main.tsx` (`createRoot`), `labs/vite/src/App.tsx` (`App`) y `labs/vite/src/components/tarjetaHero/TarjetaHero.tsx` (`TarjetaHeroe`).
Prueba o captura: Con `npm run dev` vi el catálogo y comprobé que la búsqueda cambia los héroes mostrados. `npm run build` terminó correctamente.
Qué aprendí: Aprendí a dividir la interfaz en componentes React, pasarles datos y callbacks mediante props, y usar Vite para desarrollo y compilación.
Pendiente: Ninguno

## Módulo 3 · TypeScript profundizado

Archivo y símbolo: `tsconfig.json` (`strict`); `packages/dominio/estado.ts` (`EstadoCarga<T>` y `esObjeto`); `packages/dominio/esquemas.ts` (`HeroeSchema` y `CatalogoSchema`); `labs/vite/src/App.tsx`.
Prueba o captura: `npm run dev` pasó en una comprobación anterior. Zod rechazó el coste `"120"` y reportó la ruta `heroes.0.coste`.
Qué aprendí: En este módulo implementé Zod para validar en ejecución los datos externos antes de guardarlos. También aprendí a usar genéricos y estados discriminados para representar la carga.
Pendiente: Ninguno

## Módulo 3 · Funciones flecha y anónimas

Archivo y símbolo: `packages/dominio/filtrar.ts` (`filtrarHeroes`); `labs/vite/src/App.tsx` (`onChange` del campo de búsqueda); `labs/vite/src/components/tarjetaHero/TarjetaHero.tsx` (`onClick` de Reclutar).
Prueba o captura: Con `npm run dev`, busqué un héroe y el catálogo mostró los resultados coincidentes.![alt text](buscar_héroe.png)
Qué aprendí: Aprendí a usar funciones flecha como callbacks de `filter` y como manejadores de eventos. También vi que un cierre léxico conserva valores como el texto normalizado o el héroe de una tarjeta.
Pendiente: Ninguno

## Módulo 3 · Recorrer arrays y objetos

Archivo y símbolo: `packages/dominio/resumir.ts` (`resumirEquipo`); `labs/vite/src/App.tsx` (importa la función y muestra el resumen).
Prueba o captura: ![alt text](resumen_estadisticas.png)
Qué aprendí: Aprendí a usar `reduce` para sumar costes y estadísticas, `map` para obtener los roles y `Set` para eliminar roles repetidos.
Pendiente: Ninguno

## Módulo 3 · Spread y rest

Archivo y símbolo: `packages/dominio/reclutar.ts` (`reclutar` y `sumarCreditos`); `packages/dominio/resumir.ts` (usa `sumarCreditos` para calcular el coste); `labs/vite/src/App.tsx` (estado `equipo`, callback `onReclutar` y contador).
Prueba o captura: ![alt text](reclutar_equipo.png)
Qué aprendí: Aprendí a usar spread para crear un equipo nuevo sin modificar el arreglo original y rest para reunir varios costes y sumarlos.
Pendiente: Ninguno

## Módulo 3 · JavaScript moderno

Archivo y símbolo:packages/dominio/etiqueta.ts` (`etiquetaMision`); `labs/vite/src/App.tsx` (importa la función y muestra la etiqueta en el encabezado).
Prueba o captura: Pendiente de registrar los resultados de las pruebas: sin misión devuelve “Sin misión” y `100`; conserva un presupuesto `0` y un nombre vacío.
Qué aprendí: Aprendí a desestructurar datos, usar `??` para valores por defecto que conservan `0` y `""`.
Pendiente: Implementar el import dinámico que carga el detalle al abrir una misión
## Módulo 3 · Funciones síncronas y asíncronas

Archivo y símbolo: `packages/dominio/cargar.ts` (`cargarJSON<T>`); `labs/vite/src/App.tsx` (usa la función para cargar el catálogo, pasa la señal de cancelación y permite reintentar).
Prueba o captura: Las pruebas del editor pasaron: una respuesta `200` devuelve su JSON, una `404` produce un error y la señal de cancelación se pasa a `fetch`. ![alt text](cargas.png)
Qué aprendí: Aprendí a cargar datos con `fetch` y `await`, manejar errores HTTP y pasar un `AbortSignal` para cancelar una petición. El genérico describe el tipo esperado, pero no valida el JSON en ejecución.
Pendiente: usar `Promise.all` cuando carguemos dos recursos independientes en paralelo.

## Módulo 4 · Hooks desde cero

Archivo y símbolo: `labs/vite/src/hooks/useCatalogo.ts` (`useCatalogo`); `labs/vite/src/App.tsx` (`equipoReducer` y `useReducer`).
Prueba o captura: El hook pasa un `AbortSignal` a `cargarJSON` y aborta la petición en la limpieza del efecto. Las pruebas previas de `cargarJSON` comprobaron respuestas `200`, `404` y el envío de la señal.
Qué aprendí: Aprendí a encapsular la carga en un hook propio, limpiar efectos con `AbortController` y gestionar el equipo con `useReducer`.
Pendiente: Aprendí a encapsular la carga en un hook propio, limpiar efectos con `AbortController` y gestionar el equipo con `useReducer`.

## Módulo 5 · Gestión de estado global

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · Formatos de intercambio

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Componentes UI modernos

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Tooling y flujo de desarrollo

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Testing frontend

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Meta-frameworks

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Arquitecturas de rendering

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · Servicios web

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · REST API

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · Autenticación y autorización

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · Formularios complejos

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · APIs type-safe

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · GraphQL

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Reactividad y signals

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · WebAssembly

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · Performance web

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · Desarrollo asistido por IA

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · CI/CD y DevOps

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · Despliegue en producción

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · Profesionalización frontend

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

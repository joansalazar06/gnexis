# Gnexis — Gym App (MVP de entrenamiento personal)

App de entrenamiento personal: rutinas, registro de sesiones y seguimiento de
progreso.

## Verificar antes de actuar

Antes de editar código o ejecutar cualquier acción, verifica el estado real
del código — no asumas por lo que dice este documento ni por memoria de
conversaciones previas. Lee el archivo, greppea el símbolo/función, confirma
que la carpeta o el archivo de configuración exista. Este documento describe
la arquitectura objetivo; el código puede estar por detrás de él (ver
"Estado actual de la persistencia" abajo) o haber cambiado desde la última
vez que se editó esta sección.

## Antes de implementar arquitectura

Antes de implementar cualquier decisión de arquitectura (nueva estructura de
carpetas, nuevo servicio, nuevo patrón, elegir una librería, diseño de un
esquema de datos, pipeline de CI/CD, etc.), preguntar primero al usuario el
porqué/cómo y confirmar el diseño — no implementar directo aunque parezca
obvio. Esto no aplica a cambios chicos dentro de un patrón ya aprobado (un
componente nuevo siguiendo la estructura de features existente, por ejemplo).

## Antes de terminar una tarea o hacer commit

Correr la suite de tests completa (`npm test`, o los scripts específicos por
área) y confirmar que pasa antes de dar una tarea por terminada o de hacer
commit. No marcar trabajo como listo con tests rotos o sin correr.

Esto además está reforzado con un hook de pre-commit (Husky, en
`.husky/pre-commit`): corre `lint` + `build` (frontend y functions) + las
tres suites de test antes de dejar completar cualquier `git commit`. No usar
`git commit --no-verify` para saltárselo salvo que el usuario lo pida
explícitamente.

## Idioma de la documentación

Todo texto en prosa del proyecto va en español: este archivo, las reglas de
los agentes en `.claude/agents/`, comentarios dentro del código, READMEs.
Nada de inglés salvo términos técnicos sin traducción natural de uso común
— nombres de frameworks/herramientas, comandos, nombres de campos o tipos
del código, palabras como "commit", "build", "deploy", "callable". Los
identificadores del código (variables, funciones, tipos) siguen en inglés
por convención de la industria; lo que va en español es la prosa que los
rodea (comentarios, descripciones, este documento).

## Stack

- **Frontend**: React + Vite + TypeScript, React Router, Tailwind CSS v4, Recharts.
- **Backend**: Firebase Cloud Functions (Node.js + TypeScript), en `functions/`.
- **Base de datos**: Cloud Firestore, con Firebase Auth para autenticación y
  scoping de datos por usuario (`uid`).
- **Cloud**: Firebase (Hosting, Auth, Functions, Firestore) sobre Google Cloud.

**Estado actual de la persistencia:** el frontend (`src/`) todavía solo usa
`localStorage` (`shared/lib/storage.ts` + `features/*/*Storage.ts`) — no
llama a Firebase. En paralelo existe un backend mínimo en `functions/`
(callables `createRoutine`, `deleteRoutine`, `logSession`, `recordMetric`,
con validación server-side) más `firestore.rules` (los documentos viven en
`users/{uid}/{routines,sessions,metrics}/{id}`; el cliente solo puede leer
los suyos, toda escritura pasa por las Cloud Functions vía Admin SDK). Todo
esto corre hoy solo contra los emuladores locales (`demo-gnexis`, sin cuenta
real de Firebase ni deploy) — conectar el frontend a este backend es trabajo
pendiente.

## Testing

Tres suites, cada una con su propio script:

- `npm run test:frontend` — Vitest + React Testing Library (entorno jsdom),
  tests colocados junto al código (`features/<feature>/<Nombre>.test.tsx`,
  `features/<feature>/<nombre>Storage.test.ts`).
- `npm run test:rules` — reglas de `firestore.rules` con
  `@firebase/rules-unit-testing`, en `tests/firestore/`. Corre dentro de
  `firebase emulators:exec` (emulador de Firestore).
- `npm run test:backend` — Cloud Functions en `tests/backend/`, llamando a
  los callables con el SDK cliente de Firebase contra los emuladores de
  Functions + Auth + Firestore.
- `npm test` corre las tres en orden.

Los emuladores de Firestore/Auth necesitan Java. En esta máquina no hay Java
del sistema (no hay `sudo` sin contraseña) — se instaló un JDK portátil sin
privilegios en `~/.local/share/java/jdk-21.0.11+10`. Antes de correr
`test:rules`/`test:backend`/`test` en un shell nuevo:

```bash
export JAVA_HOME=~/.local/share/java/jdk-21.0.11+10
export PATH="$JAVA_HOME/bin:$PATH"
```

## CI/CD

`.github/workflows/ci.yml` corre lint + build + las tres suites de test en
cada pull request y en push a `main`. Es solo integración continua — no hace
deploy; eso se decidirá como paso aparte cuando el proyecto esté listo.

## Agentes por área

Este repo tiene subagentes especializados en `.claude/agents/`: `frontend`,
`backend`, `database`, `cloud`, `qa`, `documentation`. Cada uno tiene su propio
alcance y tecnología — usarlos para trabajo acotado a esa área en vez de un
agente genérico.

## Comandos

- `npm run dev` — servidor de desarrollo (puerto 5173)
- `npm run build` — typecheck (`tsc -b`) + build de producción
- `npm run lint` — oxlint
- `npm test` — las tres suites de testing (ver sección "Testing")

## Arquitectura: carpetas por feature

`src/` está organizado por dominio, no por tipo de archivo. Cada carpeta en
`src/features/<feature>/` es autocontenida: sus propios tipos, componentes y
lógica viven juntos ahí, en vez de repartidos en `types/`, `components/`,
`hooks/` compartidos. Esto mantiene cada cambio de feature acotado a una sola
carpeta.

```
src/
  app/                    # shell de la app: HomePage, layout (no es un feature de dominio)
  features/
    exercises/            # catálogo de ejercicios
    routines/              # CRUD de rutinas
    sessions/              # registro de entrenamientos (logger + historial)
    progress/               # gráficas y récords, agregando datos de sessions/exercises
    metrics/                # peso corporal y medidas
  shared/
    lib/storage.ts         # wrapper tipado sobre localStorage + export/import JSON (genérico, sin lógica de dominio)
    components/             # UI realmente reutilizable entre features (vacío por ahora)
```

Convenciones:
- Cada página vive en `features/<feature>/<Nombre>Page.tsx`, con el nombre del
  componente igual al del archivo.
- Los tipos de un feature van en `features/<feature>/types.ts`. Si un feature
  necesita un tipo de otro (p.ej. `progress` lee `WorkoutSession` de
  `sessions`), se importa directamente — no se crea un `types/` global.
- `shared/` es solo para código sin conocimiento de dominio (storage genérico,
  componentes puramente visuales). Si algo referencia `Exercise`, `Routine`,
  etc., no pertenece a `shared/`.
- No crear abstracciones (hooks genéricos, contexts, capas de servicio) antes
  de que exista una segunda necesidad concreta.

## Modelo de datos

- **Exercise** (`features/exercises/types.ts`): `{ id, name, muscleGroup, equipment, instructions? }`
- **Routine** (`features/routines/types.ts`): `{ id, name, exercises: [{ exerciseId, targetSets, targetReps, targetWeight? }] }`
- **WorkoutSession** (`features/sessions/types.ts`): `{ id, date, routineId?, entries: [{ exerciseId, sets: [{ reps, weight, rpe? }] }] }`
- **BodyMetric** (`features/metrics/types.ts`): `{ id, date, weight, measurements? }`

## Persistencia

`shared/lib/storage.ts` expone `load`/`save` genéricos sobre `localStorage`
(prefijo de key `gnexis:`) y `exportBackup`/`importBackup` para respaldo
manual en JSON. Es la única persistencia que usa hoy el frontend (ver
"Estado actual de la persistencia" en Stack).

## Unidades

El peso se almacena siempre en kg (unidad canónica) en `Routine`,
`WorkoutSession` y `BodyMetric`. La preferencia de unidad de visualización
(kg/lb) vive en `features/settings/useWeightUnit.ts` y la conversión se hace
solo en la capa de UI con `shared/lib/units.ts` (`kgToUnit`/`unitToKg`) — nunca
se persiste un valor ya convertido.

# Changelog — Strength Forge: Gym Tracker

Registro cronológico de avances y cambios realizados en cada actualización del repositorio.

## [v0.2.0] — 2026-12-29 · Prototipo visual completo del Frontend
### Novedades respecto a `v0.1.0`
* **Diseño Command Center *Full-Width* (`src/components/layout/AppLayout.tsx`):** Barra lateral fija en PC, cabecera compacta y navegación inferior en móvil, aprovechando todo el ancho de pantalla.
* **Identidad visual *Forge Ember*:** Nuevo logo SVG monograma **SF** (`src/components/ui/ForgeLogo.tsx`), paleta naranja forja / oscuro-claro y soporte **Modo Claro / Oscuro** + selector bilingüe **`ES | EN`** (`src/utils/i18n.ts`).
* **Tipos y datos semilla:** Contratos TypeScript (`src/types/gym.ts`) alineados con el modelo E-R Chen y datos de demostración (`src/utils/mockData.ts`).
* **Estado global (`src/context/GymContext.tsx`):** Context API + custom hook `useGym` con persistencia de preferencias visuales (`sf_theme`, `sf_lang`).
* **Páginas implementadas y enrutadas (`src/App.tsx`):**
  * `DashboardPage`: KPIs (Nivel/XP, racha, volumen mensual, PRs), rutina de hoy interactiva (+150 XP) y Top 3 del ranking.
  * `PlannerPage`: Planificador semanal por días con formulario controlado y validación para añadir/eliminar ejercicios.
  * `GamificationPage`: Divisiones por ejercicio (*Bronze* → *Diamond*) con barra de progreso e insignias desbloqueables.
  * `LeaderboardPage`: Ranking dinámico filtrable por volumen, racha o Press de Banca (`useMemo`).
  * `NotFoundPage`: Página 404.
* **Documentación añadida/actualizada:** `docs/design.md` (modelo E-R Chen), `docs/architecture-guide.md`, `docs/components.md`, `docs/hooks.md`, `docs/trello-board.md`, `docs/CHANGELOG.md` y `README.md`.

## [v0.1.0] — Setup inicial y planificación
* Inicialización de repositorio GitHub, Vite + React + TypeScript + Tailwind CSS v4 + React Router.
* Creación de estructura base `src/` y `server/`.
* Documentación inicial: `docs/idea.md`, `docs/agile.md`, `docs/project-management.md` y tablero de Trello.

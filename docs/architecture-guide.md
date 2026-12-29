# Guía de Archivos y Arquitectura — StrengthForge

Este documento explica la responsabilidad de cada archivo creado en el frontend (`src/`) para mantener el proyecto organizado y fácil de escalar.

## `src/types/gym.ts`
* **Qué hace:** Define los contratos de datos con TypeScript (`User`, `Routine`, `RoutineExercise`, `PersonalRecord`, `Badge`, `LeaderboardEntry`, `Division`, `MuscleGroup`, `Language`, `Theme`).
* **Por qué existe:** Evita errores de tipado en tiempo de desarrollo y asegura que todas las páginas hablen exactamente el mismo "idioma" de datos.

## `src/utils/i18n.ts`
* **Qué hace:** Diccionario bilingüe **ES | EN** con todas las claves de texto de la interfaz.
* **Por qué existe:** Permite traducir toda la aplicación al instante sin repetir texto fijo ni instalar librerías pesadas.

## `src/utils/mockData.ts`
* **Qué hace:** Datos semilla realistas (usuario `AntonicoG`, rutinas semanales, récords personales, insignias y ranking).
* **Por qué existe:** Permite probar y presentar el frontend completo antes de conectar la API REST de Node.js/Express.

## `src/context/GymContext.tsx`
* **Qué hace:** Estado global mediante React Context API + `Provider` y custom hook `useGym()`.
* **Qué gestiona:** Usuario, XP, nivel, racha, rutinas, insignias, récords, leaderboard, **modo claro/oscuro** y **idioma ES | EN**.
* **Persistencia local:** Solo guarda en `localStorage` las preferencias visuales (`sf_theme` y `sf_lang`).

## `src/components/ui/`
* **`ForgeLogo.tsx`:** Logo vectorial en SVG inline basado en el monograma **SF** (yunque + barra de pesas) en paleta *Forge Ember*.
* **`RankBadge.tsx`:** Etiqueta reutilizable de color para las divisiones (`Bronze`, `Silver`, `Gold`, `Platinum`, `Diamond`).

## `src/components/layout/AppLayout.tsx`
* **Qué hace:** Marco persistente de la aplicación con diseño *Command Center* (`full-width` en PC).
* **Responsive:** Sidebar fija en escritorio con barra de XP, tema e idioma; header compacto + barra de navegación inferior en móvil/tablet.

## `src/pages/`
* **`DashboardPage.tsx` (`/`):** Vista principal con KPIs (Nivel/XP, Racha, Volumen mensual, PRs), rutina del día interactiva (+150 XP al completar) y Top 3 del ranking.
* **`PlannerPage.tsx` (`/planner`):** Planificador semanal por días con formulario controlado y validación básica para añadir o eliminar ejercicios.
* **`GamificationPage.tsx` (`/gamification`):** Vista RPG con divisiones por ejercicio (progreso hacia el siguiente rango en kg) y cuadrícula de insignias desbloqueadas/bloqueadas.
* **`LeaderboardPage.tsx` (`/leaderboard`):** Tabla de clasificación responsive filtrable por volumen mensual, racha activa o Press de Banca (optimizada con `useMemo`).
* **`NotFoundPage.tsx` (`*`):** Página 404 con enlace de retorno al Dashboard.

## `src/App.tsx` y `src/main.tsx`
* **`main.tsx`:** Punto de entrada que monta React, envuelve la app en `BrowserRouter` y `GymProvider`, e importa Tailwind (`index.css`).
* **`App.tsx`:** Definición de rutas con React Router v7 usando `AppLayout` como ruta contenedor.

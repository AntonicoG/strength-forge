# Documentación de Hooks — StrengthForge

Resumen de los hooks de React (nativos y personalizados) utilizados en el frontend para gestionar estado, efectos secundarios y optimización de renders.

## Hooks nativos de React

### `useState`
* **Dónde se usa:** `GymContext.tsx`, `PlannerPage.tsx`, `LeaderboardPage.tsx`.
* **Para qué:** Gestionar el estado del usuario, rutinas, tema, idioma, día seleccionado en el planificador, campos del formulario controlado (`name`, `muscleGroup`, `sets`, `reps`, `weight`), mensajes de error/éxito y el filtro activo del Leaderboard.

### `useEffect`
* **Dónde se usa:** `GymContext.tsx`.
* **Para qué:** Sincronizar la clase `.dark` en `document.documentElement` cuando cambia el tema, y persistir las preferencias visuales (`sf_theme` y `sf_lang`) en `localStorage`.

### `useMemo`
* **Dónde se usa:** `DashboardPage.tsx`, `LeaderboardPage.tsx`.
* **Para qué:** Evitar recalcular en cada render valores derivados como la rutina del día, el volumen mensual, el Top 3 del ranking y la ordenación dinámica de la tabla de clasificación según el filtro elegido.

### `useCallback`
* **Dónde se usa:** `GymContext.tsx`.
* **Para qué:** Mantener referencias estables en las funciones compartidas (`toggleTheme`, `toggleLanguage`, `t`, `completeRoutine`, `addExercise`, `deleteExercise`) y evitar renders innecesarios en los componentes consumidores.

## Custom Hooks

### `useGym`
* **Archivo:** `src/context/GymContext.tsx`
* **Qué hace:** Envuelve `useContext(GymContext)` y lanza un error descriptivo si se intenta consumir fuera de `<GymProvider>`.
* **Qué devuelve:** Estado global (`user`, `routines`, `personalRecords`, `badges`, `leaderboard`, `theme`, `language`) y acciones (`toggleTheme`, `toggleLanguage`, `t`, `completeRoutine`, `addExercise`, `deleteExercise`).

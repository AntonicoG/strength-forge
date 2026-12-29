# Documentación de Componentes — StrengthForge

Todos los componentes están desarrollados en React con TypeScript (`props` tipadas) y estilizados con Tailwind CSS v4 (paleta *Forge Ember* con soporte `dark:` y `full-width`).

## Componentes de Layout (`src/components/layout/`)

### `AppLayout`
* **Archivo:** `src/components/layout/AppLayout.tsx`
* **Props:** No recibe props (consume `useGym()` directamente).
* **Función:** Marco persistente de la aplicación con diseño *Command Center*.
  * En escritorio (`lg:`): barra lateral fija a la izquierda con logo, navegación, tarjeta compacta de perfil/XP/racha y botones de **Tema (Claro/Oscuro)** e **Idioma (`ES | EN`)**.
  * En móvil/tablet: cabecera superior compacta y barra de navegación inferior fija.
  * Renderiza la página activa dentro de `<Outlet />` aprovechando el 100% del ancho disponible.

## Componentes Reutilizables (`src/components/ui/`)

### `ForgeLogo`
* **Archivo:** `src/components/ui/ForgeLogo.tsx`
* **Props:**
  * `compact?: boolean` — Si es `true`, oculta el texto *StrengthForge / Gym Tracker* y muestra únicamente el isotipo SVG.
* **Función:** Logo vectorial inline basado en el monograma **SF** (yunque + barra de pesas) en naranja forja y gris metálico.

### `RankBadge`
* **Archivo:** `src/components/ui/RankBadge.tsx`
* **Props:**
  * `division: Division` (`'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond'`).
* **Función:** Muestra la insignia de rango con el color correspondiente en modo claro y oscuro. Se reutiliza en `DashboardPage`, `GamificationPage` y `LeaderboardPage`.

## Páginas (`src/pages/`)

| Componente | Ruta | Función principal |
| :--- | :--- | :--- |
| `DashboardPage` | `/` | KPIs (Nivel/XP, Racha, Volumen mensual, PRs), rutina de hoy interactiva (+150 XP) y Top 3 del ranking. |
| `PlannerPage` | `/planner` | Selector semanal por días y formulario controlado con validación para añadir/eliminar ejercicios. |
| `GamificationPage` | `/gamification` | Divisiones por ejercicio con barra de progreso hacia el siguiente rango y cuadrícula de insignias. |
| `LeaderboardPage` | `/leaderboard` | Tabla de clasificación filtrable por volumen mensual, racha activa o Press de Banca. |
| `NotFoundPage` | `*` | Pantalla 404 con enlace de retorno al Dashboard. |

# Diseño y Arquitectura — Strength Forge: Gym Tracker

## 1. Arquitectura de Componentes (Frontend)
La aplicación está construida con **React + TypeScript + Tailwind CSS** siguiendo una arquitectura modular por páginas, componentes reutilizables, hooks y contexto global:

* **Layout y Navegación (`src/components/layout/`):**
  * `AppLayout`: Contenedor principal con barra de navegación superior/lateral y `<Outlet />` de React Router.
  * `Navbar`: Enlaces a Dashboard, Rutinas, Gamificación y Leaderboard, más indicador rápido de Nivel/XP y racha actual.
* **Páginas (`src/pages/`):**
  * `DashboardPage`: Resumen diario (rutina de hoy, barra de progreso de XP, racha activa y Top 3 del ranking).
  * `PlannerPage`: Planificador semanal (Lunes–Domingo) y formulario controlado para añadir/editar ejercicios, series, repeticiones y peso (kg).
  * `GamificationPage`: Nivel global, divisiones por ejercicio (Bronce → Diamante) y cuadrícula de insignias desbloqueables.
  * `LeaderboardPage`: Tablas de clasificación filtrables por ejercicio, volumen mensual y racha.
  * `NotFoundPage`: Página 404 con enlace de retorno al Dashboard.

### Componentes Reutilizables (`src/components/ui/`)
* `XpProgressBar`: Barra de progreso animada con nivel actual, XP acumulada y XP restante.
* `RankBadge`: Insignia visual de división (Bronce, Plata, Oro, Platino, Diamante) con color e icono según el rango.
* `WorkoutCard`: Tarjeta de entrenamiento diario con estado completado/pendiente y botón de acción rápida.
* `ExerciseRow`: Fila reutilizable de ejercicio (nombre, series × repeticiones, peso en kg, indicador de *PR*).
* `NetworkStateBanner`: Componente genérico para gestionar los estados de red (`loading`, `error` con botón de reintento y `empty`).
* `Modal`: Contenedor reutilizable para confirmaciones o formularios rápidos.

---

## 2. Gestión del Estado de la Aplicación
* **Estado Global (`src/context/GymContext.tsx`):** Creado con `createContext` + `Provider` para compartir entre páginas el usuario actual, sus rutinas semanales, historial de marcas (*PR*), XP/nivel, insignias y racha activa, evitando *prop drilling*.
* **Estado Local (`useState`):** Para formularios controlados, filtros activos del Leaderboard, pestañas y modales abiertos.
* **Optimización y Efectos:**
  * `useEffect`: Carga inicial de datos desde la API (o datos semilla tipados en la fase de prototipo visual).
  * `useMemo`: Cálculo optimizado del volumen total levantado, ordenación/filtrado del Leaderboard y progreso de nivel.
  * `useCallback`: Manejadores estables para marcar entrenamientos como completados, añadir ejercicios o actualizar cargas.
* **Custom Hooks (`src/hooks/`):**
  * `useWorkoutStats`: Calcula métricas derivadas (volumen semanal, racha y porcentaje de progreso de XP).
  * `useApiRequest`: (Opcional/Bonus) Encapsula el ciclo `loading / data / error` para peticiones asíncronas.

---

## 3. Modelo Entidad-Relación (Notación Chen)

* **Entidades principales:**
  * **USUARIO:** `Código` (PK), `Nombre`, `Email`, `Nivel`, `XP`, `Racha_Act`.
  * **RUTINA:** `Código` (PK), `Día_Semana`, `Título`, `Completado`.
  * **EJERCICIO:** `Código` (PK), `Nombre_Ej`, `Grupo_Muscular`, `Categoría`.
  * **INSIGNIA:** `Código` (PK), `Nombre`, `Descripción`, `Xp_Premio`.

* **Relaciones y cardinalidades:**
  * **Planifica (1:N):** `USUARIO (1, n)` — `RUTINA (1, 1)`.
  * **Contiene (N:M):** `RUTINA (1, n)` — `EJERCICIO (1, n)` · Atributos: `Series_Obj`, `Reps_Obj`, `Peso_Obj`.
  * **Desbloquea (N:M):** `USUARIO (1, n)` — `INSIGNIA (1, n)` · Atributo: `Fecha_Logro`.
  * **Registra (N:M):** `USUARIO (1, n)` — `EJERCICIO (1, n)` · Atributos: `Código` (PK), `Fecha`, `Series_Hechas`, `Reps_Hechas`, `Peso_Kg`, `Volumen_Kg`, `Xp_Ganada`.
  * **Consigue_PR (N:M):** `USUARIO (1, n)` — `EJERCICIO (1, n)` · Atributos: `Peso_Máx`, `División`, `Fecha_PR`.

![Modelo Entidad-Relación StrengthForge](./er-strengthforge.png)


---

## 4. Persistencia: Servidor vs. Cliente
* **En el Servidor (API = única fuente de verdad):** Usuarios, rutinas semanales, ejercicios, registros de entrenamiento (`WorkoutLog`), récords personales (`PersonalRecord`), cálculo de XP/niveles/divisiones, insignias desbloqueadas y datos del Leaderboard.
* **Solo en el Cliente (`localStorage` / memoria React):** Preferencias puramente visuales de interfaz (tema claro/oscuro, último filtro seleccionado en el Leaderboard o día de la semana activo en el planificador). *No se duplica ni persiste en `localStorage` ningún dato de negocio que pertenezca al backend.*

---

## 5. Diseño de la API REST (`/api/v1`)

| Recurso | Verbo | Endpoint | Descripción | Códigos HTTP |
| :--- | :--- | :--- | :--- | :--- |
| **Perfil / Gamificación** | `GET` | `/api/v1/profile` | Devuelve usuario, XP, nivel, racha, divisiones e insignias. | `200`, `500` |
| **Rutinas** | `GET` | `/api/v1/routines` | Lista todas las rutinas semanales con sus ejercicios. | `200`, `500` |
| **Rutinas** | `POST` | `/api/v1/routines` | Crea una nueva rutina diaria o añade ejercicio. | `201`, `400`, `500` |
| **Rutinas** | `PATCH` | `/api/v1/routines/:id` | Actualiza ejercicios, series/reps/kg o marca como completada. | `200`, `400`, `404`, `500` |
| **Rutinas** | `DELETE` | `/api/v1/routines/:id` | Elimina una rutina o ejercicio planificado. | `204`, `404`, `500` |
| **Entrenamientos / PR** | `POST` | `/api/v1/logs` | Registra una marca (`weightKg`, `sets`, `reps`), recalcula XP, racha y si hay nuevo *PR* / división. | `201`, `400`, `500` |
| **Leaderboards** | `GET` | `/api/v1/leaderboard?filter=volume&exerciseId=...` | Devuelve el ranking ordenado por volumen mensual, racha o ejercicio específico. | `200`, `400`, `500` |

**Ejemplo de contrato JSON (`POST /api/v1/logs` → `201 Created`):**
```json
{
  "log": {
    "id": "log_102",
    "exerciseId": "ex_bench",
    "setsCompleted": 4,
    "repsCompleted": 8,
    "weightKg": 85,
    "volumeKg": 2720,
    "performedAt": "2026-12-29T11:30:00Z"
  },
  "gamification": {
    "xpEarned": 150,
    "isNewPR": true,
    "newDivision": "Gold",
    "currentXp": 1450,
    "level": 6,
    "unlockedBadges": ["club_80kg"]
  }
}
```

---

## 6. Diagrama de Flujo de Datos

```text
┌──────────────────────┐       ┌────────────────────────┐       ┌──────────────────────────────┐
│   Frontend (React)   │       │  Capa de Red (Cliente) │       │  Backend (Express en capas)  │
│                      │       │                        │       │                              │
│  Pages / Components  │──────▶│   src/api/client.ts    │──────▶│  routes/ (Endpoints REST)    │
│  GymContext & Hooks  │       │  (fetch + Tipos TS)    │       │     ▼                        │
│  (loading/data/error)│◀──────│                        │◀──────│  controllers/ (HTTP req/res) │
└──────────────────────┘  JSON └────────────────────────┘  HTTP │     ▼                        │
                                                                │  services/ (XP, PR, Ranking) │
                                                                │     ▼                        │
                                                                │  config/ / Datos / BD        │
                                                                └──────────────────────────────┘
```

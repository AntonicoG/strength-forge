# Tablero de Trello — Strength Forge: Gym Tracker

## Columnas del Tablero

Crea las siguientes 5 columnas en orden de izquierda a derecha:

1. **Backlog** (Ideas, mejoras futuras y tareas pendientes de priorizar)
2. **Todo** (Tareas listas para empezar en el sprint actual)
3. **In Progress** (Tareas en desarrollo activo)
4. **Review** (Tareas terminadas pendientes de pruebas, revisión o documentación)
5. **Done** (Tareas completadas y verificadas)

---

## Tarjetas y Subtareas Técnicas

### 1. \[Setup\] Configuración inicial y repositorio

*Columna inicial: `Todo`*

* \[ \] Crear repositorio en GitHub (`strength-forge`) y clonar en local.
* \[ \] Inicializar proyecto frontend con Vite + React + TypeScript.
* \[ \] Instalar y configurar Tailwind CSS.
* \[ \] Instalar React Router.
* \[ \] Crear estructura de carpetas en frontend (`src/components/`, `src/pages/`, `src/hooks/`, `src/types/`, `src/utils/`, `src/context/`, `src/api/`).
* \[ \] Crear estructura del backend en `server/src/` (`routes/`, `controllers/`, `services/`, `config/`).
* \[ \] Configurar Git, hacer el primer commit y añadir el enlace de Trello al `README.md`.
* \[ \] Documentar la metodología de trabajo en `docs/project-management.md`.

### 2. \[Arquitectura\] Diseño del sistema y contratos de datos

*Columna inicial: `Todo`*

* \[ \] Definir estructura de componentes principales y reutilizables.
* \[ \] Diseñar estrategia de estado global vs. estado local.
* \[ \] Definir recursos REST (`/api/v1/...`), verbos HTTP y contratos de respuesta.
* \[ \] Definir qué datos se persisten en servidor/BD y cuáles solo en cliente.
* \[ \] Crear diagrama de flujo de datos (`frontend ↔ API ↔ backend`).
* \[ \] Documentar decisiones en `docs/design.md`.

### 3. \[Backend\] API REST con Node.js, Express y Base de Datos

*Columna inicial: `Backlog`*

* \[ \] Configurar servidor Express, CORS y variables de entorno en `server/src/config/`.
* \[ \] Conectar base de datos y definir modelos/esquemas (Usuarios, Rutinas, Ejercicios, Registros, Logros).
* \[ \] Implementar capas: `routes/`, `controllers/` y `services/` con validación en la frontera de red.
* \[ \] Exponer endpoints CRUD (`GET`, `POST`, `PUT/PATCH`, `DELETE`) para rutinas y registros de peso.
* \[ \] Devolver códigos HTTP correctos (`200`, `201`, `400`, `404`, `500`).
* \[ \] Documentar endpoints con ejemplos request/response en `docs/api.md`.

### 4. \[Red/Tipos\] Capa de red tipada en el frontend

*Columna inicial: `Backlog`*

* \[ \] Crear interfaces y tipos TypeScript alineados con el backend en `src/types/`.
* \[ \] Implementar cliente HTTP tipado en `src/api/client.ts`.
* \[ \] Gestionar estados de red (`loading`, `data`, `error`) en las llamadas a la API.
* \[ \] Asegurar que la API sea la única fuente de verdad para los datos del servidor.
* \[ \] Documentar capa de red y contratos en `docs/api-client.md`.

### 5. \[UI/Componentes\] Desarrollo de componentes reutilizables

*Columna inicial: `Backlog`*

* \[ \] Crear componentes base tipados con Tailwind CSS (botones, tarjetas, listas, modales, badges).
* \[ \] Implementar tarjeta de rutina diaria y tarjeta de ejercicio.
* \[ \] Implementar componente de barra de progreso de XP, nivel y rango/división.
* \[ \] Aplicar composición de componentes donde sea necesario.
* \[ \] Documentar cada componente en `docs/components.md`.

### 6. \[Estado/Hooks\] Hooks de React y Context API

*Columna inicial: `Backlog`*

* \[ \] Gestionar estado local y efectos con `useState` y `useEffect`.
* \[ \] Optimizar cálculos de volumen/PRs y renders con `useMemo` y `useCallback`.
* \[ \] Crear al menos un custom hook reutilizable (ej. `useWorkout` o `useFetch`).
* \[ \] Crear contexto global (`createContext` + `Provider`) para perfil de usuario, XP y notificaciones.
* \[ \] Documentar hooks en `docs/hooks.md` y contexto en `docs/context.md`.

### 7. \[Rutas\] Navegación y páginas principales

*Columna inicial: `Backlog`*

* \[ \] Configurar React Router con rutas principales (Dashboard, Rutinas, Leaderboards, Perfil/Logros).
* \[ \] Implementar barra de navegación responsive entre páginas.
* \[ \] Crear página `404 Not Found`.
* \[ \] Documentar estructura de rutas en `docs/routing.md`.

### 8. \[Core\] Planificador de rutinas y formularios de cargas

*Columna inicial: `Backlog`*

* \[ \] Crear formulario controlado para crear/editar rutinas por día (ej. *Martes: Pecho y Tríceps*).
* \[ \] Crear formulario para registrar series, repeticiones y peso en kg.
* \[ \] Añadir validación básica de campos y mensajes de error/confirmación.
* \[ \] Documentar ejemplos de formularios en `docs/forms.md`.

### 9. \[Gamificación\] XP, Niveles, Rachas, Insignias y Divisiones

*Columna inicial: `Backlog`*

* \[ \] Implementar lógica en backend para otorgar XP por entrenamiento completado, PR y racha consecutiva.
* \[ \] Implementar cálculo de nivel global y sistema de insignias desbloqueables (*"Primer mes sin fallar"*, *"Club de los 100kg"*).
* \[ \] Implementar cálculo de rangos/divisiones por ejercicio (ej. *Bronce* → *Diamante*).
* \[ \] Mostrar progreso de insignias y divisiones en la interfaz de usuario.

### 10. \[Rankings\] Tablas de clasificación (Leaderboards)

*Columna inicial: `Backlog`*

* \[ \] Crear endpoint filtrable en backend para leaderboards.
* \[ \] Diseñar vista de tabla de clasificación con filtros por ejercicio específico, volumen total mensual y racha de días.
* \[ \] Destacar la posición y división del usuario actual.

### 11. \[QA/Deploy\] Testing, despliegue y documentación final

*Columna inicial: `Backlog`*

* \[ \] Probar manualmente todos los flujos, diseño responsive y revisar errores de consola.
* \[ \] Corregir bugs encontrados y documentar pruebas en `docs/testing.md`.
* \[ \] Desplegar frontend (y backend si aplica) en Vercel con variables de entorno.
* \[ \] Añadir URLs de producción al `README.md` y documentar despliegue en `docs/deployment.md`.
* \[ \] Revisar toda la carpeta `docs/` y redactar `docs/retrospective.md`.

### 12. \[Bonus\] Mejoras opcionales

*Columna inicial: `Backlog`*

* \[ \] Añadir animaciones y microinteracciones.
* \[ \] Implementar *drag & drop* para reordenar ejercicios.
* \[ \] Añadir segundo custom hook y *lazy loading* con `React.lazy`.
* \[ \] Crear tests básicos con React Testing Library o documentación Swagger/OpenAPI.
# Tablero de Trello — Strength Forge: Gym Tracker

Enlace al tablero: [Trello — StrengthForge](https://trello.com/b/kamW3FWA/strengthforge)

## Columnas del Tablero
1. **Backlog**
2. **Todo**
3. **Hecho**
4. **En proceso**
5. **Review y Testeo**

---

## Tarjetas y Checklists

### 1. Definición de la idea del proyecto (docs/idea.md)
*Columna: `Hecho` — 3/3*

### 2. Configuración inicial y arquitectura del proyecto
*Columna: `Hecho` — 7/7*

### 3. Base de datos y capa de red tipada
*Columna: `En proceso` — 2/5*
* [x] Diseñar esquema de base de datos para usuarios, rutinas, ejercicios, marcas, insignias y rachas
* [x] Definir interfaces y DTOs compartidos en TypeScript
* [ ] Crear cliente de API tipado en frontend (`src/api/client.ts`) con fetch o axios
* [ ] Gestionar en la UI los estados de red loading, data y error
* [ ] Documentar endpoints, arquitectura y flujo de datos en `docs/design.md` y `docs/api.md`

### 4. Planificador semanal y registro de cargas
*Columna: `En proceso` — 3/5*
* [ ] Crear endpoints REST en backend (GET, POST, PUT/PATCH, DELETE) para rutinas y marcas
* [x] Diseñar vista de calendario semanal en React
* [x] Crear formularios controlados y validados para añadir ejercicios, series, repeticiones y peso en kg
* [x] Implementar acción para marcar entrenamiento como completado
* [ ] Documentar formularios en `docs/forms.md`

### 5. Motor de gamificación (XP, Niveles, Rangos e Insignias)
*Columna: `En proceso` — 2/6*
* [ ] Implementar lógica de cálculo de XP por entrenamiento, rachas y récords personales (PR)
* [ ] Definir tabla de niveles y divisiones por ejercicio (Bronce a Diamante)
* [ ] Crear lógica de desbloqueo de insignias por hitos
* [x] Crear componente de barra de progreso de XP y tarjeta de rango
* [x] Implementar Context API y custom hooks (`useState`, `useEffect`, `useMemo`, `useCallback`)
* [ ] Documentar hooks y contexto en `docs/hooks.md` y `docs/context.md` *(falta `context.md`)*

### 6. Tablas de clasificación (Leaderboards)
*Columna: `En proceso` — 2/4*
* [ ] Crear endpoint `GET /api/leaderboard` con filtros por ejercicio, volumen mensual y racha
* [ ] Implementar servicio de ordenación y posición en el ranking
* [x] Diseñar tabla responsive en Tailwind con rango, marca en kg y XP
* [x] Añadir selectores de filtro y pestañas de clasificación

### 7. Dashboard, rutas, formularios y documentación final
*Columna: `En proceso` — 3/4*
* [x] Configurar rutas con React Router, navegación y página 404
* [x] Integrar vista principal con rutina del día, nivel, racha y top 3
* [x] Crear componentes reutilizables tipados y documentarlos en `docs/components.md`
* [ ] Documentar estructura de rutas en `docs/routing.md`

### 8. Testing y despliegue en producción
*Columna: `Backlog` — 0/5*
* [ ] Probar manualmente todas las funcionalidades y revisar consola
* [ ] Comprobar diseño responsive en móvil y escritorio
* [ ] Documentar pruebas en `docs/testing.md`
* [ ] Desplegar frontend y backend en Vercel configurando variables de entorno
* [ ] Añadir URLs de producción en `README.md` y documentar en `docs/deployment.md`

### 9. Documentación final y reflexión
*Columna: `Backlog` — 0/4*
* [ ] Revisar todos los documentos de la carpeta `docs/`
* [ ] Explicar aprendizajes, conexión front/back y problemas encontrados
* [ ] Explicar cómo se utilizó IA durante el desarrollo
* [ ] Escribir reflexión final en `docs/retrospective.md`

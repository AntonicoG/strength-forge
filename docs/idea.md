# Strength Forge: Gym Tracker (`StrengthForge`)

## 1. Descripción del Proyecto

**Strength Forge: Gym Tracker** (conocida de forma abreviada como **StrengthForge**) es una aplicación web fullstack diseñada para la planificación de rutinas de entrenamiento, el seguimiento de cargas en el gimnasio y la gamificación del progreso físico.

Los usuarios pueden organizar su semana por grupos musculares (por ejemplo, *Martes: Pecho y Tríceps*), definir ejercicios concretos con sus series y repeticiones (ej. *Press de Banca: 4x8*) y registrar el peso levantado en cada sesión. Todo el esfuerzo se traduce en un ecosistema gamificado con **experiencia (XP), niveles, rachas, insignias desbloqueables, rangos/divisiones por ejercicio y tablas de clasificación (leaderboards)**.

> **Estrategia de Arquitectura y Datos:** El proyecto se construirá como una aplicación fullstack en un monorepo (**Vite + React + TypeScript + Tailwind CSS** en el frontend y **Node.js + Express** bajo arquitectura por capas en `server/`). Los datos principales vivirán en el backend/API como **única fuente de verdad** (con persistencia real en base de datos), mientras que el frontend consumirá la API a través de un cliente tipado en `src/api/`.

---

## 2. ¿Qué problema intenta resolver?

Muchas personas que entrenan en el gimnasio pierden la motivación o se estancan por dos motivos principales:

1. **Falta de control sobre la sobrecarga progresiva:** Apuntar los pesos en notas del móvil o de memoria dificulta visualizar si realmente se está mejorando sesión tras sesión.
2. **Baja adherencia y monotonía:** La mayoría de las aplicaciones de registro de entrenamientos son frías, actúan como simples hojas de cálculo y no recompensan la constancia ni los hitos alcanzados.

**StrengthForge** resuelve esto convirtiendo el gimnasio en un sistema de progresión motivador y competitivo, donde cada marca personal (*PR*) y cada racha de días consecutivos tiene una recompensa tangible dentro de la plataforma.

---

## 3. Usuario Objetivo

* Personas que entrenan fuerza, hipertrofia o acondicionamiento en gimnasio (desde nivel principiante hasta intermedio/avanzado).
* Usuarios que buscan una herramienta práctica y visual para planificar sus rutinas semanales y anotar sus cargas rápidamente.
* Deportistas que disfrutan de la gamificación (estilo RPG o juegos competitivos) y encuentran motivación extra en subir de división, desbloquear logros y compararse en tablas de clasificación.

---

## 4. Funcionalidades Principales (MVP)

* **Planificación de rutinas semanales:**
  * Asignación de grupos musculares por día (ej. *Martes: Pecho y Tríceps*).
  * Creación de ejercicios con objetivo de series y repeticiones (ej. *Press de Banca: 4 series x 8 repeticiones*).
* **Registro diario de cargas:**
  * Anotación del peso real levantado en cada sesión para hacer seguimiento histórico y detectar automáticamente nuevos Récords Personales (*PR*).
* **Sistema de XP y Niveles:**
  * Ganancia de puntos de experiencia al completar entrenamientos, superar marcas propias (*PR*) y mantener **rachas de días consecutivos**.
  * Subida de nivel global del perfil basada en la XP acumulada.
* **Insignias y Logros Desbloqueables:**
  * Recompensas automáticas por hitos de constancia o fuerza (ej. *"Primer mes sin fallar"*, *"Club de los 100kg"*).
* **Rangos y Divisiones por Ejercicio:**
  * Clasificación específica según la fuerza demostrada en cada movimiento (ej. levantar 120 kg en *Press de Banca* posiciona al usuario en una división alta como **Diamante**, mientras que 20 kg en *Hip Thrust* lo sitúa en una división inicial como **Bronce**).
* **Tablas de Clasificación (Leaderboards):**
  * Rankings filtrables por:
    * Ejercicio específico (ej. mayor peso en *Press de Banca* o *Sentadilla*).
    * Volumen total mensual levantado.
    * Racha de días consecutivos entrenando.
* **Backend con Base de Datos y Arquitectura por Capas:**
  * API REST (`/api/v1/...`) en Node.js + Express (`routes/`, `controllers/`, `services/`, `config/`) con validación en la frontera de red y códigos HTTP estándar (`200`, `201`, `400`, `404`, `500`).
  * Cliente de API tipado en el frontend con manejo explícito de los tres estados de red (*loading*, *data*, *error*).

---

## 5. Funcionalidades Opcionales

* **Calculadora de 1RM (Repetición Máxima estimada):** Para normalizar la comparación de rangos y tablas de clasificación entre usuarios que hacen distinto número de repeticiones.
* **Gráficos de evolución histórica:** Visualización de la progresión de peso levantado en cada ejercicio a lo largo de los meses.
* **Notificaciones visuales (*toasts* / modales):** Animaciones al subir de nivel, desbloquear una insignia o ascender de división.
* **Modo oscuro / claro** y personalización básica del perfil de usuario (avatar, biografía o ejercicio favorito).

---

## 6. Posibles Mejoras Futuras (Post-MVP y Bonus)

* **Bonus técnicos previstos:** Animaciones fluidas, *drag & drop* para reorganizar rutinas/ejercicios, segundo custom hook reutilizable, *lazy loading* con `React.lazy`, tests básicos con React Testing Library y documentación de la API con Swagger/OpenAPI.
* **Ligas y retos grupales entre amigos:** Creación de grupos privados para competir en retos semanales o mensuales de volumen levantado y asistencia.
* **Sistema social y perfiles públicos:** Poder visitar el perfil de otros atletas del ranking para ver sus insignias destacadas y divisiones por ejercicio.
* **Temporizador de descanso integrado:** Cronómetro rápido entre series directamente en la vista de entrenamiento activo.
* **Aplicación móvil / PWA:** Soporte para instalación en dispositivos móviles y registro *offline* dentro del gimnasio con sincronización automática al recuperar conexión.

---

## 7. Configuración del Repositorio en GitHub

1. Crea un nuevo repositorio en GitHub llamado **`strength-forge`**.
2. Clónalo en tu máquina local y añade el archivo `docs/idea.md`:

```bash
git clone https://github.com/<tu-usuario>/strength-forge.git
cd strength-forge
mkdir docs
# Guarda este contenido en docs/idea.md
git add docs/idea.md
git commit -m "docs: añadir definición de la idea de StrengthForge"
git push origin main
```
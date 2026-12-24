# Metodologías Ágiles en el Desarrollo de Software

Las **metodologías ágiles** son un conjunto de enfoques y marcos de trabajo diseñados para gestionar proyectos de manera flexible, colaborativa y eficiente. A diferencia de los sistemas tradicionales —que siguen un plan rígido de principio a fin—, estas metodologías dividen el trabajo en partes pequeñas y manejables, permitiendo a los equipos adaptarse rápidamente a los cambios, mejorar la comunicación y entregar resultados útiles de forma continua.

## 1. ¿Qué es Agile y cuál es su objetivo?

**Agile** (Ágil) no es una metodología específica en sí misma, sino una filosofía o conjunto de principios para la gestión de proyectos y el desarrollo de software. Nació en 2001 con la publicación del *Manifiesto Ágil*, como respuesta a los procesos tradicionales y rígidos (como el modelo en cascada o *Waterfall*), que solían fracasar cuando los requisitos de un proyecto cambiaban.

### Objetivo principal

El objetivo de Agile en el desarrollo de software es **entregar valor al cliente de forma temprana, continua e incremental**, minimizando el riesgo. Busca fomentar la colaboración estrecha entre el equipo técnico y el cliente, permitiendo responder rápidamente a los cambios del mercado o de los requisitos sin comprometer la calidad del producto.

---

## 2. ¿Qué es Scrum y sus conceptos principales?

**Scrum** es el marco de trabajo (*framework*) ágil más popular. Está diseñado para gestionar proyectos complejos mediante entregas iterativas e incrementales en ciclos cortos de tiempo.

### Roles principales

* **Product Owner (Dueño del Producto):** Representa la voz del cliente y del negocio. Es responsable de maximizar el valor del producto y de gestionar el *Product Backlog*.
* **Scrum Master:** Es el facilitador y líder servicial del equipo. Se asegura de que se entiendan y apliquen las prácticas de Scrum y elimina cualquier impedimento que bloquee el progreso.
* **Developers (Equipo de Desarrollo):** Grupo multifuncional y autoorganizado de profesionales encargados de construir y entregar el incremento del producto en cada ciclo.

### Conceptos clave

* **Sprints:** Son ciclos de trabajo de duración fija (generalmente de 1 a 4 semanas). Al final de cada Sprint, el equipo debe entregar una versión funcional y potencialmente desplegable del software.
* **Backlog (Pila de tareas):**
  * *Product Backlog:* Lista priorizada de todas las características, requisitos y mejoras que necesita el producto a lo largo del proyecto.
  * *Sprint Backlog:* Subconjunto de tareas seleccionadas del Product Backlog que el equipo se compromete a completar durante el Sprint actual.
* **Sprint Review (Revisión del Sprint):** Reunión que se realiza al finalizar el Sprint. El equipo presenta el trabajo terminado a los interesados (*stakeholders*) y clientes para obtener retroalimentación inmediata y adaptar el Product Backlog si es necesario.

---

## 3. ¿Qué es Kanban y cómo se usa?

**Kanban** (que significa "tarjeta visual" en japonés) es un método ágil enfocado en la gestión visual del flujo de trabajo y la mejora continua, originado en el sistema de producción de Toyota.

### ¿Cómo se usa para organizar tareas?

1. **Visualización en un tablero:** Se utiliza un tablero dividido en columnas que representan los estados del proceso (por ejemplo: *Por hacer*, *En progreso*, *En revisión*, *Terminado*). Cada tarea se escribe en una tarjeta que avanza de izquierda a derecha.
2. **Límites de trabajo en progreso (WIP - *Work In Progress*):** Se establece un número máximo de tareas que pueden estar simultáneamente en una columna (especialmente en "En progreso"). Esto evita la multitarea, reduce los cuellos de botella y asegura que el equipo termine lo que empieza antes de iniciar algo nuevo.
3. **Flujo continuo:** A diferencia de Scrum, no hay ciclos fijos. Las tareas entran al tablero y se completan de forma continua a medida que el equipo libera capacidad.

---

## 4. Diferencias entre Scrum y Kanban

| Característica | Scrum | Kanban |
| :--- | :--- | :--- |
| **Cadencia / Ciclos** | Iterativo en ciclos fijos (*Sprints* de 1 a 4 semanas). | Flujo continuo (sin ciclos ni fechas de corte obligatorias). |
| **Roles definidos** | Sí (Product Owner, Scrum Master, Developers). | No prescribe roles específicos; se adapta a los existentes. |
| **Cambios durante el proceso** | No se permiten cambios en el alcance una vez iniciado el Sprint. | Permite cambios y repriorizaciones en cualquier momento. |
| **Métrica principal** | Velocidad del equipo (puntos de historia por Sprint). | *Lead Time* y *Cycle Time* (tiempo que tarda una tarea en completarse). |
| **Tablero** | Se reinicia al finalizar cada Sprint. | Es persistente y continuo. |

---

## 5. ¿En qué situaciones usar cada metodología?

### Cuándo usar Scrum:

* **Proyectos de desarrollo de productos nuevos:** Cuando se está construyendo una aplicación desde cero y se necesita entregar valor en hitos claros.
* **Requisitos complejos pero estables a corto plazo:** Cuando el cliente puede esperar 2 semanas para ver resultados y no interrumpirá el trabajo diario con urgencias constantes.
* **Equipos que necesitan estructura:** Ideal para equipos que se están iniciando en Agile y se benefician de tener roles, reuniones y plazos bien definidos.

### Cuándo usar Kanban:

* **Soporte técnico y mantenimiento:** Cuando llegan incidencias, errores (*bugs*) o peticiones urgentes de forma impredecible que requieren atención inmediata.
* **Operaciones y DevOps:** Para gestionar flujos de trabajo repetitivos o de despliegue continuo donde no tiene sentido esperar a que termine un Sprint.
* **Equipos con alta madurez ágil:** Cuando el equipo no necesita la estructura rígida de los Sprints y prefiere centrarse en optimizar la velocidad y fluidez de sus entregas.
# Gestión del Proyecto — StrengthForge

## 1. Metodología utilizada
Para el desarrollo de **Strength Forge: Gym Tracker** se ha elegido una metodología **Kanban** gestionada mediante un tablero de **Trello**. 

Dado que es un proyecto individual con un flujo de trabajo continuo y sin roles de equipo rígidos, Kanban permite visualizar en todo momento el estado de cada funcionalidad, priorizar lo más importante y evitar acumular tareas a medias.

## 2. Estructura del tablero (Columnas)
El tablero está organizado en 5 columnas que reflejan el ciclo de vida de cada tarea:

* **Backlog:** Funcionalidades y requisitos pendientes de planificar o empezar en siguientes fases (incluye mejoras opcionales/bonus).
* **Todo:** Tareas listas y priorizadas para comenzar de inmediato.
* **In Progress:** Tareas en las que se está trabajando activamente en este momento.
* **Review:** Tareas terminadas a nivel de código que están pendientes de pruebas manuales, revisión de consola o documentación.
* **Done:** Tareas completadas, probadas, documentadas y subidas al repositorio de GitHub.

## 3. Enlace al tablero
* **Tablero Kanban en Trello:** [Ver tablero de StrengthForge](https://trello.com/b/kamW3FWA/strengthforge)

## 4. Organización del trabajo y flujo Git
* Cada **tarjeta** representa una funcionalidad o bloque técnico principal del proyecto (configuración inicial, capa de red, planificador semanal, gamificación, leaderboards, etc.).
* Dentro de cada tarjeta se utilizan **checklists** para dividir el trabajo en subtareas técnicas concretas y verificables.
* Cada avance significativo se registra en Git con commits descriptivos usando convenciones simples (`docs:`, `chore:`, `feat:`, `fix:`) y se sube a la rama `main` de GitHub.
